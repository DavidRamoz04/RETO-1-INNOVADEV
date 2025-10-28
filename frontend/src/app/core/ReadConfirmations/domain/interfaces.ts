export namespace IReadConfirmations {
  export interface ReadConfirmation {
    id: string;
    announcementId: string;
    userId: string;
    userName: string;
    userEmail: string;
    readAt: Date;
    isRead: boolean;
    ipAddress?: string;
    userAgent?: string;
  }

  export interface Announcement {
    id: string;
    title: string;
    content: string;
    authorId: string;
    createdAt: Date;
    isActive: boolean;
    totalReaders: number;
    readPercentage: number;
  }

  export interface User {
    id: string;
    name: string;
    email: string;
    department?: string;
    position?: string;
    avatar?: string;
  }

  export interface ReadStats {
    totalUsers: number;
    readCount: number;
    unreadCount: number;
    readPercentage: number;
    lastReadAt?: Date;
  }

  // POST /api/ReadConfirmations/MarkAsRead/{announcementId}/{userId}
  export interface MarkAsReadRequest {
    announcementId: string;
    userId: string;
  }

  export interface MarkAsReadResponse {
    readConfirmation: ReadConfirmation;
    success: boolean;
    message: string;
  }

  // GET /api/ReadConfirmations/HasRead/{announcementId}/{userId}
  export interface HasReadRequest {
    announcementId: string;
    userId: string;
  }

  export interface HasReadResponse {
    hasRead: boolean;
    readAt?: Date;
    readConfirmation?: ReadConfirmation;
  }

  // GET /api/ReadConfirmations/GetByAnnouncement/{announcementId}
  export interface GetByAnnouncementRequest {
    announcementId: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetByAnnouncementResponse {
    readConfirmations: ReadConfirmation[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/ReadConfirmations/GetUsersWhoRead/{announcementId}
  export interface GetUsersWhoReadRequest {
    announcementId: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetUsersWhoReadResponse {
    users: User[];
    readConfirmations: ReadConfirmation[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/ReadConfirmations/GetUsersWhoDidNotRead/{announcementId}
  export interface GetUsersWhoDidNotReadRequest {
    announcementId: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetUsersWhoDidNotReadResponse {
    users: User[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/ReadConfirmations/GetReadStats/{announcementId}
  export interface GetReadStatsRequest {
    announcementId: string;
  }

  export interface GetReadStatsResponse {
    stats: ReadStats;
    announcement: Announcement;
  }

  // GET /api/ReadConfirmations/GetByUser/{userId}
  export interface GetByUserRequest {
    userId: string;
    page?: number;
    pageSize?: number;
    isRead?: boolean;
  }

  export interface GetByUserResponse {
    readConfirmations: ReadConfirmation[];
    announcements: Announcement[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/ReadConfirmations/GetReadAnnouncements/{userId}
  export interface GetReadAnnouncementsRequest {
    userId: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetReadAnnouncementsResponse {
    announcements: Announcement[];
    readConfirmations: ReadConfirmation[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/ReadConfirmations/GetUnreadAnnouncements/{userId}
  export interface GetUnreadAnnouncementsRequest {
    userId: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetUnreadAnnouncementsResponse {
    announcements: Announcement[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }
}
