import { Observable } from 'rxjs';
import { IUsers } from './interfaces';

export abstract class UsersGateway {
  // POST /api/Users/Create
  abstract create(request: IUsers.CreateRequest): Observable<IUsers.CreateResponse>;
  
  // PUT /api/Users/Update
  abstract update(request: IUsers.UpdateRequest): Observable<IUsers.UpdateResponse>;
  
  // GET /api/Users/GetById/{userId}
  abstract getById(request: IUsers.GetByIdRequest): Observable<IUsers.GetByIdResponse>;
  
  // GET /api/Users/GetByEmail/{email}
  abstract getByEmail(request: IUsers.GetByEmailRequest): Observable<IUsers.GetByEmailResponse>;
  
  // GET /api/Users/GetActive
  abstract getActive(request: IUsers.GetActiveRequest): Observable<IUsers.GetActiveResponse>;
  
  // GET /api/Users/GetByRole/{roleId}
  abstract getByRole(request: IUsers.GetByRoleRequest): Observable<IUsers.GetByRoleResponse>;
  
  // GET /api/Users/GetByTower/{tower}
  abstract getByTower(request: IUsers.GetByTowerRequest): Observable<IUsers.GetByTowerResponse>;
  
  // GET /api/Users/GetByApartment/{tower}/{apartment}
  abstract getByApartment(request: IUsers.GetByApartmentRequest): Observable<IUsers.GetByApartmentResponse>;
  
  // PATCH /api/Users/ToggleStatus/{userId}
  abstract toggleStatus(request: IUsers.ToggleStatusRequest): Observable<IUsers.ToggleStatusResponse>;
  
  // PATCH /api/Users/ChangePassword
  abstract changePassword(request: IUsers.ChangePasswordRequest): Observable<IUsers.ChangePasswordResponse>;
}
