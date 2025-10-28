import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";

import { UrlService } from "./url.service";
import { AuthGateway } from "../domain/gateway";
import { IAuth } from "../domain/interfaces";
import { HttpClient } from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class ImplAuthGateway implements AuthGateway {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly url = inject(UrlService);

  login(request: IAuth.LoginRequest): Observable<IAuth.LoginResponse> {
    return this.http.post<IAuth.LoginResponse>(this.url.getLoginUrl(), request);
  }
  register(request: IAuth.RegisterRequest): Observable<IAuth.RegisterResponse> {
    return this.http.post<IAuth.RegisterResponse>(this.url.getRegisterUrl(), request);
  }
  validateToken(request: IAuth.ValidateTokenRequest): Observable<IAuth.ValidateTokenResponse> {
    return this.http.post<IAuth.ValidateTokenResponse>(this.url.getValidateTokenUrl(), request);
  }
  changePassword(request: IAuth.ChangePasswordRequest): Observable<IAuth.ChangePasswordResponse> {
    return this.http.post<IAuth.ChangePasswordResponse>(this.url.getChangePasswordUrl(), request);
  }
  refreshToken(request: IAuth.RefreshTokenRequest): Observable<IAuth.LoginResponse> {
    return this.http.post<IAuth.LoginResponse>(this.url.getRefreshTokenUrl(), request);
  }
  getCurrentUser(): Observable<IAuth.User | null> {
    return this.http.get<IAuth.User | null>(this.url.getCurrentUserUrl());
  }
}
