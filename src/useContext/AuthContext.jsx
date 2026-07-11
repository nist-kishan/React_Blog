import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { findBestFaceMatch } from '../utils/faceMatch';

const AUTH_USERS_KEY = 'myblog_users';
const AUTH_SESSION_KEY = 'myblog_session';

const defaultUsers = [
  {
    id: 'admin-demo',
    name: 'Admin User',
    email: 'admin@myblog.com',
    password: 'admin123',
    role: 'admin',
    faceDescriptor: null,
  },
  {
    id: 'author-demo',
    name: 'Author User',
    email: 'author@myblog.com',
    password: 'author123',
    role: 'author',
    faceDescriptor: null,
  },
  {
    id: 'reader-demo',
    name: 'Reader User',
    email: 'reader@myblog.com',
    password: 'reader123',
    role: 'reader',
    faceDescriptor: null,
  },
];

const AuthContext = createContext(null);

const getStoredUsers = () => {
  const storedUsers = JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || 'null');
  if (Array.isArray(storedUsers) && storedUsers.length > 0) {
    return storedUsers.map((user) => ({ ...user, faceDescriptor: user.faceDescriptor || null }));
  }

  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(defaultUsers));
  return defaultUsers;
};

const getStoredSession = () => JSON.parse(localStorage.getItem(AUTH_SESSION_KEY) || 'null');

const toSessionUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
  hasFaceProfile: Boolean(user.faceDescriptor?.length),
});

export default function AuthProvider({ children }) {
  const [users, setUsers] = useState(getStoredUsers);
  const [currentUser, setCurrentUser] = useState(getStoredSession);

  const persistUsers = useCallback((nextUsers) => {
    setUsers(nextUsers);
    localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(nextUsers));
  }, []);

  const createSession = useCallback((user) => {
    const sessionUser = toSessionUser(user);
    setCurrentUser(sessionUser);
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(sessionUser));
    return sessionUser;
  }, []);

  const login = useCallback(({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find((item) => item.email.toLowerCase() === normalizedEmail && item.password === password);

    if (!user) {
      return { ok: false, message: 'Invalid email or password.' };
    }

    createSession(user);
    return { ok: true };
  }, [createSession, users]);

  const loginWithFace = useCallback((descriptor) => {
    const usersWithFaces = users.filter((user) => user.faceDescriptor?.length);
    const match = findBestFaceMatch(descriptor, usersWithFaces);

    if (!match.ok) {
      return { ok: false, message: 'Face not recognized. Register your face or use password login.' };
    }

    createSession(match.user);
    return { ok: true, distance: match.distance };
  }, [createSession, users]);

  const register = useCallback(({ name, email, password, role, faceDescriptor = null }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const emailExists = users.some((user) => user.email.toLowerCase() === normalizedEmail);

    if (emailExists) {
      return { ok: false, message: 'An account already exists with this email.' };
    }

    const nextUser = {
      id: `${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      role,
      faceDescriptor,
    };

    const nextUsers = [...users, nextUser];
    persistUsers(nextUsers);
    createSession(nextUser);
    return { ok: true };
  }, [createSession, persistUsers, users]);

  const saveFaceProfile = useCallback((descriptor) => {
    if (!currentUser) {
      return { ok: false, message: 'Sign in before saving a face profile.' };
    }

    const nextUsers = users.map((user) => (
      user.id === currentUser.id ? { ...user, faceDescriptor: descriptor } : user
    ));

    persistUsers(nextUsers);
    setCurrentUser((session) => ({ ...session, hasFaceProfile: true }));
    return { ok: true };
  }, [currentUser, persistUsers, users]);

  const logout = useCallback(() => {
    setCurrentUser(null);
    localStorage.removeItem(AUTH_SESSION_KEY);
  }, []);

  const hasRole = useCallback((allowedRoles) => {
    if (!currentUser) {
      return false;
    }

    return allowedRoles.includes(currentUser.role);
  }, [currentUser]);

  const value = useMemo(() => ({
    currentUser,
    isAuthenticated: Boolean(currentUser),
    login,
    loginWithFace,
    logout,
    register,
    saveFaceProfile,
    hasRole,
  }), [currentUser, hasRole, login, loginWithFace, logout, register, saveFaceProfile]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
