import { createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';
import { initialAuthState } from './auth.state';

export const authReducer = createReducer(
  initialAuthState,
  
  // Login
  on(AuthActions.login, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  
  on(AuthActions.loginSuccess, (state, { user, token }) => ({
    ...state,
    user,
    token,
    loading: false,
    error: null,
    isAuthenticated: true,
  })),
  
  on(AuthActions.loginFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
    isAuthenticated: false,
  })),
  
  // Logout
  on(AuthActions.logout, (state) => ({
    ...state,
    loading: true,
  })),
  
  on(AuthActions.logoutSuccess, () => initialAuthState),
  
  // Load User from Token
  on(AuthActions.loadUserFromToken, (state) => ({
    ...state,
    loading: true,
  })),
  
  on(AuthActions.loadUserFromTokenSuccess, (state, { user }) => ({
    ...state,
    user,
    loading: false,
    isAuthenticated: true,
  })),
  
  on(AuthActions.loadUserFromTokenFailure, (state) => ({
    ...state,
    loading: false,
    user: null,
    token: null,
    isAuthenticated: false,
  })),
);
