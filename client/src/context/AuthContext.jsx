import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage.js';
import { me as apiMe } from '../api/auth.js';

const AuthContext = createContext(null);

const initialState = { isAuthenticated: false, user: null, token: null, loading: true };

function reducer(state, action) {
  switch (action.type) {
    case 'RESTORE':
      return { ...state, ...action.payload, loading: false };
    case 'LOGIN':
      return { ...state, isAuthenticated: true, user: action.payload.user, token: action.payload.token };
    case 'LOGOUT':
      return { ...initialState, loading: false };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [storedToken, setStoredToken] = useLocalStorage('token', null);
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    async function hydrate() {
      if (!storedToken) {
        dispatch({ type: 'RESTORE', payload: { isAuthenticated: false, user: null, token: null } });
        return;
      }
      try {
        const { user } = await apiMe(storedToken);
        dispatch({ type: 'RESTORE', payload: { isAuthenticated: true, user, token: storedToken } });
      } catch (e) {
        setStoredToken(null);
        dispatch({ type: 'RESTORE', payload: { isAuthenticated: false, user: null, token: null } });
      }
    }
    hydrate();
  }, []);

  const value = useMemo(() => ({
    ...state,
    login: (user, token) => {
      setStoredToken(token);
      dispatch({ type: 'LOGIN', payload: { user, token } });
    },
    logout: () => {
      setStoredToken(null);
      dispatch({ type: 'LOGOUT' });
    },
  }), [state, setStoredToken]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

