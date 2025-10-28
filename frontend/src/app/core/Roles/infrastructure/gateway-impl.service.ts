import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpClient, HttpParams } from "@angular/common/http";

import { RolesUrlService } from "./url.service";
import { RolesGateway } from "../domain/gateway";
import { IRoles } from "../domain/interfaces";

@Injectable({
  providedIn: 'root'
})
export class ImplRolesGateway implements RolesGateway {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly url = inject(RolesUrlService);

  create(request: IRoles.CreateRequest): Observable<IRoles.CreateResponse> {
    return this.http.post<IRoles.CreateResponse>(this.url.getCreateUrl(), request);
  }

  update(request: IRoles.UpdateRequest): Observable<IRoles.UpdateResponse> {
    return this.http.put<IRoles.UpdateResponse>(this.url.getUpdateUrl(), request);
  }

  getById(request: IRoles.GetByIdRequest): Observable<IRoles.GetByIdResponse> {
    return this.http.get<IRoles.GetByIdResponse>(
      this.url.getByIdUrl(request.roleId)
    );
  }

  getByName(request: IRoles.GetByNameRequest): Observable<IRoles.GetByNameResponse> {
    return this.http.get<IRoles.GetByNameResponse>(
      this.url.getByNameUrl(request.name)
    );
  }

  getAll(request: IRoles.GetAllRequest): Observable<IRoles.GetAllResponse> {
    let params = new HttpParams();
    
    if (request.includeInactive !== undefined) {
      params = params.set('includeInactive', request.includeInactive.toString());
    }
    if (request.includeSystemRoles !== undefined) {
      params = params.set('includeSystemRoles', request.includeSystemRoles.toString());
    }

    return this.http.get<IRoles.GetAllResponse>(
      this.url.getAllUrl(),
      { params }
    );
  }

  delete(request: IRoles.DeleteRequest): Observable<IRoles.DeleteResponse> {
    return this.http.delete<IRoles.DeleteResponse>(
      this.url.getDeleteUrl(request.roleId)
    );
  }

  exists(request: IRoles.ExistsRequest): Observable<IRoles.ExistsResponse> {
    return this.http.get<IRoles.ExistsResponse>(
      this.url.getExistsUrl(request.name)
    );
  }
}
