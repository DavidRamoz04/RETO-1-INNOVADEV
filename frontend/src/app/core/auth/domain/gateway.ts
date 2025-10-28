import { Observable } from 'rxjs';
import { IAuth } from './interfaces';

export abstract class AuthGateway {
  // POST /api/Auth/Login
  abstract login(request: IAuth.LoginRequest): Observable<IAuth.LoginResponse>;
  
  // POST /api/Auth/Register
  abstract register(request: IAuth.RegisterRequest): Observable<IAuth.RegisterResponse>;
  
  // POST /api/Auth/ValidateToken
  abstract validateToken(request: IAuth.ValidateTokenRequest): Observable<IAuth.ValidateTokenResponse>;
  
  // POST /api/Auth/ChangePassword
  abstract changePassword(request: IAuth.ChangePasswordRequest): Observable<IAuth.ChangePasswordResponse>;
  
  // POST /api/Auth/RefreshToken
  abstract refreshToken(request: IAuth.RefreshTokenRequest): Observable<IAuth.LoginResponse>;
  
  // GET /apiAuth/Me
  abstract getCurrentUser(): Observable<IAuth.User | null>;
}
