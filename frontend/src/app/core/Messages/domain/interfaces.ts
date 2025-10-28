export namespace IMessages {
  export interface Message {
    id: string;
    senderId: string;
    receiverId: string;
    content: string;
    sentAt: Date;
    isRead: boolean;
    messageType: 'text' | 'image' | 'file';
    attachmentUrl?: string;
    conversationId: string;
  }

  export interface Conversation {
    id: string;
    user1Id: string;
    user2Id: string;
    lastMessage?: Message;
    lastMessageAt: Date;
    unreadCount: number;
    isActive: boolean;
  }

  export interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    isOnline: boolean;
    lastSeen?: Date;
  }

  // POST /api/Messages/Send
  export interface SendRequest {
    receiverId: string;
    content: string;
    messageType: 'text' | 'image' | 'file';
    attachmentUrl?: string;
  }

  export interface SendResponse {
    message: Message;
    success: boolean;
  }

  // GET /api/Messages/GetById/{messageId}
  export interface GetByIdRequest {
    messageId: string;
  }

  export interface GetByIdResponse {
    message: Message;
  }

  // GET /api/Messages/GetConversation/{user1Id}/{user2Id}
  export interface GetConversationRequest {
    user1Id: string;
    user2Id: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetConversationResponse {
    messages: Message[];
    totalCount: number;
    currentPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Messages/GetSent/{userId}
  export interface GetSentRequest {
    userId: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetSentResponse {
    messages: Message[];
    totalCount: number;
    currentPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Messages/GetReceived/{userId}
  export interface GetReceivedRequest {
    userId: string;
    page?: number;
    pageSize?: number;
  }

  export interface GetReceivedResponse {
    messages: Message[];
    totalCount: number;
    currentPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Messages/GetUnread/{userId}
  export interface GetUnreadRequest {
    userId: string;
  }

  export interface GetUnreadResponse {
    messages: Message[];
    count: number;
  }

  // PATCH /api/Messages/MarkAsRead/{messageId}
  export interface MarkAsReadRequest {
    messageId: string;
  }

  export interface MarkAsReadResponse {
    message: Message;
    success: boolean;
  }

  // PATCH /api/Messages/MarkMultipleAsRead
  export interface MarkMultipleAsReadRequest {
    messageIds: string[];
  }

  export interface MarkMultipleAsReadResponse {
    updatedCount: number;
    success: boolean;
  }

  // GET /api/Messages/Search/{userId}
  export interface SearchRequest {
    userId: string;
    query: string;
    page?: number;
    pageSize?: number;
  }

  export interface SearchResponse {
    messages: Message[];
    totalCount: number;
    currentPage: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  }

  // GET /api/Messages/GetLatestConversations/{userId}
  export interface GetLatestConversationsRequest {
    userId: string;
    limit?: number;
  }

  export interface GetLatestConversationsResponse {
    conversations: Conversation[];
    count: number;
  }

  // GET /api/Messages/GetUnreadCount/{userId}
  export interface GetUnreadCountRequest {
    userId: string;
  }

  export interface GetUnreadCountResponse {
    count: number;
    hasUnread: boolean;
  }
}
