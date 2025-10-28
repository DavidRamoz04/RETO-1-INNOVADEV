import { inject } from "@angular/core";
import { AnnouncementsGateway } from "./gateway";
import { IAnnouncements } from "./interfaces";
import { Observable } from "rxjs";

export class AnnouncementsUseCase {
  public gateway: AnnouncementsGateway = inject(AnnouncementsGateway);

  create(request: IAnnouncements.CreateRequest): Observable<IAnnouncements.CreateResponse> {
    return this.gateway.create(request);
  }

  update(request: IAnnouncements.UpdateRequest): Observable<IAnnouncements.UpdateResponse> {
    return this.gateway.update(request);
  }

  toggleStatus(request: IAnnouncements.ToggleStatusRequest): Observable<IAnnouncements.ToggleStatusResponse> {
    return this.gateway.toggleStatus(request);
  }

  getActiveForUser(request: IAnnouncements.GetActiveForUserRequest): Observable<IAnnouncements.GetActiveForUserResponse> {
    return this.gateway.getActiveForUser(request);
  }

  getById(request: IAnnouncements.GetByIdRequest): Observable<IAnnouncements.GetByIdResponse> {
    return this.gateway.getById(request);
  }

  getPaginated(request: IAnnouncements.GetPaginatedRequest): Observable<IAnnouncements.GetPaginatedResponse> {
    return this.gateway.getPaginated(request);
  }

  delete(request: IAnnouncements.DeleteRequest): Observable<IAnnouncements.DeleteResponse> {
    return this.gateway.delete(request);
  }
}
