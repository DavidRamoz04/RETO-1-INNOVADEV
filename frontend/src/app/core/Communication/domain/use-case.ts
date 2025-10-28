import { inject } from "@angular/core";
import { CommunicationGateway } from "./gateway";
import { ICommunication } from "./interfaces";
import { Observable } from "rxjs";

export class CommunicationUseCase {
  public gateway: CommunicationGateway = inject(CommunicationGateway);

  send(request: ICommunication.SendRequest): Observable<ICommunication.SendResponse> {
    return this.gateway.send(request);
  }

  sendBulk(request: ICommunication.SendBulkRequest): Observable<ICommunication.SendBulkResponse> {
    return this.gateway.sendBulk(request);
  }

  getById(request: ICommunication.GetByIdRequest): Observable<ICommunication.GetByIdResponse> {
    return this.gateway.getById(request);
  }

  getSent(request: ICommunication.GetSentRequest): Observable<ICommunication.GetSentResponse> {
    return this.gateway.getSent(request);
  }

  getReceived(request: ICommunication.GetReceivedRequest): Observable<ICommunication.GetReceivedResponse> {
    return this.gateway.getReceived(request);
  }

  getUnread(request: ICommunication.GetUnreadRequest): Observable<ICommunication.GetUnreadResponse> {
    return this.gateway.getUnread(request);
  }

  markAsRead(request: ICommunication.MarkAsReadRequest): Observable<ICommunication.MarkAsReadResponse> {
    return this.gateway.markAsRead(request);
  }

  markMultipleAsRead(request: ICommunication.MarkMultipleAsReadRequest): Observable<ICommunication.MarkMultipleAsReadResponse> {
    return this.gateway.markMultipleAsRead(request);
  }

  search(request: ICommunication.SearchRequest): Observable<ICommunication.SearchResponse> {
    return this.gateway.search(request);
  }

  getStats(request: ICommunication.GetStatsRequest): Observable<ICommunication.GetStatsResponse> {
    return this.gateway.getStats(request);
  }

  getUnreadCount(request: ICommunication.GetUnreadCountRequest): Observable<ICommunication.GetUnreadCountResponse> {
    return this.gateway.getUnreadCount(request);
  }

  delete(request: ICommunication.DeleteRequest): Observable<ICommunication.DeleteResponse> {
    return this.gateway.delete(request);
  }

  updateStatus(request: ICommunication.UpdateStatusRequest): Observable<ICommunication.UpdateStatusResponse> {
    return this.gateway.updateStatus(request);
  }

  getByCategory(request: ICommunication.GetByCategoryRequest): Observable<ICommunication.GetByCategoryResponse> {
    return this.gateway.getByCategory(request);
  }

  getByPriority(request: ICommunication.GetByPriorityRequest): Observable<ICommunication.GetByPriorityResponse> {
    return this.gateway.getByPriority(request);
  }
}
