# Arquitectura de Autenticación

Esta carpeta contiene la implementación de la arquitectura de autenticación siguiendo los principios de Clean Architecture.

## Estructura de Carpetas

```
core/auth/
├── domain/
│   ├── gateway.ts          # Interfaz abstracta para operaciones de auth
│   ├── interfaces.ts       # Entidades y DTOs del dominio
│   ├── providers.ts        # Configuración de providers
│   ├── use-case.ts         # Casos de uso (LoginUseCase, LogoutUseCase, etc.)
│   └── index.ts           # Exportaciones del dominio
└── infrastructure/
    └── auth-http.gateway.ts # Implementación HTTP del gateway
```

## Componentes

### Domain Layer

- **interfaces.ts**: Define las entidades del dominio (User, LoginRequest, LoginResponse, etc.)
- **gateway.ts**: Define la interfaz abstracta para operaciones de autenticación
- **use-case.ts**: Implementa la lógica de negocio (LoginUseCase, LogoutUseCase, RefreshTokenUseCase)
- **providers.ts**: Configura los providers de Angular para inyección de dependencias

### Infrastructure Layer

- **auth-http.gateway.ts**: Implementación concreta del gateway que se conecta con la API REST

## Uso

### En app.config.ts:
```typescript
import { provideAuth } from './core/auth/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... otros providers
    ...provideAuth()
  ]
};
```

### En servicios:
```typescript
import { AuthUseCase } from './core/auth/domain/use-case';
import { Auth } from './core/auth/domain/interfaces';
```

## API Endpoints

La implementación se conecta con la API base: `https://10.72.5.90:7294/api/Auth`

### Endpoints Implementados:

| Método | Endpoint | Descripción | Método en AuthUseCase |
|--------|----------|-------------|----------------------|
| `POST` | `/Login` | Autenticación de usuario | `login()` |
| `POST` | `/Register` | Registro de nuevo usuario | `register()` |
| `POST` | `/ValidateToken` | Validar token de acceso | `validateToken()` |
| `POST` | `/ChangePassword` | Cambiar contraseña | `changePassword()` |
| `POST` | `/RefreshToken` | Renovar token de acceso | `refreshToken()` |
| `GET` | `/Me` | Obtener usuario actual | `getCurrentUser()` |

### Ejemplos de Uso:

```typescript
// Inyectar AuthUseCase
constructor(private authUseCase: AuthUseCase) {}

// Login
const loginRequest: Auth.LoginRequest = {
  email: 'usuario@ejemplo.com',
  password: 'password123'
};
this.authUseCase.login(loginRequest).subscribe(response => {
  console.log('Token:', response.token);
  console.log('Usuario:', response.user);
});

// Registro
const registerRequest: Auth.RegisterRequest = {
  email: 'nuevo@ejemplo.com',
  password: 'password123',
  confirmPassword: 'password123',
  name: 'Nuevo Usuario'
};
this.authUseCase.register(registerRequest).subscribe(response => {
  console.log('Usuario registrado:', response.user);
});

// Validar Token
const validateRequest: Auth.ValidateTokenRequest = {
  token: 'jwt-token-here'
};
this.authUseCase.validateToken(validateRequest).subscribe(response => {
  console.log('Token válido:', response.isValid);
});

// Cambiar Contraseña
const changePasswordRequest: Auth.ChangePasswordRequest = {
  currentPassword: 'oldPassword',
  newPassword: 'newPassword123',
  confirmNewPassword: 'newPassword123'
};
this.authUseCase.changePassword(changePasswordRequest).subscribe(response => {
  console.log('Contraseña cambiada:', response.success);
});
```
