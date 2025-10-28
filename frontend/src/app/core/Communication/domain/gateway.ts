import { Observable } from 'rxjs';
import { ICommunication } from './interfaces';

export abstract class CommunicationGateway {
  // POST /api/Communication/Send
  abstract send(request: ICommunication.SendRequest): Observable<ICommunication.SendResponse>;
  
  // POST /api/Communication/SendBulk
  abstract sendBulk(request: ICommunication.SendBulkRequest): Observable<ICommunication.SendBulkResponse>;
  
  // GET /api/Communication/GetById/{communicationId}
  abstract getById(request: ICommunication.GetByIdRequest): Observable<ICommunication.GetByIdResponse>;
  
  // GET /api/Communication/GetSent/{userId}
  abstract getSent(request: ICommunication.GetSentRequest): Observable<ICommunication.GetSentResponse>;
  
  // GET /api/Communication/GetReceived/{userId}
  abstract getReceived(request: ICommunication.GetReceivedRequest): Observable<ICommunication.GetReceivedResponse>;
  
  // GET /api/Communication/GetUnread/{userId}
  abstract getUnread(request: ICommunication.GetUnreadRequest): Observable<ICommunication.GetUnreadResponse>;
  
  // PATCH /api/Communication/MarkAsRead/{communicationId}
  abstract markAsRead(request: ICommunication.MarkAsReadRequest): Observable<ICommunication.MarkAsReadResponse>;
  
  // PATCH /api/Communication/MarkMultipleAsRead
  abstract markMultipleAsRead(request: ICommunication.MarkMultipleAsReadRequest): Observable<ICommunication.MarkMultipleAsReadResponse>;
  
  // GET /api/Communication/Search/{userId}
  abstract search(request: ICommunication.SearchRequest): Observable<ICommunication.SearchResponse>;
  
  // GET /api/Communication/GetStats/{userId}
  abstract getStats(request: ICommunication.GetStatsRequest): Observable<ICommunication.GetStatsResponse>;
  
  // GET /api/Communication/GetUnreadCount/{userId}
  abstract getUnreadCount(request: ICommunication.GetUnreadCountRequest): Observable<ICommunication.GetUnreadCountResponse>;
  
  // DELETE /api/Communication/Delete/{communicationId}
  abstract delete(request: ICommunication.DeleteRequest): Observable<ICommunication.DeleteResponse>;
  
  // PATCH /api/Communication/UpdateStatus/{communicationId}
  abstract updateStatus(request: ICommunication.UpdateStatusRequest): Observable<ICommunication.UpdateStatusResponse>;
  
  // GET /api/Communication/GetByCategory/{userId}/{category}
  abstract getByCategory(request: ICommunication.GetByCategoryRequest): Observable<ICommunication.GetByCategoryResponse>;
  
  // GET /api/Communication/GetByPriority/{userId}/{priority}
  abstract getByPriority(request: ICommunication.GetByPriorityRequest): Observable<ICommunication.GetByPriorityResponse>;
}
