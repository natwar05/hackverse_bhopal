import { createContext, useEffect, useState } from 'react';
import {
  fetchCurrentUser,
  loginStudent,
  registerStudent,
  updateStudentProfile,
} from '../services/authService';

export const AuthContext = createContext(null);

/**
 * AuthContext keeps track of the logged-in student across the whole app.
 * On initial load, if a JWT token exists in localStorage, it fetches
 * the student's profile from GET /api/auth/me.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadUser() {
      const token = localStorage.getItem('lb_token');
      if (!token) {
        if (active) setLoading(false);
        return;
      }

      try {
        const data = await fetchCurrentUser();
        if (active) {
          setUser(data.user);
        }
      } catch {
        // Token is invalid or expired — clear it so user is sent to login
        localStorage.removeItem('lb_token');
        if (active) {
          setUser(null);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadUser();
    return () => {
      active = false;
    };
  }, []);

  const login = async (credentials) => {
    const data = await loginStudent(credentials);
    localStorage.setItem('lb_token', data.token);
    setUser(data.user);
    return data;
  };

  const signup = async (details) => {
    const data = await registerStudent(details);
    localStorage.setItem('lb_token', data.token);
    setUser(data.user);
    return data;
  };

  const updateProfile = async (updates) => {
    const data = await updateStudentProfile(updates);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('lb_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, signup, updateProfile, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
