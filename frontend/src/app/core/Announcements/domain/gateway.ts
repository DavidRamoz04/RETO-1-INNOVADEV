import { Observable } from 'rxjs';
import { IAnnouncements } from './interfaces';

export abstract class AnnouncementsGateway {
  // POST /api/Announcements/Create
  abstract create(request: IAnnouncements.CreateRequest): Observable<IAnnouncements.CreateResponse>;
  
  // PUT /api/Announcements/Update
  abstract update(request: IAnnouncements.UpdateRequest): Observable<IAnnouncements.UpdateResponse>;
  
  // PATCH /api/Announcements/ToggleStatus/{announcementId}
  abstract toggleStatus(request: IAnnouncements.ToggleStatusRequest): Observable<IAnnouncements.ToggleStatusResponse>;
  
  // GET /api/Announcements/GetActiveForUser/{userId}
  abstract getActiveForUser(request: IAnnouncements.GetActiveForUserRequest): Observable<IAnnouncements.GetActiveForUserResponse>;
  
  // GET /api/Announcements/GetById/{announcementId}
  abstract getById(request: IAnnouncements.GetByIdRequest): Observable<IAnnouncements.GetByIdResponse>;
  
  // GET /api/Announcements/GetPaginated
  abstract getPaginated(request: IAnnouncements.GetPaginatedRequest): Observable<IAnnouncements.GetPaginatedResponse>;
  
  // DELETE /api/Announcements/Delete/{announcementId}
  abstract delete(request: IAnnouncements.DeleteRequest): Observable<IAnnouncements.DeleteResponse>;
}
