# Arquitectura de Messages

Esta carpeta contiene la implementación de la arquitectura de mensajes siguiendo los principios de Clean Architecture con el patrón establecido.

## Estructura de Carpetas

```
core/Messages/
├── domain/
│   ├── gateway.ts          # Interfaz abstracta para operaciones de messages
│   ├── interfaces.ts       # Entidades y DTOs del dominio (namespace IMessages)
│   ├── providers.ts        # Configuración de providers
│   ├── use-case.ts         # Caso de uso (MessagesUseCase)
│   └── README.md          # Esta documentación
└── infrastructure/
    ├── gateway-impl.service.ts # Implementación HTTP del gateway
    └── url.service.ts         # Servicio centralizado de URLs
```

## Componentes

### Domain Layer

- **interfaces.ts**: Define las entidades del dominio usando namespace `IMessages`
- **gateway.ts**: Define la interfaz abstracta para operaciones de mensajes
- **use-case.ts**: Implementa la lógica de negocio delegando al gateway
- **providers.ts**: Configura los providers de Angular para inyección de dependencias

### Infrastructure Layer

- **gateway-impl.service.ts**: Implementación concreta del gateway que se conecta con la API REST
- **url.service.ts**: Servicio centralizado para gestionar todas las URLs de endpoints

## API Endpoints

La implementación se conecta con la API base: `https://10.72.5.90:7294/api/Messages`

### Endpoints Implementados:

| Método | Endpoint | Descripción | Método en MessagesUseCase |
|--------|----------|-------------|---------------------------|
| `POST` | `/Send` | Enviar mensaje | `send()` |
| `GET` | `/GetById/{messageId}` | Obtener mensaje por ID | `getById()` |
| `GET` | `/GetConversation/{user1Id}/{user2Id}` | Obtener conversación entre usuarios | `getConversation()` |
| `GET` | `/GetSent/{userId}` | Obtener mensajes enviados | `getSent()` |
| `GET` | `/GetReceived/{userId}` | Obtener mensajes recibidos | `getReceived()` |
| `GET` | `/GetUnread/{userId}` | Obtener mensajes no leídos | `getUnread()` |
| `PATCH` | `/MarkAsRead/{messageId}` | Marcar mensaje como leído | `markAsRead()` |
| `PATCH` | `/MarkMultipleAsRead` | Marcar múltiples mensajes como leídos | `markMultipleAsRead()` |
| `GET` | `/Search/{userId}` | Buscar mensajes | `search()` |
| `GET` | `/GetLatestConversations/{userId}` | Obtener últimas conversaciones | `getLatestConversations()` |
| `GET` | `/GetUnreadCount/{userId}` | Obtener conteo de no leídos | `getUnreadCount()` |

## Uso

### En app.config.ts:
```typescript
import { MessagesProviders } from './core/Messages/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    // ... otros providers
    ...MessagesProviders
  ]
};
```

### En servicios:
```typescript
import { MessagesUseCase } from './core/Messages/domain/use-case';
import { IMessages } from './core/Messages/domain/interfaces';
```

### Ejemplos de Uso:

```typescript
// Inyectar MessagesUseCase
constructor(private messagesUseCase: MessagesUseCase) {}

// Enviar mensaje
const sendRequest: IMessages.SendRequest = {
  receiverId: 'user-456',
  content: 'Hola, ¿cómo estás?',
  messageType: 'text'
};
this.messagesUseCase.send(sendRequest).subscribe(response => {
  console.log('Mensaje enviado:', response.message);
});

// Obtener conversación
const conversationRequest: IMessages.GetConversationRequest = {
  user1Id: 'user-123',
  user2Id: 'user-456',
  page: 1,
  pageSize: 20
};
this.messagesUseCase.getConversation(conversationRequest).subscribe(response => {
  console.log('Mensajes:', response.messages);
});

// Obtener mensajes no leídos
const unreadRequest: IMessages.GetUnreadRequest = {
  userId: 'user-123'
};
this.messagesUseCase.getUnread(unreadRequest).subscribe(response => {
  console.log('Mensajes no leídos:', response.messages);
  console.log('Cantidad:', response.count);
});

// Marcar como leído
const markReadRequest: IMessages.MarkAsReadRequest = {
  messageId: 'message-789'
};
this.messagesUseCase.markAsRead(markReadRequest).subscribe(response => {
  console.log('Mensaje marcado como leído:', response.success);
});

// Buscar mensajes
const searchRequest: IMessages.SearchRequest = {
  userId: 'user-123',
  query: 'importante',
  page: 1,
  pageSize: 10
};
this.messagesUseCase.search(searchRequest).subscribe(response => {
  console.log('Resultados:', response.messages);
});
```

## Características

- ✅ **Namespace IMessages** para organización de interfaces
- ✅ **inject()** para inyección de dependencias moderna
- ✅ **MessagesUrlService** centralizado para gestión de endpoints
- ✅ **Gateway simple** sin lógica compleja de mapeo
- ✅ **Use Case como delegador** directo al gateway
- ✅ **Tipado fuerte** con TypeScript
- ✅ **Separación clara** entre dominio e infraestructura
- ✅ **Soporte para paginación** en endpoints que lo requieren
- ✅ **Manejo de parámetros** opcionales con HttpParams
