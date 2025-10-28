import { Observable } from 'rxjs';
import { IRoles } from './interfaces';

export abstract class RolesGateway {
  // POST /api/Roles/Create
  abstract create(request: IRoles.CreateRequest): Observable<IRoles.CreateResponse>;
  
  // PUT /api/Roles/Update
  abstract update(request: IRoles.UpdateRequest): Observable<IRoles.UpdateResponse>;
  
  // GET /api/Roles/GetById/{roleId}
  abstract getById(request: IRoles.GetByIdRequest): Observable<IRoles.GetByIdResponse>;
  
  // GET /api/Roles/GetByName/{name}
  abstract getByName(request: IRoles.GetByNameRequest): Observable<IRoles.GetByNameResponse>;
  
  // GET /api/Roles/GetAll
  abstract getAll(request: IRoles.GetAllRequest): Observable<IRoles.GetAllResponse>;
  
  // DELETE /api/Roles/Delete/{roleId}
  abstract delete(request: IRoles.DeleteRequest): Observable<IRoles.DeleteResponse>;
  
  // GET /api/Roles/Exists/{name}
  abstract exists(request: IRoles.ExistsRequest): Observable<IRoles.ExistsResponse>;
}
