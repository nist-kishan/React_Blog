import { useEffect, useState } from 'react';
import useFaceApi from '../../hooks/useFaceApi';
import SpatialCard from '../ui/SpatialCard';
import { messageBoxClass, primaryButtonClass, secondaryButtonClass } from '../../constants/theme';

export default function FaceScanner({ mode = 'login', onCapture, onCancel }) {
  const {
    videoRef,
    canvasRef,
    isReady,
    isLoading,
    error,
    status,
    startCamera,
    stopCamera,
    captureDescriptor,
  } = useFaceApi();

  const [localMessage, setLocalMessage] = useState('');

  useEffect(() => {
    if (isReady) {
      startCamera();
    }

    return () => stopCamera();
  }, [isReady, startCamera, stopCamera]);

  const handleCapture = async () => {
    setLocalMessage('');
    const result = await captureDescriptor();

    if (!result.ok) {
      setLocalMessage(result.message);
      return;
    }

    onCapture?.(result.descriptor);
  };

  return (
    <SpatialCard className="overflow-hidden p-6 sm:p-8">
      <div className="relative mx-auto aspect-[4/3] max-w-md overflow-hidden rounded-2xl border border-[color-mix(in_srgb,var(--color-ink)_12%,transparent)] bg-[var(--color-ink)]">
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          muted
          playsInline
          aria-label="Face scanner camera feed"
        />
        <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-6 rounded-[2rem] border-2 border-[color-mix(in_srgb,var(--color-surface)_55%,transparent)] face-scan-ring" />
      </div>

      <div className="mt-5 grid gap-2 text-sm">
        <p className="font-bold text-[var(--color-forest)]">{isLoading ? 'Loading models...' : status}</p>
        {(error || localMessage) && (
          <p className={messageBoxClass}>{error || localMessage}</p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        <button type="button" className={primaryButtonClass} onClick={handleCapture} disabled={!isReady || isLoading}>
          {mode === 'register' ? 'Save face profile' : 'Verify face'}
        </button>
        <button type="button" className={secondaryButtonClass} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </SpatialCard>
  );
}
