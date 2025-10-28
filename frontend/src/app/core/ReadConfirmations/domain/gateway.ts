import { Observable } from 'rxjs';
import { IReadConfirmations } from './interfaces';

export abstract class ReadConfirmationsGateway {
  // POST /api/ReadConfirmations/MarkAsRead/{announcementId}/{userId}
  abstract markAsRead(request: IReadConfirmations.MarkAsReadRequest): Observable<IReadConfirmations.MarkAsReadResponse>;
  
  // GET /api/ReadConfirmations/HasRead/{announcementId}/{userId}
  abstract hasRead(request: IReadConfirmations.HasReadRequest): Observable<IReadConfirmations.HasReadResponse>;
  
  // GET /api/ReadConfirmations/GetByAnnouncement/{announcementId}
  abstract getByAnnouncement(request: IReadConfirmations.GetByAnnouncementRequest): Observable<IReadConfirmations.GetByAnnouncementResponse>;
  
  // GET /api/ReadConfirmations/GetUsersWhoRead/{announcementId}
  abstract getUsersWhoRead(request: IReadConfirmations.GetUsersWhoReadRequest): Observable<IReadConfirmations.GetUsersWhoReadResponse>;
  
  // GET /api/ReadConfirmations/GetUsersWhoDidNotRead/{announcementId}
  abstract getUsersWhoDidNotRead(request: IReadConfirmations.GetUsersWhoDidNotReadRequest): Observable<IReadConfirmations.GetUsersWhoDidNotReadResponse>;
  
  // GET /api/ReadConfirmations/GetReadStats/{announcementId}
  abstract getReadStats(request: IReadConfirmations.GetReadStatsRequest): Observable<IReadConfirmations.GetReadStatsResponse>;
  
  // GET /api/ReadConfirmations/GetByUser/{userId}
  abstract getByUser(request: IReadConfirmations.GetByUserRequest): Observable<IReadConfirmations.GetByUserResponse>;
  
  // GET /api/ReadConfirmations/GetReadAnnouncements/{userId}
  abstract getReadAnnouncements(request: IReadConfirmations.GetReadAnnouncementsRequest): Observable<IReadConfirmations.GetReadAnnouncementsResponse>;
  
  // GET /api/ReadConfirmations/GetUnreadAnnouncements/{userId}
  abstract getUnreadAnnouncements(request: IReadConfirmations.GetUnreadAnnouncementsRequest): Observable<IReadConfirmations.GetUnreadAnnouncementsResponse>;
}
