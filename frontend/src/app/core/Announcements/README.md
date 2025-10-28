# Arquitectura de Announcements

Esta carpeta contiene la implementación de la arquitectura de anuncios siguiendo los principios de Clean Architecture con el patrón establecido.

## Estructura de Carpetas

```
core/Announcements/
├── domain/
│   ├── gateway.ts          # Interfaz abstracta para operaciones de announcements
│   ├── interfaces.ts       # Entidades y DTOs del dominio (namespace IAnnouncements)
│   ├── providers.ts        # Configuración de providers
│   ├── use-case.ts         # Caso de uso (AnnouncementsUseCase)
│   └── README.md          # Esta documentación
└── infrastructure/
    ├── gateway-impl.service.ts # Implementación HTTP del gateway
    └── url.service.ts         # Servicio centralizado de URLs
```

## Componentes

### Domain Layer

- **interfaces.ts**: Define las entidades del dominio usando namespace `IAnnouncements`
- **gateway.ts**: Define la interfaz abstracta para operaciones de anuncios
- **use-case.ts**: Implementa la lógica de negocio delegando al gateway
- **providers.ts**: Configura los providers de Angular para inyección de dependencias

### Infrastructure Layer

- **gateway-impl.service.ts**: Implementación concreta del gateway que se conecta con la API REST
- **url.service.ts**: Servicio centralizado para gestionar todas las URLs de endpoints

## API Endpoints

La implementación se conecta con la API base: `https://10.72.5.90:7294/api/Announcements`

### Endpoints Implementados:

| Método | Endpoint | Descripción | Método en AnnouncementsUseCase |
|--------|----------|-------------|--------------------------------|
| `POST` | `/Create` | Crear nuevo anuncio | `create()` |
| `PUT` | `/Update` | Actualizar anuncio existente | `update()` |
| `PATCH` | `/ToggleStatus/{announcementId}` | Cambiar estado del anuncio | `toggleStatus()` |
| `GET` | `/GetActiveForUser/{userId}` | Obtener anuncios activos para usuario | `getActiveForUser()` |
| `GET` | `/GetById/{announcementId}` | Obtener anuncio por ID | `getById()` |
| `GET` | `/GetPaginated` | Obtener anuncios paginados | `getPaginated()` |
| `DELETE` | `/Delete/{announcementId}` | Eliminar anuncio | `delete()` |

## Uso

### En app.config.ts:
```typescript
import { AnnouncementsProviders } from './core/Announcements/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... otros providers
    ...AnnouncementsProviders
  ]
};
```

### En servicios:
```typescript
import { AnnouncementsUseCase } from './core/Announcements/domain/use-case';
import { IAnnouncements } from './core/Announcements/domain/interfaces';
```

### Ejemplos de Uso:

```typescript
// Inyectar AnnouncementsUseCase
constructor(private announcementsUseCase: AnnouncementsUseCase) {}

// Crear anuncio
const createRequest: IAnnouncements.CreateRequest = {
  title: 'Nuevo Anuncio',
  content: 'Contenido del anuncio...',
  priority: 'high',
  tags: ['importante', 'urgente']
};
this.announcementsUseCase.create(createRequest).subscribe(response => {
  console.log('Anuncio creado:', response.announcement);
});

// Obtener anuncios paginados
const paginatedRequest: IAnnouncements.GetPaginatedRequest = {
  page: 1,
  pageSize: 10,
  search: 'búsqueda',
  isActive: true
};
this.announcementsUseCase.getPaginated(paginatedRequest).subscribe(response => {
  console.log('Anuncios:', response.announcements);
  console.log('Total:', response.totalCount);
});

// Obtener anuncio por ID
const getByIdRequest: IAnnouncements.GetByIdRequest = {
  announcementId: 'announcement-id-123'
};
this.announcementsUseCase.getById(getByIdRequest).subscribe(response => {
  console.log('Anuncio:', response.announcement);
});

// Cambiar estado
const toggleRequest: IAnnouncements.ToggleStatusRequest = {
  announcementId: 'announcement-id-123'
};
this.announcementsUseCase.toggleStatus(toggleRequest).subscribe(response => {
  console.log('Estado cambiado:', response.announcement.isActive);
});
```

## Características

- ✅ **Namespace IAnnouncements** para organización de interfaces
- ✅ **inject()** para inyección de dependencias moderna
- ✅ **UrlService** centralizado para gestión de endpoints
- ✅ **Gateway simple** sin lógica compleja de mapeo
- ✅ **Use Case como delegador** directo al gateway
- ✅ **Tipado fuerte** con TypeScript
- ✅ **Separación clara** entre dominio e infraestructura
