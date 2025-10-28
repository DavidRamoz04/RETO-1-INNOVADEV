# Arquitectura Clean Architecture - Sistema de Comunicaciones

Este proyecto implementa **Clean Architecture** en Angular 19 para un sistema de gestión de anuncios/comunicaciones.

## 📁 Estructura de Carpetas

```
src/app/
├── core/                          # Servicios y abstracciones base
│   ├── abstractions/
│   │   ├── repository.interface.ts    # Interfaces de repositorio
│   │   └── use-case.interface.ts      # Interfaces de casos de uso
│   └── services/
│       ├── http-client.service.ts     # Cliente HTTP con manejo de errores
│       ├── notification.service.ts    # Servicio de notificaciones
│       └── loading.service.ts         # Servicio de estados de carga
├── shared/                        # Componentes y utilidades reutilizables
│   ├── components/
│   │   ├── loading-spinner/           # Componente de carga
│   │   ├── pagination/                # Componente de paginación
│   │   └── notification/              # Componente de notificaciones
│   ├── validators/
│   │   └── custom-validators.ts       # Validadores personalizados
│   └── utils/
│       └── form-utils.ts              # Utilidades para formularios
└── features/
    └── announcements/             # Feature de anuncios
        ├── domain/                    # Capa de dominio
        │   ├── entities/              # Entidades del dominio
        │   ├── repositories/          # Interfaces de repositorio
        │   └── use-cases/             # Casos de uso
        ├── infrastructure/           # Capa de infraestructura
        │   └── repositories/          # Implementaciones de repositorio
        └── presentation/             # Capa de presentación
            ├── components/            # Componentes reutilizables
            └── pages/                 # Páginas/Contenedores
```

## 🏗️ Principios de Clean Architecture

### 1. **Capa de Dominio (Domain)**
- **Entidades**: Modelos de negocio puros sin dependencias externas
- **Repositorios**: Interfaces que definen contratos para acceso a datos
- **Casos de Uso**: Lógica de negocio específica de la aplicación

### 2. **Capa de Infraestructura (Infrastructure)**
- **Repositorios HTTP**: Implementaciones concretas que consumen APIs REST
- **Servicios externos**: Integraciones con servicios de terceros

### 3. **Capa de Presentación (Presentation)**
- **Componentes**: UI reutilizable con formularios reactivos
- **Páginas**: Contenedores que orquestan componentes y casos de uso
- **Validaciones**: Validadores personalizados para formularios

## 🔧 Características Implementadas

### ✅ Formularios Reactivos
- Validaciones personalizadas
- Manejo de errores en tiempo real
- Utilidades para gestión de formularios

### ✅ Paginación
- Componente reutilizable
- Navegación intuitiva
- Información de elementos mostrados

### ✅ Manejo de Errores
- Interceptores HTTP
- Notificaciones de error
- Reintentos automáticos

### ✅ Estados de Carga
- Servicio centralizado
- Spinners contextuales
- Múltiples estados simultáneos

### ✅ Notificaciones
- Sistema de toast notifications
- Diferentes tipos (success, error, warning, info)
- Auto-dismiss configurable

## 🚀 Rutas Configuradas

```typescript
/announcements              # Lista de anuncios
/announcements/create       # Crear nuevo anuncio
/announcements/:id          # Detalle del anuncio
/announcements/:id/edit     # Editar anuncio
```

## 📝 Modelos TypeScript

### Announcement Entity
```typescript
interface Announcement {
  id: string;
  title: string;
  content: string;
  summary?: string;
  author: string;
  authorEmail: string;
  category: AnnouncementCategory;
  priority: AnnouncementPriority;
  status: AnnouncementStatus;
  publishDate: Date;
  expiryDate?: Date;
  tags: string[];
  attachments: AnnouncementAttachment[];
  viewCount: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

## 🔄 Casos de Uso Implementados

1. **GetAnnouncementsUseCase**: Obtener lista paginada de anuncios
2. **CreateAnnouncementUseCase**: Crear nuevo anuncio con validaciones
3. **GetAnnouncementByIdUseCase**: Obtener anuncio específico e incrementar vistas

## 🎨 Componentes UI

### AnnouncementListComponent
- Lista con filtros avanzados
- Paginación integrada
- Búsqueda en tiempo real
- Cards responsivas con información completa

### AnnouncementFormComponent
- Formulario reactivo completo
- Validaciones en tiempo real
- Gestión de tags dinámicas
- Campos de fecha con validación de rango

### PaginationComponent
- Navegación completa (primera, anterior, siguiente, última)
- Información de elementos mostrados
- Responsive design

## 🔧 Servicios Core

### HttpClientService
- Wrapper del HttpClient de Angular
- Manejo centralizado de errores
- Reintentos automáticos
- Construcción automática de parámetros

### NotificationService
- Sistema de notificaciones toast
- Múltiples tipos de notificación
- Auto-dismiss configurable
- Queue de notificaciones

### LoadingService
- Estados de carga por contexto
- Múltiples loaders simultáneos
- Observable patterns

## 🎯 Beneficios de esta Arquitectura

1. **Separación de Responsabilidades**: Cada capa tiene una responsabilidad específica
2. **Testabilidad**: Fácil testing unitario con mocks
3. **Mantenibilidad**: Código organizado y fácil de mantener
4. **Escalabilidad**: Fácil agregar nuevos features
5. **Reutilización**: Componentes y servicios reutilizables
6. **Independencia**: Capas desacopladas entre sí

## 🚀 Comandos de Desarrollo

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm start

# Construir para producción
npm run build

# Ejecutar tests
npm test
```

## 📋 Próximos Pasos

- [ ] Implementar UpdateAnnouncementUseCase
- [ ] Agregar tests unitarios
- [ ] Implementar interceptores de autenticación
- [ ] Agregar más validaciones de negocio
- [ ] Implementar cache de datos
- [ ] Agregar internacionalización (i18n)
