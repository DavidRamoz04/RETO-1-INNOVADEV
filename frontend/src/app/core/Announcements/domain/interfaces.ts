export namespace IAnnouncements {
  export interface Announcement {
    id: string;
    title: string;
    content: string;
    authorId: string;
    authorName: string;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    priority: 'low' | 'medium' | 'high';
    expiresAt?: Date;
    tags?: string[];
  }

  export interface CreateRequest {
    title: string;
    content: string;
    priority: 'low' | 'medium' | 'high';
    expiresAt?: Date;
    tags?: string[];
  }

  export interface CreateResponse {
    announcement: Announcement;
    message: string;
  }

  export interface UpdateRequest {
    id: string;
    title?: string;
    content?: string;
    priority?: 'low' | 'medium' | 'high';
    expiresAt?: Date;
    tags?: string[];
  }

  export interface UpdateResponse {
    announcement: Announcement;
    message: string;
  }

  export interface ToggleStatusRequest {
    announcementId: string;
  }

  export interface ToggleStatusResponse {
    announcement: Announcement;
    message: string;
  }

  export interface GetActiveForUserRequest {
    userId: string;
  }

  export interface GetActiveForUserResponse {
    announcements: Announcement[];
    count: number;
  }

  export interface GetByIdRequest {
    announcementId: string;
  }

  export interface GetByIdResponse {
    announcement: Announcement;
  }

  export interface GetPaginatedRequest {
    page?: number;
    pageSize?: number;
    search?: string;
    priority?: 'low' | 'medium' | 'high';
    isActive?: boolean;
  }

  export interface GetPaginatedResponse {
    announcements: Announcement[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  export interface DeleteRequest {
    announcementId: string;
  }

  export interface DeleteResponse {
    message: string;
    success: boolean;
  }
}
