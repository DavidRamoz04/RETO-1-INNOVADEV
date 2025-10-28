import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";

import { CommunicationUrlService } from "./url.service";
import { CommunicationGateway } from "../domain/gateway";
import { ICommunication } from "../domain/interfaces";

@Injectable({
  providedIn: 'root'
})
export class ImplCommunicationGateway implements CommunicationGateway {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly url = inject(CommunicationUrlService);

  send(request: ICommunication.SendRequest): Observable<ICommunication.SendResponse> {
    return this.http.post<ICommunication.SendResponse>(this.url.getSendUrl(), request);
  }

  sendBulk(request: ICommunication.SendBulkRequest): Observable<ICommunication.SendBulkResponse> {
    return this.http.post<ICommunication.SendBulkResponse>(this.url.getSendBulkUrl(), request);
  }

  getById(request: ICommunication.GetByIdRequest): Observable<ICommunication.GetByIdResponse> {
    return this.http.get<ICommunication.GetByIdResponse>(
      this.url.getByIdUrl(request.communicationId)
    );
  }

  getSent(request: ICommunication.GetSentRequest): Observable<ICommunication.GetSentResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.priority !== undefined) {
      params = params.set('priority', request.priority);
    }
    if (request.category !== undefined) {
      params = params.set('category', request.category);
    }
    if (request.status !== undefined) {
      params = params.set('status', request.status);
    }
    if (request.dateFrom !== undefined) {
      params = params.set('dateFrom', request.dateFrom.toISOString());
    }
    if (request.dateTo !== undefined) {
      params = params.set('dateTo', request.dateTo.toISOString());
    }

    return this.http.get<ICommunication.GetSentResponse>(
      this.url.getSentUrl(request.userId),
      { params }
    );
  }

  getReceived(request: ICommunication.GetReceivedRequest): Observable<ICommunication.GetReceivedResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.priority !== undefined) {
      params = params.set('priority', request.priority);
    }
    if (request.category !== undefined) {
      params = params.set('category', request.category);
    }
    if (request.isRead !== undefined) {
      params = params.set('isRead', request.isRead.toString());
    }
    if (request.dateFrom !== undefined) {
      params = params.set('dateFrom', request.dateFrom.toISOString());
    }
    if (request.dateTo !== undefined) {
      params = params.set('dateTo', request.dateTo.toISOString());
    }

    return this.http.get<ICommunication.GetReceivedResponse>(
      this.url.getReceivedUrl(request.userId),
      { params }
    );
  }

  getUnread(request: ICommunication.GetUnreadRequest): Observable<ICommunication.GetUnreadResponse> {
    let params = new HttpParams();
    
    if (request.priority !== undefined) {
      params = params.set('priority', request.priority);
    }
    if (request.category !== undefined) {
      params = params.set('category', request.category);
    }

    return this.http.get<ICommunication.GetUnreadResponse>(
      this.url.getUnreadUrl(request.userId),
      { params }
    );
  }

  markAsRead(request: ICommunication.MarkAsReadRequest): Observable<ICommunication.MarkAsReadResponse> {
    return this.http.patch<ICommunication.MarkAsReadResponse>(
      this.url.getMarkAsReadUrl(request.communicationId),
      { userId: request.userId }
    );
  }

  markMultipleAsRead(request: ICommunication.MarkMultipleAsReadRequest): Observable<ICommunication.MarkMultipleAsReadResponse> {
    return this.http.patch<ICommunication.MarkMultipleAsReadResponse>(
      this.url.getMarkMultipleAsReadUrl(),
      request
    );
  }

  search(request: ICommunication.SearchRequest): Observable<ICommunication.SearchResponse> {
    let params = new HttpParams();
    
    params = params.set('query', request.query);
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.priority !== undefined) {
      params = params.set('priority', request.priority);
    }
    if (request.category !== undefined) {
      params = params.set('category', request.category);
    }
    if (request.isRead !== undefined) {
      params = params.set('isRead', request.isRead.toString());
    }
    if (request.dateFrom !== undefined) {
      params = params.set('dateFrom', request.dateFrom.toISOString());
    }
    if (request.dateTo !== undefined) {
      params = params.set('dateTo', request.dateTo.toISOString());
    }

    return this.http.get<ICommunication.SearchResponse>(
      this.url.getSearchUrl(request.userId),
      { params }
    );
  }

  getStats(request: ICommunication.GetStatsRequest): Observable<ICommunication.GetStatsResponse> {
    let params = new HttpParams();
    
    if (request.dateFrom !== undefined) {
      params = params.set('dateFrom', request.dateFrom.toISOString());
    }
    if (request.dateTo !== undefined) {
      params = params.set('dateTo', request.dateTo.toISOString());
    }

    return this.http.get<ICommunication.GetStatsResponse>(
      this.url.getStatsUrl(request.userId),
      { params }
    );
  }

  getUnreadCount(request: ICommunication.GetUnreadCountRequest): Observable<ICommunication.GetUnreadCountResponse> {
    return this.http.get<ICommunication.GetUnreadCountResponse>(
      this.url.getUnreadCountUrl(request.userId)
    );
  }

  delete(request: ICommunication.DeleteRequest): Observable<ICommunication.DeleteResponse> {
    return this.http.delete<ICommunication.DeleteResponse>(
      this.url.getDeleteUrl(request.communicationId),
      { body: { userId: request.userId } }
    );
  }

  updateStatus(request: ICommunication.UpdateStatusRequest): Observable<ICommunication.UpdateStatusResponse> {
    return this.http.patch<ICommunication.UpdateStatusResponse>(
      this.url.getUpdateStatusUrl(request.communicationId),
      { status: request.status }
    );
  }

  getByCategory(request: ICommunication.GetByCategoryRequest): Observable<ICommunication.GetByCategoryResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.isRead !== undefined) {
      params = params.set('isRead', request.isRead.toString());
    }

    return this.http.get<ICommunication.GetByCategoryResponse>(
      this.url.getByCategoryUrl(request.userId, request.category),
      { params }
    );
  }

  getByPriority(request: ICommunication.GetByPriorityRequest): Observable<ICommunication.GetByPriorityResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.isRead !== undefined) {
      params = params.set('isRead', request.isRead.toString());
    }

    return this.http.get<ICommunication.GetByPriorityResponse>(
      this.url.getByPriorityUrl(request.userId, request.priority),
      { params }
    );
  }
}
