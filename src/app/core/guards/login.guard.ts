import { Injectable } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { Observable, map, take } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectIsAuthenticated } from '@state/auth/auth.selectors';

@Injectable({
  providedIn: 'root',
})
export class LoginGuard {
  constructor(
    private store: Store,
    private router: Router,
  ) {}

  canActivate(): Observable<boolean | UrlTree> {
    return this.store.select(selectIsAuthenticated).pipe(
      take(1),
      map((isAuthenticated) => {
        if (!isAuthenticated) {
          return true;
        }
        // If already authenticated, redirect to dashboard
        return this.router.createUrlTree(['/dashboard']);
      }),
    );
  }
}
