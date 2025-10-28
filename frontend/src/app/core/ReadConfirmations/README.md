# Arquitectura de ReadConfirmations

Esta carpeta contiene la implementación de la arquitectura de confirmaciones de lectura siguiendo los principios de Clean Architecture con el patrón establecido.

## Estructura de Carpetas

```
core/ReadConfirmations/
├── domain/
│   ├── gateway.ts          # Interfaz abstracta para operaciones de read confirmations
│   ├── interfaces.ts       # Entidades y DTOs del dominio (namespace IReadConfirmations)
│   ├── providers.ts        # Configuración de providers
│   ├── use-case.ts         # Caso de uso (ReadConfirmationsUseCase)
│   └── README.md          # Esta documentación
└── infrastructure/
    ├── gateway-impl.service.ts # Implementación HTTP del gateway
    └── url.service.ts         # Servicio centralizado de URLs
```

## Componentes

### Domain Layer

- **interfaces.ts**: Define las entidades del dominio usando namespace `IReadConfirmations`
- **gateway.ts**: Define la interfaz abstracta para operaciones de confirmaciones de lectura
- **use-case.ts**: Implementa la lógica de negocio delegando al gateway
- **providers.ts**: Configura los providers de Angular para inyección de dependencias

### Infrastructure Layer

- **gateway-impl.service.ts**: Implementación concreta del gateway que se conecta con la API REST
- **url.service.ts**: Servicio centralizado para gestionar todas las URLs de endpoints

## API Endpoints

La implementación se conecta con la API base: `https://10.72.5.90:7294/api/ReadConfirmations`

### Endpoints Implementados:

| Método | Endpoint | Descripción | Método en ReadConfirmationsUseCase |
|--------|----------|-------------|-------------------------------------|
| `POST` | `/MarkAsRead/{announcementId}/{userId}` | Marcar anuncio como leído | `markAsRead()` |
| `GET` | `/HasRead/{announcementId}/{userId}` | Verificar si usuario leyó anuncio | `hasRead()` |
| `GET` | `/GetByAnnouncement/{announcementId}` | Obtener confirmaciones por anuncio | `getByAnnouncement()` |
| `GET` | `/GetUsersWhoRead/{announcementId}` | Obtener usuarios que leyeron | `getUsersWhoRead()` |
| `GET` | `/GetUsersWhoDidNotRead/{announcementId}` | Obtener usuarios que no leyeron | `getUsersWhoDidNotRead()` |
| `GET` | `/GetReadStats/{announcementId}` | Obtener estadísticas de lectura | `getReadStats()` |
| `GET` | `/GetByUser/{userId}` | Obtener confirmaciones por usuario | `getByUser()` |
| `GET` | `/GetReadAnnouncements/{userId}` | Obtener anuncios leídos por usuario | `getReadAnnouncements()` |
| `GET` | `/GetUnreadAnnouncements/{userId}` | Obtener anuncios no leídos por usuario | `getUnreadAnnouncements()` |

## Uso

### En app.config.ts:
```typescript
import { ReadConfirmationsProviders } from './core/ReadConfirmations/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... otros providers
    ...ReadConfirmationsProviders
  ]
};
```

### En servicios:
```typescript
import { ReadConfirmationsUseCase } from './core/ReadConfirmations/domain/use-case';
import { IReadConfirmations } from './core/ReadConfirmations/domain/interfaces';
```

### Ejemplos de Uso:

```typescript
// Inyectar ReadConfirmationsUseCase
constructor(private readConfirmationsUseCase: ReadConfirmationsUseCase) {}

// Marcar como leído
const markReadRequest: IReadConfirmations.MarkAsReadRequest = {
  announcementId: 'announcement-123',
  userId: 'user-456'
};
this.readConfirmationsUseCase.markAsRead(markReadRequest).subscribe(response => {
  console.log('Marcado como leído:', response.success);
});

// Verificar si leyó
const hasReadRequest: IReadConfirmations.HasReadRequest = {
  announcementId: 'announcement-123',
  userId: 'user-456'
};
this.readConfirmationsUseCase.hasRead(hasReadRequest).subscribe(response => {
  console.log('Ha leído:', response.hasRead);
  console.log('Fecha de lectura:', response.readAt);
});

// Obtener estadísticas de lectura
const statsRequest: IReadConfirmations.GetReadStatsRequest = {
  announcementId: 'announcement-123'
};
this.readConfirmationsUseCase.getReadStats(statsRequest).subscribe(response => {
  console.log('Total usuarios:', response.stats.totalUsers);
  console.log('Usuarios que leyeron:', response.stats.readCount);
  console.log('Porcentaje de lectura:', response.stats.readPercentage);
});

// Obtener usuarios que leyeron
const usersWhoReadRequest: IReadConfirmations.GetUsersWhoReadRequest = {
  announcementId: 'announcement-123',
  page: 1,
  pageSize: 20
};
this.readConfirmationsUseCase.getUsersWhoRead(usersWhoReadRequest).subscribe(response => {
  console.log('Usuarios que leyeron:', response.users);
  console.log('Confirmaciones:', response.readConfirmations);
});

// Obtener usuarios que NO leyeron
const usersWhoDidNotReadRequest: IReadConfirmations.GetUsersWhoDidNotReadRequest = {
  announcementId: 'announcement-123',
  page: 1,
  pageSize: 20
};
this.readConfirmationsUseCase.getUsersWhoDidNotRead(usersWhoDidNotReadRequest).subscribe(response => {
  console.log('Usuarios que NO leyeron:', response.users);
});

// Obtener anuncios no leídos por usuario
const unreadRequest: IReadConfirmations.GetUnreadAnnouncementsRequest = {
  userId: 'user-456',
  page: 1,
  pageSize: 10
};
this.readConfirmationsUseCase.getUnreadAnnouncements(unreadRequest).subscribe(response => {
  console.log('Anuncios no leídos:', response.announcements);
});
```

## Características

- ✅ **Namespace IReadConfirmations** para organización de interfaces
- ✅ **inject()** para inyección de dependencias moderna
- ✅ **ReadConfirmationsUrlService** centralizado para gestión de endpoints
- ✅ **Gateway simple** sin lógica compleja de mapeo
- ✅ **Use Case como delegador** directo al gateway
- ✅ **Tipado fuerte** con TypeScript
- ✅ **Separación clara** entre dominio e infraestructura
- ✅ **Soporte para paginación** en endpoints que lo requieren
- ✅ **Manejo de parámetros** opcionales con HttpParams
- ✅ **Estadísticas de lectura** completas
- ✅ **Tracking de usuarios** que leyeron/no leyeron anuncios
