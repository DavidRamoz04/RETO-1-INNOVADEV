import { Injectable } from "@angular/core";
import { environment } from "../../Config/enviroment";

@Injectable({
    providedIn: 'root'
})
export class AnnouncementsUrlService {
    private get baseUrl(): string {
        return `${environment.apiUrl}/Announcements`;
    }

    public getCreateUrl(): string {
        return `${this.baseUrl}/Create`;
    }

    public getUpdateUrl(): string {
        return `${this.baseUrl}/Update`;
    }

    public getToggleStatusUrl(announcementId: string): string {
        return `${this.baseUrl}/ToggleStatus/${announcementId}`;
    }

    public getActiveForUserUrl(userId: string): string {
        return `${this.baseUrl}/GetActiveForUser/${userId}`;
    }

    public getByIdUrl(announcementId: string): string {
        return `${this.baseUrl}/GetById/${announcementId}`;
    }

    public getPaginatedUrl(): string {
        return `${this.baseUrl}/GetPaginated`;
    }

    public getDeleteUrl(announcementId: string): string {
        return `${this.baseUrl}/Delete/${announcementId}`;
    }
}
