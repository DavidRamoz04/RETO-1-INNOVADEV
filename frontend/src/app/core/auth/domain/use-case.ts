import { inject } from "@angular/core";
import { AuthGateway } from "./gateway";
import { IAuth } from "./interfaces";
import { Observable } from "rxjs";

export class AuthUseCase {
  public gateway: AuthGateway = inject(AuthGateway);

  login(request: IAuth.LoginRequest): Observable<IAuth.LoginResponse> {
    return this.gateway.login(request);
  }

  register(request: IAuth.RegisterRequest): Observable<IAuth.RegisterResponse> {
    return this.gateway.register(request);
  }

  validateToken(request: IAuth.ValidateTokenRequest): Observable<IAuth.ValidateTokenResponse> {
    return this.gateway.validateToken(request);
  }

  changePassword(request: IAuth.ChangePasswordRequest): Observable<IAuth.ChangePasswordResponse> {
    return this.gateway.changePassword(request);
  }

  refreshToken(request: IAuth.RefreshTokenRequest): Observable<IAuth.LoginResponse> {
    return this.gateway.refreshToken(request);
  }

  getCurrentUser(): Observable<IAuth.User | null> {
    return this.gateway.getCurrentUser();
  }
}