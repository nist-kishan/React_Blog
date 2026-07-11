import { useEffect, useReducer, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../useContext/AuthContext';
import FaceScanner from '../components/face/FaceScanner';
import PageHero from '../components/ui/PageHero';
import SpatialCard from '../components/ui/SpatialCard';
import {
  activeToggleClass,
  bodyTextClass,
  chipClass,
  eyebrowClass,
  fieldClass,
  labelClass,
  linkClass,
  messageBoxClass,
  pageStackClass,
  primaryButtonClass,
  secondaryButtonClass,
  toggleClass,
} from '../constants/theme';

const initialDraft = {
  name: '',
  email: '',
  password: '',
  role: 'reader',
};

function authReducer(state, action) {
  switch (action.type) {
    case 'SET_FIELD':
      return { ...state, [action.field]: action.value };
    case 'RESET':
      return initialDraft;
    default:
      return state;
  }
}

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, register, loginWithFace, saveFaceProfile, currentUser } = useAuth();
  const [mode, setMode] = useState(location.state?.register ? 'register' : 'login');
  const [authMethod, setAuthMethod] = useState('password');
  const [message, setMessage] = useState('');
  const [pendingDescriptor, setPendingDescriptor] = useState(null);
  const [showFaceScanner, setShowFaceScanner] = useState(false);
  const [faceScannerPurpose, setFaceScannerPurpose] = useState('login');
  const [draft, dispatch] = useReducer(authReducer, initialDraft);

  const redirectTo = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (location.state?.register) {
      setMode('register');
    }
  }, [location.state?.register]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = {
      name: formData.get('name') || draft.name,
      email: formData.get('email') || draft.email,
      password: formData.get('password') || draft.password,
      role: formData.get('role') || draft.role,
      faceDescriptor: pendingDescriptor,
    };

    const result = mode === 'login' ? login(payload) : register(payload);

    if (!result.ok) {
      setMessage(result.message);
      return;
    }

    navigate(redirectTo, { replace: true });
  };

  const handleFaceCapture = (descriptor) => {
    if (faceScannerPurpose === 'manage') {
      handleSaveFaceForCurrentUser(descriptor);
      return;
    }

    if (faceScannerPurpose === 'login') {
      const result = loginWithFace(descriptor);
      if (!result.ok) {
        setMessage(result.message);
        return;
      }

      setShowFaceScanner(false);
      navigate(redirectTo, { replace: true });
      return;
    }

    setPendingDescriptor(descriptor);
    setShowFaceScanner(false);
    setMessage('Face profile attached. Complete the form and create your account.');
  };

  const handleSaveFaceForCurrentUser = (descriptor) => {
    const result = saveFaceProfile(descriptor);
    setShowFaceScanner(false);
    setMessage(result.ok ? 'Face profile saved for your account.' : result.message);
  };

  if (showFaceScanner) {
    return (
      <div className={pageStackClass}>
        <PageHero
          eyebrow="Face API"
          title={faceScannerPurpose === 'register' ? 'Register your face' : 'Sign in with your face'}
          description="Position your face in the frame with good lighting. Only one face should be visible."
        />
        <section className="mx-auto max-w-2xl">
          <FaceScanner
            mode={faceScannerPurpose === 'register' ? 'register' : 'login'}
            onCapture={handleFaceCapture}
            onCancel={() => setShowFaceScanner(false)}
          />
        </section>
      </div>
    );
  }

  return (
    <div className={pageStackClass}>
      <PageHero
        eyebrow="Account access"
        title={mode === 'login' ? 'Sign in to MyBlog' : 'Create your account'}
        description="Use password login or Face API. Authors can publish posts; readers can browse and comment."
      />

      <section className="flex justify-center">
        <SpatialCard className="w-full max-w-md p-8 sm:p-10">
          <div className="mb-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              className={mode === 'login' ? activeToggleClass : toggleClass}
              onClick={() => { setMode('login'); setMessage(''); setPendingDescriptor(null); }}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === 'register' ? activeToggleClass : toggleClass}
              onClick={() => { setMode('register'); setMessage(''); }}
            >
              Register
            </button>
          </div>

          <div className="mb-6 grid grid-cols-2 gap-3">
            <button
              type="button"
              className={authMethod === 'password' ? activeToggleClass : toggleClass}
              onClick={() => setAuthMethod('password')}
            >
              Password
            </button>
            <button
              type="button"
              className={authMethod === 'face' ? activeToggleClass : toggleClass}
              onClick={() => setAuthMethod('face')}
            >
              Face API
            </button>
          </div>

          {authMethod === 'password' ? (
            <form onSubmit={handleSubmit} className="grid gap-4">
              {mode === 'register' && (
                <label className={`grid gap-2 ${labelClass}`}>
                  Full name
                  <input
                    className={fieldClass}
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={draft.name}
                    onChange={(event) => dispatch({ type: 'SET_FIELD', field: 'name', value: event.target.value })}
                    required
                  />
                </label>
              )}

              <label className={`grid gap-2 ${labelClass}`}>
                Email
                <input
                  className={fieldClass}
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={draft.email}
                  onChange={(event) => dispatch({ type: 'SET_FIELD', field: 'email', value: event.target.value })}
                  required
                />
              </label>

              <label className={`grid gap-2 ${labelClass}`}>
                Password
                <input
                  className={fieldClass}
                  type="password"
                  name="password"
                  placeholder="Password"
                  minLength="6"
                  value={draft.password}
                  onChange={(event) => dispatch({ type: 'SET_FIELD', field: 'password', value: event.target.value })}
                  required
                />
              </label>

              {mode === 'register' && (
                <>
                  <label className={`grid gap-2 ${labelClass}`}>
                    Role
                    <select
                      className={fieldClass}
                      name="role"
                      value={draft.role}
                      onChange={(event) => dispatch({ type: 'SET_FIELD', field: 'role', value: event.target.value })}
                    >
                      <option value="reader">Reader</option>
                      <option value="author">Author</option>
                    </select>
                  </label>

                  <button
                    type="button"
                    className={secondaryButtonClass}
                    onClick={() => { setFaceScannerPurpose('register'); setShowFaceScanner(true); }}
                  >
                    {pendingDescriptor ? 'Face profile ready' : 'Add face profile (optional)'}
                  </button>
                </>
              )}

              {message && <p className={messageBoxClass}>{message}</p>}

              <button className={primaryButtonClass} type="submit">
                {mode === 'login' ? 'Login' : 'Create account'}
              </button>
            </form>
          ) : (
            <div className="grid gap-4">
              <p className={`text-sm leading-7 ${bodyTextClass}`}>
                {mode === 'login'
                  ? 'Use your webcam to sign in. Your face must already be registered on an account.'
                  : 'Capture your face, then finish registration with email and password if needed.'}
              </p>
              <button type="button" className={primaryButtonClass} onClick={() => { setFaceScannerPurpose(mode === 'register' ? 'register' : 'login'); setShowFaceScanner(true); }}>
                Open face scanner
              </button>
              {currentUser && (
                <button
                  type="button"
                  className={secondaryButtonClass}
                  onClick={() => { setFaceScannerPurpose('manage'); setShowFaceScanner(true); }}
                >
                  Update face profile
                </button>
              )}
              {message && <p className={messageBoxClass}>{message}</p>}
            </div>
          )}

          <div className={`${chipClass} my-6 grid gap-1 text-sm ${bodyTextClass}`}>
            <p className={`${eyebrowClass} mb-1`}>Demo accounts</p>
            <span>Admin: admin@myblog.com / admin123</span>
            <span>Author: author@myblog.com / author123</span>
            <span>Reader: reader@myblog.com / reader123</span>
          </div>

          <Link className={linkClass} to="/">
            Back to blog
          </Link>
        </SpatialCard>
      </section>
    </div>
  );
}
