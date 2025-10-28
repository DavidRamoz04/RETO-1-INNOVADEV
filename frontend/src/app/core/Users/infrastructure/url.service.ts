import { Injectable } from "@angular/core";
import { environment } from "../../Config/enviroment";

@Injectable({
    providedIn: 'root'
})
export class UsersUrlService {
    private get baseUrl(): string {
        return `${environment.apiUrl}/Users`;
    }

    public getCreateUrl(): string {
        return `${this.baseUrl}/Create`;
    }

    public getUpdateUrl(): string {
        return `${this.baseUrl}/Update`;
    }

    public getByIdUrl(userId: string): string {
        return `${this.baseUrl}/GetById/${userId}`;
    }

    public getByEmailUrl(email: string): string {
        return `${this.baseUrl}/GetByEmail/${email}`;
    }

    public getActiveUrl(): string {
        return `${this.baseUrl}/GetActive`;
    }

    public getByRoleUrl(roleId: string): string {
        return `${this.baseUrl}/GetByRole/${roleId}`;
    }

    public getByTowerUrl(tower: string): string {
        return `${this.baseUrl}/GetByTower/${tower}`;
    }

    public getByApartmentUrl(tower: string, apartment: string): string {
        return `${this.baseUrl}/GetByApartment/${tower}/${apartment}`;
    }

    public getToggleStatusUrl(userId: string): string {
        return `${this.baseUrl}/ToggleStatus/${userId}`;
    }

    public getChangePasswordUrl(): string {
        return `${this.baseUrl}/ChangePassword`;
    }
}
