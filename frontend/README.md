# Sistema de Comunicaciones - Competencia IA

Sistema web de comunicaciones desarrollado con Angular 19 que incluye autenticación, dashboard administrativo, gestión de anuncios y módulo de comunicaciones.

## 📋 Requisitos Previos

Antes de clonar y ejecutar el proyecto, asegúrate de tener instalado:

- **Node.js** (versión 18.x o superior) - [Descargar aquí](https://nodejs.org/)
- **npm** (viene incluido con Node.js) o **yarn**
- **Angular CLI** (versión 19.x)
- **Git** - [Descargar aquí](https://git-scm.com/)

### Verificar instalaciones:
```bash
node --version    # Debe mostrar v18.x.x o superior
npm --version     # Debe mostrar 9.x.x o superior
ng version        # Debe mostrar Angular CLI 19.x.x
```

## 🚀 Instrucciones de Instalación

### 1. Clonar el Repositorio
```bash
git clone <URL_DEL_REPOSITORIO>
cd communications
```

### 2. Instalar Angular CLI (si no está instalado)
```bash
npm install -g @angular/cli@19
```

### 3. Instalar Dependencias
```bash
npm install
```

### 4. Configurar Variables de Entorno
El proyecto usa un archivo de configuración de entorno. Verifica que existe:
```bash
src/app/core/Config/enviroment.ts
```

**Contenido esperado:**
```typescript
export const environment = {
  production: false,
  apiUrl: 'https://10.72.5.90:7294/api'  // Ajustar según tu servidor
};
```

## 🏃‍♂️ Ejecutar el Proyecto

### Servidor de Desarrollo
```bash
ng serve
```
- La aplicación estará disponible en: `http://localhost:4200/`
- Se recarga automáticamente cuando modificas archivos

### Servidor con Puerto Específico
```bash
ng serve --port 4201
```

### Servidor Abierto Automáticamente
```bash
ng serve --open
```

## 🔐 Credenciales de Acceso

### Usuario Administrador (ejemplo)
- **Email:** admin@example.com
- **Password:** admin123

### Usuario Regular (ejemplo)
- **Email:** user@example.com  
- **Password:** user123

*Nota: Las credenciales reales dependen de la configuración del backend.*

## 📱 Navegación del Sistema

### Rutas Principales:
- **Login:** `/ui/login`
- **Dashboard:** `/ui/dashboard`
- **Anuncios:** `/ui/dashboard/announcements`
- **Mensajes:** `/ui/dashboard/messages`

### Rutas Legacy (redirigen automáticamente):
- `/login` → `/ui/login`
- `/dashboard` → `/ui/dashboard`

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas:
```
src/app/
├── core/                    # Módulos de negocio
│   ├── auth/               # Autenticación
│   ├── Announcements/      # Gestión de anuncios
│   ├── Communication/      # Módulo de comunicaciones
│   ├── Messages/           # Mensajes
│   ├── Users/              # Gestión de usuarios
│   └── Config/             # Configuraciones
├── IU/                     # Interfaz de usuario
│   ├── auth/               # Componentes de login
│   ├── dashboard/          # Dashboard y componentes
│   └── shared/             # Componentes compartidos
└── app.routes.ts           # Configuración de rutas
```

### Tecnologías Utilizadas:
- **Angular 19** - Framework principal
- **TypeScript** - Lenguaje de programación
- **SCSS** - Estilos
- **Reactive Forms** - Formularios reactivos
- **Signals** - Gestión de estado reactivo
- **Standalone Components** - Arquitectura moderna
- **Clean Architecture** - Patrón arquitectónico

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm start                    # Ejecutar servidor de desarrollo
ng serve                     # Mismo que npm start

# Build
ng build                     # Build para producción
ng build --configuration development  # Build para desarrollo

# Testing
ng test                      # Ejecutar tests unitarios
ng e2e                       # Ejecutar tests end-to-end

# Linting
ng lint                      # Verificar código con ESLint

# Generar componentes
ng generate component nombre-componente
ng generate service nombre-servicio
```

## 🌐 Configuración del Backend

### URL de la API:
El proyecto está configurado para conectarse a:
```
https://10.72.5.90:7294/api
```

### Endpoints Principales:
- **Auth:** `/api/auth/login`, `/api/auth/register`
- **Announcements:** `/api/announcements/*`
- **Communication:** `/api/communication/*`
- **Messages:** `/api/messages/*`
- **Users:** `/api/users/*`

### Cambiar URL del Backend:
Edita el archivo: `src/app/core/Config/enviroment.ts`
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://tu-servidor:puerto/api'  // Cambiar aquí
};
```

## 🎨 Características del Sistema

### ✅ Funcionalidades Implementadas:
- **Autenticación completa** con JWT
- **Dashboard interactivo** con estadísticas
- **Gestión de anuncios** (CRUD completo)
- **Sistema de comunicaciones** avanzado
- **Permisos por roles** (Admin/Usuario)
- **UI responsive** para móviles y desktop
- **Navegación fluida** con lazy loading
- **Formularios con validaciones**
- **Estados de carga** y manejo de errores

### 👥 Roles de Usuario:
- **Administrador:** Acceso completo, puede crear anuncios
- **Usuario:** Lectura de anuncios, dashboard básico

## 🚨 Solución de Problemas Comunes

### Error: "ng: command not found"
```bash
npm install -g @angular/cli@19
```

### Error: "Cannot resolve dependency"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de CORS en desarrollo:
Agregar proxy para desarrollo:
```bash
ng serve --proxy-config proxy.conf.json
```

### Puerto 4200 ocupado:
```bash
ng serve --port 4201
```

### Error de certificados SSL:
```bash
ng serve --ssl false
```

## 📦 Dependencias Principales

```json
{
  "@angular/core": "^19.x.x",
  "@angular/common": "^19.x.x",
  "@angular/forms": "^19.x.x",
  "@angular/router": "^19.x.x",
  "rxjs": "^7.x.x",
  "typescript": "^5.x.x"
}
```

## 🤝 Contribución

### Para contribuir al proyecto:
1. Fork el repositorio
2. Crea una rama para tu feature: `git checkout -b feature/nueva-funcionalidad`
3. Commit tus cambios: `git commit -m 'Agregar nueva funcionalidad'`
4. Push a la rama: `git push origin feature/nueva-funcionalidad`
5. Abre un Pull Request

### Estándares de Código:
- Usar **TypeScript** estricto
- Seguir **Angular Style Guide**
- Implementar **Clean Architecture**
- Escribir **tests unitarios**
- Documentar **APIs y componentes**

## 📞 Soporte

### En caso de problemas:
1. Verificar que todas las dependencias están instaladas
2. Revisar la configuración del entorno
3. Verificar conectividad con el backend
4. Consultar los logs en la consola del navegador

### Logs útiles:
```bash
# Ver logs detallados
ng serve --verbose

# Ver logs de build
ng build --verbose
```

---

## 📝 Notas Adicionales

- **Navegadores soportados:** Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Resolución mínima:** 320px (móvil)
- **Resolución recomendada:** 1920x1080 (desktop)

*Proyecto desarrollado para Competencia IA - Sistema de Comunicaciones*  
*Última actualización: Octubre 2025*
