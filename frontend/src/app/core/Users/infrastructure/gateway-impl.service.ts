import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";

import { UsersUrlService } from "./url.service";
import { UsersGateway } from "../domain/gateway";
import { IUsers } from "../domain/interfaces";

@Injectable({
  providedIn: 'root'
})
export class ImplUsersGateway implements UsersGateway {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly url = inject(UsersUrlService);

  create(request: IUsers.CreateRequest): Observable<IUsers.CreateResponse> {
    return this.http.post<IUsers.CreateResponse>(this.url.getCreateUrl(), request);
  }

  update(request: IUsers.UpdateRequest): Observable<IUsers.UpdateResponse> {
    return this.http.put<IUsers.UpdateResponse>(this.url.getUpdateUrl(), request);
  }

  getById(request: IUsers.GetByIdRequest): Observable<IUsers.GetByIdResponse> {
    return this.http.get<IUsers.GetByIdResponse>(
      this.url.getByIdUrl(request.userId)
    );
  }

  getByEmail(request: IUsers.GetByEmailRequest): Observable<IUsers.GetByEmailResponse> {
    return this.http.get<IUsers.GetByEmailResponse>(
      this.url.getByEmailUrl(request.email)
    );
  }

  getActive(request: IUsers.GetActiveRequest): Observable<IUsers.GetActiveResponse> {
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
    if (request.roleId) {
      params = params.set('roleId', request.roleId);
    }
    if (request.tower) {
      params = params.set('tower', request.tower);
    }
    if (request.department) {
      params = params.set('department', request.department);
    }

    return this.http.get<IUsers.GetActiveResponse>(
      this.url.getActiveUrl(),
      { params }
    );
  }

  getByRole(request: IUsers.GetByRoleRequest): Observable<IUsers.GetByRoleResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.includeInactive !== undefined) {
      params = params.set('includeInactive', request.includeInactive.toString());
    }

    return this.http.get<IUsers.GetByRoleResponse>(
      this.url.getByRoleUrl(request.roleId),
      { params }
    );
  }

  getByTower(request: IUsers.GetByTowerRequest): Observable<IUsers.GetByTowerResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.includeInactive !== undefined) {
      params = params.set('includeInactive', request.includeInactive.toString());
    }

    return this.http.get<IUsers.GetByTowerResponse>(
      this.url.getByTowerUrl(request.tower),
      { params }
    );
  }

  getByApartment(request: IUsers.GetByApartmentRequest): Observable<IUsers.GetByApartmentResponse> {
    let params = new HttpParams();
    
    if (request.page !== undefined) {
      params = params.set('page', request.page.toString());
    }
    if (request.pageSize !== undefined) {
      params = params.set('pageSize', request.pageSize.toString());
    }
    if (request.includeInactive !== undefined) {
      params = params.set('includeInactive', request.includeInactive.toString());
    }

    return this.http.get<IUsers.GetByApartmentResponse>(
      this.url.getByApartmentUrl(request.tower, request.apartment),
      { params }
    );
  }

  toggleStatus(request: IUsers.ToggleStatusRequest): Observable<IUsers.ToggleStatusResponse> {
    return this.http.patch<IUsers.ToggleStatusResponse>(
      this.url.getToggleStatusUrl(request.userId),
      {}
    );
  }

  changePassword(request: IUsers.ChangePasswordRequest): Observable<IUsers.ChangePasswordResponse> {
    return this.http.patch<IUsers.ChangePasswordResponse>(
      this.url.getChangePasswordUrl(),
      request
    );
  }
}
