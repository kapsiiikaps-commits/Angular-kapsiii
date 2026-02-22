import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { map, catchError, exhaustMap, tap } from 'rxjs/operators';
import * as AuthActions from './auth.actions';
import { AuthService } from '@core/services/auth.service';

@Injectable()
export class AuthEffects {
  constructor(
    private actions$: Actions,
    private authService: AuthService,
    private router: Router,
  ) {}

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.login),
      exhaustMap(({ username, password }) =>
        this.authService.login(username, password).pipe(
          map((response) => {
            // Store token in localStorage
            localStorage.setItem('auth_token', response.token);
            return AuthActions.loginSuccess({ user: response.user, token: response.token });
          }),
          catchError((error) => {
            const errorMessage = error?.error?.message || 'Login failed. Please try again.';
            return of(AuthActions.loginFailure({ error: errorMessage }));
          }),
        ),
      ),
    ),
  );

  loginSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.loginSuccess),
        tap(() => {
          this.router.navigate(['/dashboard']);
        }),
      ),
    { dispatch: false },
  );

  logout$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.logout),
      tap(() => {
        // Remove token from localStorage
        localStorage.removeItem('auth_token');
      }),
      map(() => AuthActions.logoutSuccess()),
    ),
  );

  logoutSuccess$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(AuthActions.logoutSuccess),
        tap(() => {
          this.router.navigate(['/login']);
        }),
      ),
    { dispatch: false },
  );

  loadUserFromToken$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AuthActions.loadUserFromToken),
      exhaustMap(() => {
        const token = localStorage.getItem('auth_token');
        if (!token) {
          return of(AuthActions.loadUserFromTokenFailure());
        }

        return this.authService.validateToken(token).pipe(
          map((user) => AuthActions.loadUserFromTokenSuccess({ user })),
          catchError(() => {
            localStorage.removeItem('auth_token');
            return of(AuthActions.loadUserFromTokenFailure());
          }),
        );
      }),
    ),
  );
}
