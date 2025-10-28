export namespace IRoles {
  export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: string[];
    isActive: boolean;
    isSystemRole: boolean;
    createdAt: Date;
    updatedAt: Date;
    createdBy: string;
    updatedBy: string;
  }

  export interface Permission {
    id: string;
    name: string;
    description: string;
    module: string;
    action: string;
  }

  // POST /api/Roles/Create
  export interface CreateRequest {
    name: string;
    description: string;
    permissions: string[];
    isActive?: boolean;
  }

  export interface CreateResponse {
    role: Role;
    success: boolean;
    message: string;
  }

  // PUT /api/Roles/Update
  export interface UpdateRequest {
    id: string;
    name?: string;
    description?: string;
    permissions?: string[];
    isActive?: boolean;
  }

  export interface UpdateResponse {
    role: Role;
    success: boolean;
    message: string;
  }

  // GET /api/Roles/GetById/{roleId}
  export interface GetByIdRequest {
    roleId: string;
  }

  export interface GetByIdResponse {
    role: Role;
  }

  // GET /api/Roles/GetByName/{name}
  export interface GetByNameRequest {
    name: string;
  }

  export interface GetByNameResponse {
    role: Role;
  }

  // GET /api/Roles/GetAll
  export interface GetAllRequest {
    includeInactive?: boolean;
    includeSystemRoles?: boolean;
  }

  export interface GetAllResponse {
    roles: Role[];
    count: number;
  }

  // DELETE /api/Roles/Delete/{roleId}
  export interface DeleteRequest {
    roleId: string;
  }

  export interface DeleteResponse {
    success: boolean;
    message: string;
  }

  // GET /api/Roles/Exists/{name}
  export interface ExistsRequest {
    name: string;
  }

  export interface ExistsResponse {
    exists: boolean;
    role?: Role;
  }

  // Additional interfaces for role management
  export interface RoleWithUsers {
    role: Role;
    userCount: number;
    users: RoleUser[];
  }

  export interface RoleUser {
    id: string;
    name: string;
    email: string;
    assignedAt: Date;
    assignedBy: string;
  }

  export interface RolePermission {
    roleId: string;
    permissionId: string;
    permission: Permission;
    grantedAt: Date;
    grantedBy: string;
  }
}
