# Arquitectura de Users

Esta carpeta contiene la implementación de la arquitectura de gestión de usuarios siguiendo los principios de Clean Architecture con el patrón establecido.

## Estructura de Carpetas

```
core/Users/
├── domain/
│   ├── gateway.ts          # Interfaz abstracta para operaciones de usuarios
│   ├── interfaces.ts       # Entidades y DTOs del dominio (namespace IUsers)
│   ├── providers.ts        # Configuración de providers
│   ├── use-case.ts         # Caso de uso (UsersUseCase)
│   └── README.md          # Esta documentación
└── infrastructure/
    ├── gateway-impl.service.ts # Implementación HTTP del gateway
    └── url.service.ts         # Servicio centralizado de URLs
```

## Componentes

### Domain Layer

- **interfaces.ts**: Define las entidades del dominio usando namespace `IUsers`
- **gateway.ts**: Define la interfaz abstracta para operaciones de usuarios
- **use-case.ts**: Implementa la lógica de negocio delegando al gateway
- **providers.ts**: Configura los providers de Angular para inyección de dependencias

### Infrastructure Layer

- **gateway-impl.service.ts**: Implementación concreta del gateway que se conecta con la API REST
- **url.service.ts**: Servicio centralizado para gestionar todas las URLs de endpoints

## API Endpoints

La implementación se conecta con la API base: `https://10.72.5.90:7294/api/Users`

### Endpoints Implementados:

| Método | Endpoint | Descripción | Método en UsersUseCase |
|--------|----------|-------------|------------------------|
| `POST` | `/Create` | Crear nuevo usuario | `create()` |
| `PUT` | `/Update` | Actualizar usuario existente | `update()` |
| `GET` | `/GetById/{userId}` | Obtener usuario por ID | `getById()` |
| `GET` | `/GetByEmail/{email}` | Obtener usuario por email | `getByEmail()` |
| `GET` | `/GetActive` | Obtener usuarios activos | `getActive()` |
| `GET` | `/GetByRole/{roleId}` | Obtener usuarios por rol | `getByRole()` |
| `GET` | `/GetByTower/{tower}` | Obtener usuarios por torre | `getByTower()` |
| `GET` | `/GetByApartment/{tower}/{apartment}` | Obtener usuarios por apartamento | `getByApartment()` |
| `PATCH` | `/ToggleStatus/{userId}` | Cambiar estado del usuario | `toggleStatus()` |
| `PATCH` | `/ChangePassword` | Cambiar contraseña del usuario | `changePassword()` |

## Uso

### En app.config.ts:
```typescript
import { UsersProviders } from './core/Users/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... otros providers
    ...UsersProviders
  ]
};
```

### En servicios:
```typescript
import { UsersUseCase } from './core/Users/domain/use-case';
import { IUsers } from './core/Users/domain/interfaces';
```

### Ejemplos de Uso:

