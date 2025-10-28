# Arquitectura de Roles

Esta carpeta contiene la implementación de la arquitectura de gestión de roles siguiendo los principios de Clean Architecture con el patrón establecido.

## Estructura de Carpetas

```
core/Roles/
├── domain/
│   ├── gateway.ts          # Interfaz abstracta para operaciones de roles
│   ├── interfaces.ts       # Entidades y DTOs del dominio (namespace IRoles)
│   ├── providers.ts        # Configuración de providers
│   ├── use-case.ts         # Caso de uso (RolesUseCase)
│   └── README.md          # Esta documentación
└── infrastructure/
    ├── gateway-impl.service.ts # Implementación HTTP del gateway
    └── url.service.ts         # Servicio centralizado de URLs
```

## Componentes

### Domain Layer

- **interfaces.ts**: Define las entidades del dominio usando namespace `IRoles`
- **gateway.ts**: Define la interfaz abstracta para operaciones de roles
- **use-case.ts**: Implementa la lógica de negocio delegando al gateway
- **providers.ts**: Configura los providers de Angular para inyección de dependencias

### Infrastructure Layer

- **gateway-impl.service.ts**: Implementación concreta del gateway que se conecta con la API REST
- **url.service.ts**: Servicio centralizado para gestionar todas las URLs de endpoints

## API Endpoints

La implementación se conecta con la API base: `https://10.72.5.90:7294/api/Roles`

### Endpoints Implementados:

| Método | Endpoint | Descripción | Método en RolesUseCase |
|--------|----------|-------------|------------------------|
| `POST` | `/Create` | Crear nuevo rol | `create()` |
| `PUT` | `/Update` | Actualizar rol existente | `update()` |
| `GET` | `/GetById/{roleId}` | Obtener rol por ID | `getById()` |
| `GET` | `/GetByName/{name}` | Obtener rol por nombre | `getByName()` |
| `GET` | `/GetAll` | Obtener todos los roles | `getAll()` |
| `DELETE` | `/Delete/{roleId}` | Eliminar rol | `delete()` |
| `GET` | `/Exists/{name}` | Verificar si rol existe | `exists()` |

## Uso

### En app.config.ts:
```typescript
import { RolesProviders } from './core/Roles/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... otros providers
    ...RolesProviders
  ]
};
```

### En servicios:
```typescript
import { RolesUseCase } from './core/Roles/domain/use-case';
import { IRoles } from './core/Roles/domain/interfaces';
```

### Ejemplos de Uso:

```typescript
// Inyectar RolesUseCase
constructor(private rolesUseCase: RolesUseCase) {}

// Crear rol
const createRequest: IRoles.CreateRequest = {
  name: 'Editor',
  description: 'Puede editar contenido pero no administrar usuarios',
  permissions: ['content.read', 'content.write', 'content.edit'],
  isActive: true
};
this.rolesUseCase.create(createRequest).subscribe(response => {
  console.log('Rol creado:', response.role);
});

// Obtener todos los roles
const getAllRequest: IRoles.GetAllRequest = {
  includeInactive: false,
  includeSystemRoles: true
};
this.rolesUseCase.getAll(getAllRequest).subscribe(response => {
  console.log('Roles:', response.roles);
  console.log('Total:', response.count);
});

// Obtener rol por ID
const getByIdRequest: IRoles.GetByIdRequest = {
  roleId: 'role-123'
};
this.rolesUseCase.getById(getByIdRequest).subscribe(response => {
  console.log('Rol:', response.role);
});

// Verificar si rol existe
const existsRequest: IRoles.ExistsRequest = {
  name: 'Administrator'
};
this.rolesUseCase.exists(existsRequest).subscribe(response => {
  console.log('Existe:', response.exists);
  if (response.exists) {
    console.log('Rol encontrado:', response.role);
  }
});

// Actualizar rol
const updateRequest: IRoles.UpdateRequest = {
  id: 'role-123',
  name: 'Super Editor',
  description: 'Editor con permisos extendidos',
  permissions: ['content.read', 'content.write', 'content.edit', 'content.publish']
};
this.rolesUseCase.update(updateRequest).subscribe(response => {
  console.log('Rol actualizado:', response.role);
});

// Eliminar rol
const deleteRequest: IRoles.DeleteRequest = {
  roleId: 'role-123'
};
this.rolesUseCase.delete(deleteRequest).subscribe(response => {
  console.log('Eliminado:', response.success);
  console.log('Mensaje:', response.message);
});
```

## Características

- ✅ **Namespace IRoles** para organización de interfaces
- ✅ **inject()** para inyección de dependencias moderna
- ✅ **RolesUrlService** centralizado para gestión de endpoints
- ✅ **Gateway simple** sin lógica compleja de mapeo
- ✅ **Use Case como delegador** directo al gateway
- ✅ **Tipado fuerte** con TypeScript
- ✅ **Separación clara** entre dominio e infraestructura
- ✅ **Gestión de permisos** integrada en los roles
- ✅ **Soporte para roles del sistema** y roles personalizados
- ✅ **Validación de existencia** antes de crear roles duplicados

## Entidades Principales

### Role
- **id**: Identificador único del rol
- **name**: Nombre del rol (único)
- **description**: Descripción del propósito del rol
- **permissions**: Array de permisos asignados
- **isActive**: Estado activo/inactivo
- **isSystemRole**: Indica si es un rol del sistema (no editable)
- **createdAt/updatedAt**: Timestamps de auditoría
- **createdBy/updatedBy**: Usuario que creó/modificó

### Permission
- **id**: Identificador único del permiso
- **name**: Nombre del permiso
- **description**: Descripción del permiso
- **module**: Módulo al que pertenece
- **action**: Acción que permite realizar
