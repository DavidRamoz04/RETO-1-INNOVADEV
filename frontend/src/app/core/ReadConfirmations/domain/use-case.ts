import { inject } from "@angular/core";
import { ReadConfirmationsGateway } from "./gateway";
import { IReadConfirmations } from "./interfaces";
import { Observable } from "rxjs";

export class ReadConfirmationsUseCase {
  public gateway: ReadConfirmationsGateway = inject(ReadConfirmationsGateway);

  markAsRead(request: IReadConfirmations.MarkAsReadRequest): Observable<IReadConfirmations.MarkAsReadResponse> {
    return this.gateway.markAsRead(request);
  }

  hasRead(request: IReadConfirmations.HasReadRequest): Observable<IReadConfirmations.HasReadResponse> {
    return this.gateway.hasRead(request);
  }

  getByAnnouncement(request: IReadConfirmations.GetByAnnouncementRequest): Observable<IReadConfirmations.GetByAnnouncementResponse> {
    return this.gateway.getByAnnouncement(request);
  }

  getUsersWhoRead(request: IReadConfirmations.GetUsersWhoReadRequest): Observable<IReadConfirmations.GetUsersWhoReadResponse> {
    return this.gateway.getUsersWhoRead(request);
  }

  getUsersWhoDidNotRead(request: IReadConfirmations.GetUsersWhoDidNotReadRequest): Observable<IReadConfirmations.GetUsersWhoDidNotReadResponse> {
    return this.gateway.getUsersWhoDidNotRead(request);
  }

  getReadStats(request: IReadConfirmations.GetReadStatsRequest): Observable<IReadConfirmations.GetReadStatsResponse> {
    return this.gateway.getReadStats(request);
  }

  getByUser(request: IReadConfirmations.GetByUserRequest): Observable<IReadConfirmations.GetByUserResponse> {
    return this.gateway.getByUser(request);
  }

  getReadAnnouncements(request: IReadConfirmations.GetReadAnnouncementsRequest): Observable<IReadConfirmations.GetReadAnnouncementsResponse> {
    return this.gateway.getReadAnnouncements(request);
  }

  getUnreadAnnouncements(request: IReadConfirmations.GetUnreadAnnouncementsRequest): Observable<IReadConfirmations.GetUnreadAnnouncementsResponse> {
    return this.gateway.getUnreadAnnouncements(request);
  }
}
