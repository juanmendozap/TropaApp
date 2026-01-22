import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { User, AuthState } from '../types';

// DEMO MODE: Set to false to use real Firebase authentication
const DEMO_MODE = true;

// Demo user for testing
const DEMO_USER: User = {
  id: 'demo-user-001',
  email: 'demo@tropa.fitness',
  displayName: 'TROPA Athlete',
  photoURL: undefined,
  createdAt: new Date(),
};

// Action types
type AuthAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'LOGOUT' };

// Initial state
const initialState: AuthState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
};

// Reducer
const authReducer = (state: AuthState, action: AuthAction): AuthState => {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_USER':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        isLoading: false,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isLoading: false,
      };
    default:
      return state;
  }
};

// Context type
interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  logout: () => Promise<void>;
  isDemoMode: boolean;
}

// Create context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Provider component
interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Initialize auth state
  useEffect(() => {
    if (DEMO_MODE) {
      // In demo mode, just set loading to false (user starts logged out)
      dispatch({ type: 'SET_LOADING', payload: false });
    } else {
      // Real Firebase auth - import and use Firebase services
      initFirebaseAuth();
    }
  }, []);

  const initFirebaseAuth = async () => {
    try {
      const { subscribeToAuthChanges, getCurrentUser } = await import('../services/auth');

      subscribeToAuthChanges(async (firebaseUser: any) => {
        if (firebaseUser) {
          try {
            const user = await getCurrentUser();
            dispatch({ type: 'SET_USER', payload: user });
          } catch (error) {
            dispatch({ type: 'SET_USER', payload: null });
          }
        } else {
          dispatch({ type: 'SET_USER', payload: null });
        }
      });
    } catch (error) {
      console.log('Firebase not configured, using demo mode');
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  // Login function
  const login = async (email: string, password: string): Promise<void> => {
    dispatch({ type: 'SET_LOADING', payload: true });

    if (DEMO_MODE) {
      // Demo mode: accept any credentials
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay

      const demoUser: User = {
        ...DEMO_USER,
        email: email || DEMO_USER.email,
        displayName: email.split('@')[0] || DEMO_USER.displayName,
      };

      dispatch({ type: 'SET_USER', payload: demoUser });
      return;
    }

    // Real Firebase login
    try {
      const { loginUser } = await import('../services/auth');
      const user = await loginUser(email, password);
      dispatch({ type: 'SET_USER', payload: user });
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false });
      throw error;
    }
  };

  // Register function
  const register = async (
    email: string,
    password: string,
    displayName: string
  ): Promise<void> => {
    dispatch({ type: 'SET_LOADING', payload: true });

    if (DEMO_MODE) {
      // Demo mode: accept any registration
      await new Promise(resolve => setTimeout(resolve, 800)); // Simulate network delay

      const demoUser: User = {
        id: `demo-user-${Date.now()}`,
        email,
        displayName,
        photoURL: undefined,
        createdAt: new Date(),
      };

      dispatch({ type: 'SET_USER', payload: demoUser });
      return;
    }

    // Real Firebase registration
    try {
      const { registerUser } = await import('../services/auth');
      const user = await registerUser(email, password, displayName);
      dispatch({ type: 'SET_USER', payload: user });
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false });
      throw error;
    }
  };

  // Logout function
  const logout = async (): Promise<void> => {
    dispatch({ type: 'SET_LOADING', payload: true });

    if (DEMO_MODE) {
      await new Promise(resolve => setTimeout(resolve, 300));
      dispatch({ type: 'LOGOUT' });
      return;
    }

    try {
      const { logoutUser } = await import('../services/auth');
      await logoutUser();
      dispatch({ type: 'LOGOUT' });
    } catch (error) {
      dispatch({ type: 'SET_LOADING', payload: false });
      throw error;
    }
  };

  const value: AuthContextType = {
    ...state,
    login,
    register,
    logout,
    isDemoMode: DEMO_MODE,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook to use auth context
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
