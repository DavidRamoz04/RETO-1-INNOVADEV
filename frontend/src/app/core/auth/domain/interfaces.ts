export namespace IAuth {
  export interface LoginRequest {
    email: string;
    password: string;
  }

  export interface RegisterRequest {
    email: string;
    password: string;
    confirmPassword: string;
    name: string;
    role?: string;
  }

  export interface LoginResponse {
    token: string;
    refreshToken?: string;
    user: User;
    expiresIn: number;
  }

  export interface RegisterResponse {
    user: User;
    message: string;
  }

  export interface User {
    id: string;
    email: string;
    name: string;
    role: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
  }

  export interface RefreshTokenRequest {
    refreshToken: string;
  }

  export interface ValidateTokenRequest {
    token: string;
  }

  export interface ValidateTokenResponse {
    isValid: boolean;
    user?: User;
    expiresAt?: Date;
  }

  export interface ChangePasswordRequest {
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }

  export interface ChangePasswordResponse {
    message: string;
    success: boolean;
  }

  export interface LogoutRequest {
    token: string;
  }

  export interface AuthError {
    code: string;
    message: string;
    details?: any;
  }

  // Interfaz legacy para compatibilidad
  export interface LegacyLoginRequest {
    username: string;
    password: string;
    rememberMe?: boolean;
  }
}

