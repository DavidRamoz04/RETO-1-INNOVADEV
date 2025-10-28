export namespace IUsers {
  export interface User {
    id: string;
    email: string;
    name: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    avatar?: string;
    isActive: boolean;
    isEmailVerified: boolean;
    roleId: string;
    roleName: string;
    tower?: string;
    apartment?: string;
    department?: string;
    position?: string;
    lastLoginAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    updatedBy: string;
  }

  export interface UserProfile {
    user: User;
    permissions: string[];
    preferences: UserPreferences;
    statistics: UserStatistics;
  }

  export interface UserPreferences {
    language: string;
    timezone: string;
    theme: 'light' | 'dark' | 'auto';
    notifications: NotificationSettings;
  }

  export interface NotificationSettings {
    email: boolean;
    push: boolean;
    sms: boolean;
    announcements: boolean;
    messages: boolean;
  }

  export interface UserStatistics {
    totalLogins: number;
    messagesReceived: number;
    messagesSent: number;
    announcementsRead: number;
    lastActivity: Date;
  }

  // POST /api/Users/Create
  export interface CreateRequest {
    email: string;
    name: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    roleId: string;
    tower?: string;
    apartment?: string;
    department?: string;
    position?: string;
    isActive?: boolean;
    password: string;
  }

  export interface CreateResponse {
    user: User;
    success: boolean;
    message: string;
  }

  // PUT /api/Users/Update
  export interface UpdateRequest {
    id: string;
    email?: string;
    name?: string;
    firstName?: string;
    lastName?: string;
    phoneNumber?: string;
    roleId?: string;
    tower?: string;
    apartment?: string;
    department?: string;
    position?: string;
    isActive?: boolean;
    avatar?: string;
  }

  export interface UpdateResponse {
    user: User;
    success: boolean;
    message: string;
  }

  // GET /api/Users/GetById/{userId}
  export interface GetByIdRequest {
    userId: string;
  }

  export interface GetByIdResponse {
    user: User;
  }

  // GET /api/Users/GetByEmail/{email}
  export interface GetByEmailRequest {
    email: string;
  }

  export interface GetByEmailResponse {
    user: User;
  }

  // GET /api/Users/GetActive
  export interface GetActiveRequest {
    page?: number;
    pageSize?: number;
    search?: string;
    roleId?: string;
    tower?: string;
    department?: string;
  }

  export interface GetActiveResponse {
    users: User[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Users/GetByRole/{roleId}
  export interface GetByRoleRequest {
    roleId: string;
    page?: number;
    pageSize?: number;
    includeInactive?: boolean;
  }

  export interface GetByRoleResponse {
    users: User[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Users/GetByTower/{tower}
  export interface GetByTowerRequest {
    tower: string;
    page?: number;
    pageSize?: number;
    includeInactive?: boolean;
  }

  export interface GetByTowerResponse {
    users: User[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Users/GetByApartment/{tower}/{apartment}
  export interface GetByApartmentRequest {
    tower: string;
    apartment: string;
    page?: number;
    pageSize?: number;
    includeInactive?: boolean;
  }

  export interface GetByApartmentResponse {
    users: User[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // PATCH /api/Users/ToggleStatus/{userId}
  export interface ToggleStatusRequest {
    userId: string;
  }

  export interface ToggleStatusResponse {
    user: User;
    success: boolean;
    message: string;
  }

  // PATCH /api/Users/ChangePassword
  export interface ChangePasswordRequest {
    userId: string;
    currentPassword: string;
    newPassword: string;
    confirmNewPassword: string;
  }

  export interface ChangePasswordResponse {
    success: boolean;
    message: string;
  }

  // Additional interfaces for user management
  export interface UserSummary {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    isActive: boolean;
    roleName: string;
    tower?: string;
    apartment?: string;
  }

  export interface UserFilter {
    search?: string;
    roleId?: string;
    tower?: string;
    department?: string;
    isActive?: boolean;
    page?: number;
    pageSize?: number;
  }
}
