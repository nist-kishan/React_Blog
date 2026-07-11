import { useCallback, useEffect, useRef, useState } from 'react';
import * as faceapi from '@vladmandic/face-api';
import { descriptorToArray } from '../utils/faceMatch';

const MODEL_URL = '/models';

export default function useFaceApi() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('Loading face models...');

  useEffect(() => {
    let cancelled = false;

    const loadModels = async () => {
      try {
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
        ]);

        if (!cancelled) {
          setIsReady(true);
          setStatus('Face models ready');
        }
      } catch (loadError) {
        if (!cancelled) {
          setError('Unable to load face recognition models.');
          setStatus('Model load failed');
        }
        console.error(loadError);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    loadModels();

    return () => {
      cancelled = true;
    };
  }, []);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    setError('');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 },
        audio: false,
      });

      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      setStatus('Camera active — align your face');
      return true;
    } catch (cameraError) {
      setError('Camera access is required for face login.');
      setStatus('Camera unavailable');
      console.error(cameraError);
      return false;
    }
  }, []);

  useEffect(() => () => stopCamera(), [stopCamera]);

  const drawDetections = useCallback((detection) => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (!video || !canvas || !detection) {
      return;
    }

    const displaySize = { width: video.videoWidth, height: video.videoHeight };
    faceapi.matchDimensions(canvas, displaySize);

    const resized = faceapi.resizeResults(detection, displaySize);
    const context = canvas.getContext('2d');
    context.clearRect(0, 0, canvas.width, canvas.height);
    faceapi.draw.drawDetections(canvas, resized);
    faceapi.draw.drawFaceLandmarks(canvas, resized);
  }, []);

  const captureDescriptor = useCallback(async () => {
    const video = videoRef.current;

    if (!isReady || !video) {
      return { ok: false, message: 'Face scanner is not ready yet.' };
    }

    const detection = await faceapi
      .detectSingleFace(video, new faceapi.TinyFaceDetectorOptions({ inputSize: 416, scoreThreshold: 0.5 }))
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) {
      setStatus('No face detected — move closer to the camera');
      return { ok: false, message: 'No face detected. Try better lighting and center your face.' };
    }

    drawDetections(detection);
    setStatus('Face captured successfully');
    return { ok: true, descriptor: descriptorToArray(detection.descriptor) };
  }, [drawDetections, isReady]);

  return {
    videoRef,
    canvasRef,
    isReady,
    isLoading,
    error,
    status,
    setStatus,
    startCamera,
    stopCamera,
    captureDescriptor,
  };
}
