import { createAction, props } from '@ngrx/store';

// Login Actions
export const login = createAction('[Auth] Login', props<{ username: string; password: string }>());

export const loginSuccess = createAction(
  '[Auth] Login Success',
  props<{ user: any; token: string }>(),
);

export const loginFailure = createAction('[Auth] Login Failure', props<{ error: string }>());

// Logout Actions
export const logout = createAction('[Auth] Logout');

export const logoutSuccess = createAction('[Auth] Logout Success');

// Load User from Token
export const loadUserFromToken = createAction('[Auth] Load User From Token');

export const loadUserFromTokenSuccess = createAction(
  '[Auth] Load User From Token Success',
  props<{ user: any }>(),
);

export const loadUserFromTokenFailure = createAction('[Auth] Load User From Token Failure');
