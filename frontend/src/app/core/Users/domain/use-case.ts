import { inject } from "@angular/core";
import { UsersGateway } from "./gateway";
import { IUsers } from "./interfaces";
import { Observable } from "rxjs";

export class UsersUseCase {
  public gateway: UsersGateway = inject(UsersGateway);

  create(request: IUsers.CreateRequest): Observable<IUsers.CreateResponse> {
    return this.gateway.create(request);
  }

  update(request: IUsers.UpdateRequest): Observable<IUsers.UpdateResponse> {
    return this.gateway.update(request);
  }

  getById(request: IUsers.GetByIdRequest): Observable<IUsers.GetByIdResponse> {
    return this.gateway.getById(request);
  }

  getByEmail(request: IUsers.GetByEmailRequest): Observable<IUsers.GetByEmailResponse> {
    return this.gateway.getByEmail(request);
  }

  getActive(request: IUsers.GetActiveRequest): Observable<IUsers.GetActiveResponse> {
    return this.gateway.getActive(request);
  }

  getByRole(request: IUsers.GetByRoleRequest): Observable<IUsers.GetByRoleResponse> {
    return this.gateway.getByRole(request);
  }

  getByTower(request: IUsers.GetByTowerRequest): Observable<IUsers.GetByTowerResponse> {
    return this.gateway.getByTower(request);
  }

  getByApartment(request: IUsers.GetByApartmentRequest): Observable<IUsers.GetByApartmentResponse> {
    return this.gateway.getByApartment(request);
  }

  toggleStatus(request: IUsers.ToggleStatusRequest): Observable<IUsers.ToggleStatusResponse> {
    return this.gateway.toggleStatus(request);
  }

  changePassword(request: IUsers.ChangePasswordRequest): Observable<IUsers.ChangePasswordResponse> {
    return this.gateway.changePassword(request);
  }
}
