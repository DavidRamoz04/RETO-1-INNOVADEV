import { Injectable } from "@angular/core";
import { environment } from "../../Config/enviroment";

@Injectable({
    providedIn: 'root'
})
export class CommunicationUrlService {
    private get baseUrl(): string {
        return `${environment.apiUrl}/Communication`;
    }

    public getSendUrl(): string {
        return `${this.baseUrl}/Send`;
    }

    public getSendBulkUrl(): string {
        return `${this.baseUrl}/SendBulk`;
    }

    public getByIdUrl(communicationId: string): string {
        return `${this.baseUrl}/GetById/${communicationId}`;
    }

    public getSentUrl(userId: string): string {
        return `${this.baseUrl}/GetSent/${userId}`;
    }

    public getReceivedUrl(userId: string): string {
        return `${this.baseUrl}/GetReceived/${userId}`;
    }

    public getUnreadUrl(userId: string): string {
        return `${this.baseUrl}/GetUnread/${userId}`;
    }

    public getMarkAsReadUrl(communicationId: string): string {
        return `${this.baseUrl}/MarkAsRead/${communicationId}`;
    }

    public getMarkMultipleAsReadUrl(): string {
        return `${this.baseUrl}/MarkMultipleAsRead`;
    }

    public getSearchUrl(userId: string): string {
        return `${this.baseUrl}/Search/${userId}`;
    }

    public getStatsUrl(userId: string): string {
        return `${this.baseUrl}/GetStats/${userId}`;
    }

    public getUnreadCountUrl(userId: string): string {
        return `${this.baseUrl}/GetUnreadCount/${userId}`;
    }

    public getDeleteUrl(communicationId: string): string {
        return `${this.baseUrl}/Delete/${communicationId}`;
    }

    public getUpdateStatusUrl(communicationId: string): string {
        return `${this.baseUrl}/UpdateStatus/${communicationId}`;
    }

    public getByCategoryUrl(userId: string, category: string): string {
        return `${this.baseUrl}/GetByCategory/${userId}/${category}`;
    }

    public getByPriorityUrl(userId: string, priority: string): string {
        return `${this.baseUrl}/GetByPriority/${userId}/${priority}`;
    }
}
