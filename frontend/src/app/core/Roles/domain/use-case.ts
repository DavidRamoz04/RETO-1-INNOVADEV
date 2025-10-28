import { inject } from "@angular/core";
import { RolesGateway } from "./gateway";
import { IRoles } from "./interfaces";
import { Observable } from "rxjs";

export class RolesUseCase {
  public gateway: RolesGateway = inject(RolesGateway);

  create(request: IRoles.CreateRequest): Observable<IRoles.CreateResponse> {
    return this.gateway.create(request);
  }

  update(request: IRoles.UpdateRequest): Observable<IRoles.UpdateResponse> {
    return this.gateway.update(request);
  }

  getById(request: IRoles.GetByIdRequest): Observable<IRoles.GetByIdResponse> {
    return this.gateway.getById(request);
  }

  getByName(request: IRoles.GetByNameRequest): Observable<IRoles.GetByNameResponse> {
    return this.gateway.getByName(request);
  }

  getAll(request: IRoles.GetAllRequest): Observable<IRoles.GetAllResponse> {
    return this.gateway.getAll(request);
  }

  delete(request: IRoles.DeleteRequest): Observable<IRoles.DeleteResponse> {
    return this.gateway.delete(request);
  }

  exists(request: IRoles.ExistsRequest): Observable<IRoles.ExistsResponse> {
    return this.gateway.exists(request);
  }
}
