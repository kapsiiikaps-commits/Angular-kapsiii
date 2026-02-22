import { authReducer } from './auth.reducer';
import { initialAuthState } from './auth.state';
import * as AuthActions from './auth.actions';

describe('Auth Reducer', () => {
  describe('unknown action', () => {
    it('should return the default state', () => {
      const action = { type: 'Unknown' };
      const state = authReducer(initialAuthState, action as any);

      expect(state).toBe(initialAuthState);
    });
  });

  describe('login action', () => {
    it('should set loading to true and clear error', () => {
      const action = AuthActions.login({ username: 'test', password: 'test' });
      const state = authReducer(initialAuthState, action);

      expect(state.loading).toBe(true);
      expect(state.error).toBeNull();
    });
  });

  describe('loginSuccess action', () => {
    it('should set user, token, and isAuthenticated', () => {
      const user = { id: '1', username: 'test', email: 'test@example.com' };
      const token = 'test-token';
      const action = AuthActions.loginSuccess({ user, token });
      const state = authReducer(initialAuthState, action);

      expect(state.user).toEqual(user);
      expect(state.token).toBe(token);
      expect(state.isAuthenticated).toBe(true);
      expect(state.loading).toBe(false);
      expect(state.error).toBeNull();
    });
  });

  describe('loginFailure action', () => {
    it('should set error and stop loading', () => {
      const error = 'Login failed';
      const action = AuthActions.loginFailure({ error });
      const state = authReducer(initialAuthState, action);

      expect(state.error).toBe(error);
      expect(state.loading).toBe(false);
      expect(state.isAuthenticated).toBe(false);
    });
  });

  describe('logout action', () => {
    it('should set loading to true', () => {
      const action = AuthActions.logout();
      const state = authReducer(initialAuthState, action);

      expect(state.loading).toBe(true);
    });
  });

  describe('logoutSuccess action', () => {
    it('should reset state to initial state', () => {
      const authenticatedState = {
        user: { id: '1', username: 'test' },
        token: 'token',
        loading: false,
        error: null,
        isAuthenticated: true,
      };
      const action = AuthActions.logoutSuccess();
      const state = authReducer(authenticatedState, action);

      expect(state).toEqual(initialAuthState);
    });
  });
});
