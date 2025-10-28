import { Injectable } from '@angular/core';
import { CanActivate, Router, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthUseCase } from '../auth/domain/use-case';

@Injectable({
  providedIn: 'root'
})
export class AdminOnlyGuard implements CanActivate {
  constructor(
    private authService: AuthUseCase,
    private router: Router
  ) {}

  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.authService.getCurrentUser().pipe(
      map(user => {
        if (user && user.role === 'admin') {
          return true;
        } else if (user) {
          // User is authenticated but not admin - redirect to dashboard
          return this.router.createUrlTree(['/dashboard']);
        } else {
          // User is not authenticated
          return this.router.createUrlTree(['/login']);
        }
      })
    );
  }
}
