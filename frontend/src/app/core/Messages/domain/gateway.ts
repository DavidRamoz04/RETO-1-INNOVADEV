import { Observable } from 'rxjs';
import { IMessages } from './interfaces';

export abstract class MessagesGateway {
  // POST /api/Messages/Send
  abstract send(request: IMessages.SendRequest): Observable<IMessages.SendResponse>;
  
  // GET /api/Messages/GetById/{messageId}
  abstract getById(request: IMessages.GetByIdRequest): Observable<IMessages.GetByIdResponse>;
  
  // GET /api/Messages/GetConversation/{user1Id}/{user2Id}
  abstract getConversation(request: IMessages.GetConversationRequest): Observable<IMessages.GetConversationResponse>;
  
  // GET /api/Messages/GetSent/{userId}
  abstract getSent(request: IMessages.GetSentRequest): Observable<IMessages.GetSentResponse>;
  
  // GET /api/Messages/GetReceived/{userId}
  abstract getReceived(request: IMessages.GetReceivedRequest): Observable<IMessages.GetReceivedResponse>;
  
  // GET /api/Messages/GetUnread/{userId}
  abstract getUnread(request: IMessages.GetUnreadRequest): Observable<IMessages.GetUnreadResponse>;
  
  // PATCH /api/Messages/MarkAsRead/{messageId}
  abstract markAsRead(request: IMessages.MarkAsReadRequest): Observable<IMessages.MarkAsReadResponse>;
  
  // PATCH /api/Messages/MarkMultipleAsRead
  abstract markMultipleAsRead(request: IMessages.MarkMultipleAsReadRequest): Observable<IMessages.MarkMultipleAsReadResponse>;
  
  // GET /api/Messages/Search/{userId}
  abstract search(request: IMessages.SearchRequest): Observable<IMessages.SearchResponse>;
  
  // GET /api/Messages/GetLatestConversations/{userId}
  abstract getLatestConversations(request: IMessages.GetLatestConversationsRequest): Observable<IMessages.GetLatestConversationsResponse>;
  
  // GET /api/Messages/GetUnreadCount/{userId}
  abstract getUnreadCount(request: IMessages.GetUnreadCountRequest): Observable<IMessages.GetUnreadCountResponse>;
}
