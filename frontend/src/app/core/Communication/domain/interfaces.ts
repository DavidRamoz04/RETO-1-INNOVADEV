export namespace ICommunication {
  export interface Communication {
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

  export interface Attachment {
    id: string;
    fileName: string;
    fileSize: number;
    fileType: string;
    fileUrl: string;
    uploadedAt: Date;
  }

  export interface CommunicationMetadata {
    source: 'system' | 'user' | 'admin';
    tags?: string[];
    expiresAt?: Date;
    requiresConfirmation: boolean;
    confirmationDeadline?: Date;
  }

  export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    isOnline: boolean;
    lastSeen?: Date;
    role: string;
    department?: string;
  }

  export interface CommunicationStats {
    totalSent: number;
    totalReceived: number;
    unreadCount: number;
    readRate: number;
    averageResponseTime: number;
  }

  // POST /api/Communication/Send
  export interface SendRequest {
    receiverId: string;
    title: string;
    content: string;
    priority: 'low' | 'medium' | 'high';
    category: 'general' | 'urgent' | 'announcement' | 'notification';
    attachments?: File[];
    requiresConfirmation?: boolean;
    confirmationDeadline?: Date;
    expiresAt?: Date;
    tags?: string[];
  }

  export interface SendResponse {
    communication: Communication;
    success: boolean;
    message?: string;
  }

  // POST /api/Communication/SendBulk
  export interface SendBulkRequest {
    receiverIds: string[];
    title: string;
    content: string;
    priority: 'low' | 'medium' | 'high';
    category: 'general' | 'urgent' | 'announcement' | 'notification';
    attachments?: File[];
    requiresConfirmation?: boolean;
    confirmationDeadline?: Date;
    expiresAt?: Date;
    tags?: string[];
  }

  export interface SendBulkResponse {
    communications: Communication[];
    successCount: number;
    failureCount: number;
    success: boolean;
    message?: string;
  }

  // GET /api/Communication/GetById/{communicationId}
  export interface GetByIdRequest {
    communicationId: string;
  }

  export interface GetByIdResponse {
    communication: Communication;
  }

  // GET /api/Communication/GetSent/{userId}
  export interface GetSentRequest {
    userId: string;
    page?: number;
    pageSize?: number;
    priority?: 'low' | 'medium' | 'high';
    category?: 'general' | 'urgent' | 'announcement' | 'notification';
    status?: 'draft' | 'sent' | 'delivered' | 'read';
    dateFrom?: Date;
    dateTo?: Date;
  }

  export interface GetSentResponse {
    communications: Communication[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Communication/GetReceived/{userId}
  export interface GetReceivedRequest {
    userId: string;
    page?: number;
    pageSize?: number;
    priority?: 'low' | 'medium' | 'high';
    category?: 'general' | 'urgent' | 'announcement' | 'notification';
    isRead?: boolean;
    dateFrom?: Date;
    dateTo?: Date;
  }

  export interface GetReceivedResponse {
    communications: Communication[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Communication/GetUnread/{userId}
  export interface GetUnreadRequest {
    userId: string;
    priority?: 'low' | 'medium' | 'high';
    category?: 'general' | 'urgent' | 'announcement' | 'notification';
  }

  export interface GetUnreadResponse {
    communications: Communication[];
    count: number;
  }

  // PATCH /api/Communication/MarkAsRead/{communicationId}
  export interface MarkAsReadRequest {
    communicationId: string;
    userId: string;
  }

  export interface MarkAsReadResponse {
    communication: Communication;
    success: boolean;
  }

  // PATCH /api/Communication/MarkMultipleAsRead
  export interface MarkMultipleAsReadRequest {
    communicationIds: string[];
    userId: string;
  }

  export interface MarkMultipleAsReadResponse {
    updatedCount: number;
    success: boolean;
  }

  // GET /api/Communication/Search/{userId}
  export interface SearchRequest {
    userId: string;
    query: string;
    page?: number;
    pageSize?: number;
    priority?: 'low' | 'medium' | 'high';
    category?: 'general' | 'urgent' | 'announcement' | 'notification';
    isRead?: boolean;
    dateFrom?: Date;
    dateTo?: Date;
  }

  export interface SearchResponse {
    communications: Communication[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Communication/GetStats/{userId}
  export interface GetStatsRequest {
    userId: string;
    dateFrom?: Date;
    dateTo?: Date;
  }

  export interface GetStatsResponse {
    stats: CommunicationStats;
  }

  // GET /api/Communication/GetUnreadCount/{userId}
  export interface GetUnreadCountRequest {
    userId: string;
  }

  export interface GetUnreadCountResponse {
    count: number;
    hasUnread: boolean;
    urgentCount: number;
    hasUrgent: boolean;
  }

  // DELETE /api/Communication/Delete/{communicationId}
  export interface DeleteRequest {
    communicationId: string;
    userId: string;
  }

  export interface DeleteResponse {
    success: boolean;
    message?: string;
  }

  // PATCH /api/Communication/UpdateStatus/{communicationId}
  export interface UpdateStatusRequest {
    communicationId: string;
    status: 'draft' | 'sent' | 'delivered' | 'read';
  }

  export interface UpdateStatusResponse {
    communication: Communication;
    success: boolean;
  }

  // GET /api/Communication/GetByCategory/{userId}/{category}
  export interface GetByCategoryRequest {
    userId: string;
    category: 'general' | 'urgent' | 'announcement' | 'notification';
    page?: number;
    pageSize?: number;
    isRead?: boolean;
  }

  export interface GetByCategoryResponse {
    communications: Communication[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Communication/GetByPriority/{userId}/{priority}
  export interface GetByPriorityRequest {
    userId: string;
    priority: 'low' | 'medium' | 'high';
    page?: number;
    pageSize?: number;
    isRead?: boolean;
  }

  export interface GetByPriorityResponse {
    communications: Communication[];
    totalCount: number;
    currentPage: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }
}
