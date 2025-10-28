# Arquitectura de Communication

Esta carpeta contiene la implementación de la arquitectura de comunicaciones siguiendo los principios de Clean Architecture con el patrón establecido.

## Estructura de Carpetas

```
core/Communication/
├── domain/
│   ├── gateway.ts          # Interfaz abstracta para operaciones de communication
│   ├── interfaces.ts       # Entidades y DTOs del dominio (namespace ICommunication)
│   ├── providers.ts        # Configuración de providers
│   ├── use-case.ts         # Caso de uso (CommunicationUseCase)
│   └── README.md          # Esta documentación
└── infrastructure/
    ├── gateway-impl.service.ts # Implementación HTTP del gateway
    └── url.service.ts         # Servicio centralizado de URLs
```

## Componentes

### Domain Layer

- **interfaces.ts**: Define las entidades del dominio usando namespace `ICommunication`
- **gateway.ts**: Define la interfaz abstracta para operaciones de comunicación
- **use-case.ts**: Implementa la lógica de negocio delegando al gateway
- **providers.ts**: Configura los providers de Angular para inyección de dependencias

### Infrastructure Layer

- **gateway-impl.service.ts**: Implementación concreta del gateway que se conecta con la API REST
- **url.service.ts**: Servicio centralizado para gestionar todas las URLs de endpoints

## API Endpoints

La implementación se conecta con la API base: `https://10.72.5.90:7294/api/Communication`

### Endpoints Implementados:

| Método | Endpoint | Descripción | Método en CommunicationUseCase |
|--------|----------|-------------|--------------------------------|
| `POST` | `/Send` | Enviar comunicación | `send()` |
| `POST` | `/SendBulk` | Enviar comunicación masiva | `sendBulk()` |
| `GET` | `/GetById/{communicationId}` | Obtener comunicación por ID | `getById()` |
| `GET` | `/GetSent/{userId}` | Obtener comunicaciones enviadas | `getSent()` |
| `GET` | `/GetReceived/{userId}` | Obtener comunicaciones recibidas | `getReceived()` |
| `GET` | `/GetUnread/{userId}` | Obtener comunicaciones no leídas | `getUnread()` |
| `PATCH` | `/MarkAsRead/{communicationId}` | Marcar comunicación como leída | `markAsRead()` |
| `PATCH` | `/MarkMultipleAsRead` | Marcar múltiples comunicaciones como leídas | `markMultipleAsRead()` |
| `GET` | `/Search/{userId}` | Buscar comunicaciones | `search()` |
| `GET` | `/GetStats/{userId}` | Obtener estadísticas de comunicación | `getStats()` |
| `GET` | `/GetUnreadCount/{userId}` | Obtener conteo de no leídas | `getUnreadCount()` |
| `DELETE` | `/Delete/{communicationId}` | Eliminar comunicación | `delete()` |
| `PATCH` | `/UpdateStatus/{communicationId}` | Actualizar estado de comunicación | `updateStatus()` |
| `GET` | `/GetByCategory/{userId}/{category}` | Obtener por categoría | `getByCategory()` |
| `GET` | `/GetByPriority/{userId}/{priority}` | Obtener por prioridad | `getByPriority()` |

## Entidades Principales

### Communication
```typescript
interface Communication {
  id: string;
  senderId: string;
  receiverId: string;
  title: string;
  content: string;
  priority: 'low' | 'medium' | 'high';
  category: 'general' | 'urgent' | 'announcement' | 'notification';
  status: 'draft' | 'sent' | 'delivered' | 'read';
  sentAt: Date;
  deliveredAt?: Date;
  readAt?: Date;
  isRead: boolean;
  attachments?: Attachment[];
  metadata?: CommunicationMetadata;
}
```

### Attachment
```typescript
interface Attachment {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: string;
  fileUrl: string;
  uploadedAt: Date;
}
```

### CommunicationMetadata
```typescript
interface CommunicationMetadata {
  source: 'system' | 'user' | 'admin';
  tags?: string[];
  expiresAt?: Date;
  requiresConfirmation: boolean;
  confirmationDeadline?: Date;
}
```

## Uso

### Inyección del UseCase
```typescript
import { CommunicationUseCase } from './core/Communication/domain/use-case';

@Component({...})
export class MyComponent {
  constructor(private communicationUseCase: CommunicationUseCase) {}
}
```

### Enviar Comunicación
```typescript
const request: ICommunication.SendRequest = {
  receiverId: 'user-123',
  title: 'Título de la comunicación',
  content: 'Contenido del mensaje',
  priority: 'high',
  category: 'urgent'
};

this.communicationUseCase.send(request).subscribe(response => {
  console.log('Comunicación enviada:', response.communication);
});
```

### Obtener Comunicaciones Recibidas
```typescript
const request: ICommunication.GetReceivedRequest = {
  userId: 'user-123',
  page: 1,
  pageSize: 10,
  isRead: false
};

this.communicationUseCase.getReceived(request).subscribe(response => {
  console.log('Comunicaciones:', response.communications);
});
```

### Marcar como Leída
```typescript
const request: ICommunication.MarkAsReadRequest = {
  communicationId: 'comm-123',
  userId: 'user-123'
};

this.communicationUseCase.markAsRead(request).subscribe(response => {
  console.log('Marcada como leída:', response.success);
});
```

## Configuración

Para usar este módulo, asegúrate de incluir los providers en tu `app.config.ts`:

```typescript
import { CommunicationProviders } from './core/Communication/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... otros providers
    ...CommunicationProviders,
  ]
};
```

## Características Avanzadas

### Filtros Avanzados
- Filtrado por prioridad (low, medium, high)
- Filtrado por categoría (general, urgent, announcement, notification)
- Filtrado por estado (draft, sent, delivered, read)
- Filtrado por fechas (dateFrom, dateTo)
- Búsqueda por texto

### Comunicación Masiva
- Envío a múltiples destinatarios
- Seguimiento de entrega y lectura
- Estadísticas de comunicación

### Gestión de Archivos
- Soporte para adjuntos
- Múltiples tipos de archivo
- URLs de descarga seguras

### Metadatos Extendidos
- Etiquetas personalizadas
- Fechas de expiración
- Confirmaciones requeridas
- Fuente de la comunicación (system, user, admin)
