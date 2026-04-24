import { createContext, useContext, useReducer, useEffect } from 'react';
import { loginUser, registerUser } from '../api/auth';

const AuthContext = createContext();

const initialState = {
  user: JSON.parse(localStorage.getItem('amazonUser')) || null,
  loading: false,
  error: null
};

function authReducer(state, action) {
  switch (action.type) {
    case 'AUTH_START': return { ...state, loading: true, error: null };
    case 'AUTH_SUCCESS':
      localStorage.setItem('amazonUser', JSON.stringify(action.payload));
      return { ...state, user: action.payload, loading: false, error: null };
    case 'AUTH_FAIL': return { ...state, loading: false, error: action.payload };
    case 'LOGOUT':
      localStorage.removeItem('amazonUser');
      return { ...state, user: null, loading: false, error: null };
    case 'CLEAR_ERROR': return { ...state, error: null };
    default: return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  const login = async (email, password) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const { data } = await loginUser({ email, password });
      dispatch({ type: 'AUTH_SUCCESS', payload: data });
      return data;
    } catch (err) {
      dispatch({ type: 'AUTH_FAIL', payload: err.response?.data?.message || 'Login failed' });
      throw err;
    }
  };

  const register = async (name, email, password) => {
    dispatch({ type: 'AUTH_START' });
    try {
      const { data } = await registerUser({ name, email, password });
      dispatch({ type: 'AUTH_SUCCESS', payload: data });
      return data;
    } catch (err) {
      dispatch({ type: 'AUTH_FAIL', payload: err.response?.data?.message || 'Registration failed' });
      throw err;
    }
  };

  const logout = () => dispatch({ type: 'LOGOUT' });
  const clearError = () => dispatch({ type: 'CLEAR_ERROR' });

  return (
    <AuthContext.Provider value={{ ...state, login, register, logout, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
