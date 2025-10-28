import { inject } from "@angular/core";
import { MessagesGateway } from "./gateway";
import { IMessages } from "./interfaces";
import { Observable } from "rxjs";

export class MessagesUseCase {
  public gateway: MessagesGateway = inject(MessagesGateway);

  send(request: IMessages.SendRequest): Observable<IMessages.SendResponse> {
    return this.gateway.send(request);
  }

  getById(request: IMessages.GetByIdRequest): Observable<IMessages.GetByIdResponse> {
    return this.gateway.getById(request);
  }

  getConversation(request: IMessages.GetConversationRequest): Observable<IMessages.GetConversationResponse> {
    return this.gateway.getConversation(request);
  }

  getSent(request: IMessages.GetSentRequest): Observable<IMessages.GetSentResponse> {
    return this.gateway.getSent(request);
  }

  getReceived(request: IMessages.GetReceivedRequest): Observable<IMessages.GetReceivedResponse> {
    return this.gateway.getReceived(request);
  }

  getUnread(request: IMessages.GetUnreadRequest): Observable<IMessages.GetUnreadResponse> {
    return this.gateway.getUnread(request);
  }

  markAsRead(request: IMessages.MarkAsReadRequest): Observable<IMessages.MarkAsReadResponse> {
    return this.gateway.markAsRead(request);
  }

  markMultipleAsRead(request: IMessages.MarkMultipleAsReadRequest): Observable<IMessages.MarkMultipleAsReadResponse> {
    return this.gateway.markMultipleAsRead(request);
  }

  search(request: IMessages.SearchRequest): Observable<IMessages.SearchResponse> {
    return this.gateway.search(request);
  }

  getLatestConversations(request: IMessages.GetLatestConversationsRequest): Observable<IMessages.GetLatestConversationsResponse> {
    return this.gateway.getLatestConversations(request);
  }

  getUnreadCount(request: IMessages.GetUnreadCountRequest): Observable<IMessages.GetUnreadCountResponse> {
    return this.gateway.getUnreadCount(request);
  }
}
