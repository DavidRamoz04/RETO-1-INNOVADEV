import { Injectable } from "@angular/core";
import { environment } from "../../Config/enviroment";

@Injectable({
    providedIn: 'root'
})
export class RolesUrlService {
    private get baseUrl(): string {
        return `${environment.apiUrl}/Roles`;
    }

    public getCreateUrl(): string {
        return `${this.baseUrl}/Create`;
    }

    public getUpdateUrl(): string {
        return `${this.baseUrl}/Update`;
    }

    public getByIdUrl(roleId: string): string {
        return `${this.baseUrl}/GetById/${roleId}`;
    }

    public getByNameUrl(name: string): string {
        return `${this.baseUrl}/GetByName/${name}`;
    }

    public getAllUrl(): string {
        return `${this.baseUrl}/GetAll`;
    }

    public getDeleteUrl(roleId: string): string {
        return `${this.baseUrl}/Delete/${roleId}`;
    }

    public getExistsUrl(name: string): string {
        return `${this.baseUrl}/Exists/${name}`;
    }
}
