import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';

import { routes } from './app.routes';
import { AuthProviders } from './core/auth/domain/providers';
import { AnnouncementsProviders } from './core/Announcements/domain/providers';
import { MessagesProviders } from './core/Messages/domain/providers';
import { CommunicationProviders } from './core/Communication/domain/providers';
import { ReadConfirmationsProviders } from './core/ReadConfirmations/domain/providers';
import { RolesProviders } from './core/Roles/domain/providers';
import { UsersProviders } from './core/Users/domain/providers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    provideHttpClient(withInterceptorsFromDi()),
    
    // Auth providers - Usando API real para autenticación
    ...AuthProviders,
    
    // Announcements providers - Usando API real para anuncios
    ...AnnouncementsProviders,
    
    // Messages providers - Usando API real para mensajes
    ...MessagesProviders,
    
    // Communication providers - Usando API real para comunicaciones
    ...CommunicationProviders,
    
    // ReadConfirmations providers - Usando API real para confirmaciones de lectura
    ...ReadConfirmationsProviders,
    
    // Roles providers - Usando API real para gestión de roles
    ...RolesProviders,
    
    // Users providers - Usando API real para gestión de usuarios
    ...UsersProviders
  ]
};
