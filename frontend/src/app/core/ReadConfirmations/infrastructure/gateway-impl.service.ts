import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";

import { ReadConfirmationsUrlService } from "./url.service";
import { ReadConfirmationsGateway } from "../domain/gateway";
import { IReadConfirmations } from "../domain/interfaces";

@Injectable({
  providedIn: 'root'
})
export class ImplReadConfirmationsGateway implements ReadConfirmationsGateway {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly url = inject(ReadConfirmationsUrlService);

  markAsRead(request: IReadConfirmations.MarkAsReadRequest): Observable<IReadConfirmations.MarkAsReadResponse> {
    return this.http.post<IReadConfirmations.MarkAsReadResponse>(
      this.url.getMarkAsReadUrl(request.announcementId, request.userId),
      {}
    );
  }

  hasRead(request: IReadConfirmations.HasReadRequest): Observable<IReadConfirmations.HasReadResponse> {
    return this.http.get<IReadConfirmations.HasReadResponse>(
      this.url.getHasReadUrl(request.announcementId, request.userId)
    );
  }

  getByAnnouncement(request: IReadConfirmations.GetByAnnouncementRequest): Observable<IReadConfirmations.GetByAnnouncementResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IReadConfirmations.GetByAnnouncementResponse>(
      this.url.getByAnnouncementUrl(request.announcementId),
      { params }
    );
  }

  getUsersWhoRead(request: IReadConfirmations.GetUsersWhoReadRequest): Observable<IReadConfirmations.GetUsersWhoReadResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IReadConfirmations.GetUsersWhoReadResponse>(
      this.url.getUsersWhoReadUrl(request.announcementId),
      { params }
    );
  }

  getUsersWhoDidNotRead(request: IReadConfirmations.GetUsersWhoDidNotReadRequest): Observable<IReadConfirmations.GetUsersWhoDidNotReadResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IReadConfirmations.GetUsersWhoDidNotReadResponse>(
      this.url.getUsersWhoDidNotReadUrl(request.announcementId),
      { params }
    );
  }

  getReadStats(request: IReadConfirmations.GetReadStatsRequest): Observable<IReadConfirmations.GetReadStatsResponse> {
    return this.http.get<IReadConfirmations.GetReadStatsResponse>(
      this.url.getReadStatsUrl(request.announcementId)
    );
  }

  getByUser(request: IReadConfirmations.GetByUserRequest): Observable<IReadConfirmations.GetByUserResponse> {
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

    return this.http.get<IReadConfirmations.GetByUserResponse>(
      this.url.getByUserUrl(request.userId),
      { params }
    );
  }

  getReadAnnouncements(request: IReadConfirmations.GetReadAnnouncementsRequest): Observable<IReadConfirmations.GetReadAnnouncementsResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IReadConfirmations.GetReadAnnouncementsResponse>(
      this.url.getReadAnnouncementsUrl(request.userId),
      { params }
    );
  }

  getUnreadAnnouncements(request: IReadConfirmations.GetUnreadAnnouncementsRequest): Observable<IReadConfirmations.GetUnreadAnnouncementsResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }

    return this.http.get<IReadConfirmations.GetUnreadAnnouncementsResponse>(
      this.url.getUnreadAnnouncementsUrl(request.userId),
      { params }
    );
  }
}
