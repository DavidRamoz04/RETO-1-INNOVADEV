import { Injectable } from "@angular/core";
import { environment } from "../../Config/enviroment";

@Injectable({
    providedIn: 'root'
})
export class ReadConfirmationsUrlService {
    private get baseUrl(): string {
        return `${environment.apiUrl}/ReadConfirmations`;
    }

    public getMarkAsReadUrl(announcementId: string, userId: string): string {
        return `${this.baseUrl}/MarkAsRead/${announcementId}/${userId}`;
    }

    public getHasReadUrl(announcementId: string, userId: string): string {
        return `${this.baseUrl}/HasRead/${announcementId}/${userId}`;
    }

    public getByAnnouncementUrl(announcementId: string): string {
        return `${this.baseUrl}/GetByAnnouncement/${announcementId}`;
    }

    public getUsersWhoReadUrl(announcementId: string): string {
        return `${this.baseUrl}/GetUsersWhoRead/${announcementId}`;
    }

    public getUsersWhoDidNotReadUrl(announcementId: string): string {
        return `${this.baseUrl}/GetUsersWhoDidNotRead/${announcementId}`;
    }

    public getReadStatsUrl(announcementId: string): string {
        return `${this.baseUrl}/GetReadStats/${announcementId}`;
    }

    public getByUserUrl(userId: string): string {
        return `${this.baseUrl}/GetByUser/${userId}`;
    }

    public getReadAnnouncementsUrl(userId: string): string {
        return `${this.baseUrl}/GetReadAnnouncements/${userId}`;
    }

    public getUnreadAnnouncementsUrl(userId: string): string {
        return `${this.baseUrl}/GetUnreadAnnouncements/${userId}`;
    }
}
