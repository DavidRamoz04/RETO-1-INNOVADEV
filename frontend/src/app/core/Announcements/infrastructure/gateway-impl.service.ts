import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";

import { AnnouncementsUrlService } from "./url.service";
import { AnnouncementsGateway } from "../domain/gateway";
import { IAnnouncements } from "../domain/interfaces";

@Injectable({
  providedIn: 'root'
})
export class ImplAnnouncementsGateway implements AnnouncementsGateway {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly url = inject(AnnouncementsUrlService);

  create(request: IAnnouncements.CreateRequest): Observable<IAnnouncements.CreateResponse> {
    return this.http.post<IAnnouncements.CreateResponse>(this.url.getCreateUrl(), request);
  }

  update(request: IAnnouncements.UpdateRequest): Observable<IAnnouncements.UpdateResponse> {
    return this.http.put<IAnnouncements.UpdateResponse>(this.url.getUpdateUrl(), request);
  }

  toggleStatus(request: IAnnouncements.ToggleStatusRequest): Observable<IAnnouncements.ToggleStatusResponse> {
    return this.http.patch<IAnnouncements.ToggleStatusResponse>(
      this.url.getToggleStatusUrl(request.announcementId), 
      {}
    );
  }

  getActiveForUser(request: IAnnouncements.GetActiveForUserRequest): Observable<IAnnouncements.GetActiveForUserResponse> {
    return this.http.get<IAnnouncements.GetActiveForUserResponse>(
      this.url.getActiveForUserUrl(request.userId)
    );
  }

  getById(request: IAnnouncements.GetByIdRequest): Observable<IAnnouncements.GetByIdResponse> {
    return this.http.get<IAnnouncements.GetByIdResponse>(
      this.url.getByIdUrl(request.announcementId)
    );
  }

  getPaginated(request: IAnnouncements.GetPaginatedRequest): Observable<IAnnouncements.GetPaginatedResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.search) {
      params = params.set('search', request.search);
    }
    if (request.priority) {
      params = params.set('priority', request.priority);
    }
    if (request.isActive !== undefined) {
      params = params.set('isActive', request.isActive.toString());
    }

    return this.http.get<IAnnouncements.GetPaginatedResponse>(
      this.url.getPaginatedUrl(),
      { params }
    );
  }

  delete(request: IAnnouncements.DeleteRequest): Observable<IAnnouncements.DeleteResponse> {
    return this.http.delete<IAnnouncements.DeleteResponse>(
      this.url.getDeleteUrl(request.announcementId)
    );
  }
}
