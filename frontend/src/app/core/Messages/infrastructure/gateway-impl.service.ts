import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";

import { MessagesUrlService } from "./url.service";
import { MessagesGateway } from "../domain/gateway";
import { IMessages } from "../domain/interfaces";

@Injectable({
  providedIn: 'root'
})
export class ImplMessagesGateway implements MessagesGateway {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly url = inject(MessagesUrlService);

  send(request: IMessages.SendRequest): Observable<IMessages.SendResponse> {
    return this.http.post<IMessages.SendResponse>(this.url.getSendUrl(), request);
  }

  getById(request: IMessages.GetByIdRequest): Observable<IMessages.GetByIdResponse> {
    return this.http.get<IMessages.GetByIdResponse>(
      this.url.getByIdUrl(request.messageId)
    );
  }

  getConversation(request: IMessages.GetConversationRequest): Observable<IMessages.GetConversationResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IMessages.GetConversationResponse>(
      this.url.getConversationUrl(request.user1Id, request.user2Id),
      { params }
    );
  }

  getSent(request: IMessages.GetSentRequest): Observable<IMessages.GetSentResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IMessages.GetSentResponse>(
      this.url.getSentUrl(request.userId),
      { params }
    );
  }

  getReceived(request: IMessages.GetReceivedRequest): Observable<IMessages.GetReceivedResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IMessages.GetReceivedResponse>(
      this.url.getReceivedUrl(request.userId),
      { params }
    );
  }

  getUnread(request: IMessages.GetUnreadRequest): Observable<IMessages.GetUnreadResponse> {
    return this.http.get<IMessages.GetUnreadResponse>(
      this.url.getUnreadUrl(request.userId)
    );
  }

  markAsRead(request: IMessages.MarkAsReadRequest): Observable<IMessages.MarkAsReadResponse> {
    return this.http.patch<IMessages.MarkAsReadResponse>(
      this.url.getMarkAsReadUrl(request.messageId),
      {}
    );
  }

  markMultipleAsRead(request: IMessages.MarkMultipleAsReadRequest): Observable<IMessages.MarkMultipleAsReadResponse> {
    return this.http.patch<IMessages.MarkMultipleAsReadResponse>(
      this.url.getMarkMultipleAsReadUrl(),
      request
    );
  }

  search(request: IMessages.SearchRequest): Observable<IMessages.SearchResponse> {
    let params = new HttpParams();
    
    params = params.set('query', request.query);
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IMessages.SearchResponse>(
      this.url.getSearchUrl(request.userId),
      { params }
    );
  }

  getLatestConversations(request: IMessages.GetLatestConversationsRequest): Observable<IMessages.GetLatestConversationsResponse> {
    let params = new HttpParams();
    
    if (request.limit !== undefined) {
      params = params.set('limit', request.limit.toString());
    }

    return this.http.get<IMessages.GetLatestConversationsResponse>(
      this.url.getLatestConversationsUrl(request.userId),
      { params }
    );
  }

  getUnreadCount(request: IMessages.GetUnreadCountRequest): Observable<IMessages.GetUnreadCountResponse> {
    return this.http.get<IMessages.GetUnreadCountResponse>(
      this.url.getUnreadCountUrl(request.userId)
    );
  }
}
