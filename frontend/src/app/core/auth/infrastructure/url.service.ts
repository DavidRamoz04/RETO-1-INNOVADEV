import { Injectable } from "@angular/core";
import { environment } from "../../Config/enviroment";

@Injectable({
    providedIn: 'root'
})
export class UrlService {
    private get baseUrl(): string {
        return `${environment.apiUrl}/Auth`;
    }

    public getLoginUrl(): string {
        return `${this.baseUrl}/Login`;
    }

    public getRegisterUrl(): string {
        return `${this.baseUrl}/Register`;
    }

    public getValidateTokenUrl(): string {
        return `${this.baseUrl}/ValidateToken`;
    }

    public getChangePasswordUrl(): string {
        return `${this.baseUrl}/ChangePassword`;
    }

    public getRefreshTokenUrl(): string {
        return `${this.baseUrl}/RefreshToken`;
    }

    public getCurrentUserUrl(): string {
        return `${this.baseUrl}/Me`;
    }
}