```typescript
// Inyectar UsersUseCase
constructor(private usersUseCase: UsersUseCase) {}

// Crear usuario
const createRequest: IUsers.CreateRequest = {
  email: 'juan.perez@ejemplo.com',
  name: 'Juan Pérez',
  firstName: 'Juan',
  lastName: 'Pérez',
  phoneNumber: '+57 300 123 4567',
  roleId: 'role-user-123',
  tower: 'Torre A',
  apartment: '501',
  department: 'Sistemas',
  position: 'Desarrollador',
  password: 'password123',
  isActive: true
};
this.usersUseCase.create(createRequest).subscribe(response => {
  console.log('Usuario creado:', response.user);
});

// Obtener usuarios activos con filtros
const getActiveRequest: IUsers.GetActiveRequest = {
  page: 1,
  pageSize: 20,
  search: 'juan',
  roleId: 'role-admin-123',
  tower: 'Torre A',
  department: 'Sistemas'
};
this.usersUseCase.getActive(getActiveRequest).subscribe(response => {
  console.log('Usuarios activos:', response.users);
  console.log('Total:', response.totalCount);
});

// Obtener usuario por email
const getByEmailRequest: IUsers.GetByEmailRequest = {
  email: 'juan.perez@ejemplo.com'
};
this.usersUseCase.getByEmail(getByEmailRequest).subscribe(response => {
  console.log('Usuario:', response.user);
});

// Obtener usuarios por torre
const getByTowerRequest: IUsers.GetByTowerRequest = {
  tower: 'Torre A',
  page: 1,
  pageSize: 10,
  includeInactive: false
};
this.usersUseCase.getByTower(getByTowerRequest).subscribe(response => {
  console.log('Usuarios en Torre A:', response.users);
});

// Obtener usuarios por apartamento
const getByApartmentRequest: IUsers.GetByApartmentRequest = {
  tower: 'Torre A',
  apartment: '501',
  page: 1,
  pageSize: 10
};
this.usersUseCase.getByApartment(getByApartmentRequest).subscribe(response => {
  console.log('Usuarios en apartamento 501:', response.users);
});

// Cambiar estado de usuario
const toggleStatusRequest: IUsers.ToggleStatusRequest = {
  userId: 'user-123'
};
this.usersUseCase.toggleStatus(toggleStatusRequest).subscribe(response => {
  console.log('Estado cambiado:', response.user.isActive);
});

// Cambiar contraseña
const changePasswordRequest: IUsers.ChangePasswordRequest = {
  userId: 'user-123',
  currentPassword: 'oldPassword123',
  newPassword: 'newPassword456',
  confirmNewPassword: 'newPassword456'
};
this.usersUseCase.changePassword(changePasswordRequest).subscribe(response => {
  console.log('Contraseña cambiada:', response.success);
});

// Actualizar usuario
const updateRequest: IUsers.UpdateRequest = {
  id: 'user-123',
  name: 'Juan Carlos Pérez',
  phoneNumber: '+57 300 987 6543',
  department: 'Desarrollo',
  position: 'Senior Developer'
};
this.usersUseCase.update(updateRequest).subscribe(response => {
  console.log('Usuario actualizado:', response.user);
});
```

## Características

- ✅ **Namespace IUsers** para organización de interfaces
- ✅ **inject()** para inyección de dependencias moderna
- ✅ **UsersUrlService** centralizado para gestión de endpoints
- ✅ **Gateway simple** sin lógica compleja de mapeo
- ✅ **Use Case como delegador** directo al gateway
- ✅ **Tipado fuerte** con TypeScript
- ✅ **Separación clara** entre dominio e infraestructura
- ✅ **Soporte para paginación** en todos los endpoints que lo requieren
- ✅ **Filtros avanzados** por rol, torre, departamento, estado
- ✅ **Gestión de ubicación** con torre y apartamento
- ✅ **Cambio de contraseña** con validaciones
- ✅ **Toggle de estado** para activar/desactivar usuarios

## Entidades Principales

### User
- **Información básica**: id, email, name, firstName, lastName
- **Contacto**: phoneNumber, avatar
- **Estado**: isActive, isEmailVerified
- **Rol**: roleId, roleName
- **Ubicación**: tower, apartment
- **Trabajo**: department, position
- **Auditoría**: createdAt, updatedAt, createdBy, updatedBy
- **Actividad**: lastLoginAt

### UserProfile
- **Usuario**: Información completa del usuario
- **Permisos**: Array de permisos del usuario
- **Preferencias**: Configuraciones personales
- **Estadísticas**: Métricas de actividad

### Filtros y Búsquedas
- **Por texto**: Búsqueda en nombre y email
- **Por rol**: Filtrar usuarios por rol específico
- **Por ubicación**: Torre y/o apartamento
- **Por departamento**: Filtrar por área de trabajo
- **Por estado**: Activos/inactivos
