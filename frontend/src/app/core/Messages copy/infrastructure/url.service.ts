import { Injectable } from "@angular/core";
import { environment } from "../../Config/enviroment";

@Injectable({
    providedIn: 'root'
})
export class MessagesUrlService {
    private get baseUrl(): string {
        return `${environment.apiUrl}/Messages`;
    }

    public getSendUrl(): string {
        return `${this.baseUrl}/Send`;
    }

    public getByIdUrl(messageId: string): string {
        return `${this.baseUrl}/GetById/${messageId}`;
    }

    public getConversationUrl(user1Id: string, user2Id: string): string {
        return `${this.baseUrl}/GetConversation/${user1Id}/${user2Id}`;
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

    public getMarkAsReadUrl(messageId: string): string {
        return `${this.baseUrl}/MarkAsRead/${messageId}`;
    }

    public getMarkMultipleAsReadUrl(): string {
        return `${this.baseUrl}/MarkMultipleAsRead`;
    }

    public getSearchUrl(userId: string): string {
        return `${this.baseUrl}/Search/${userId}`;
    }

    public getLatestConversationsUrl(userId: string): string {
        return `${this.baseUrl}/GetLatestConversations/${userId}`;
    }

    public getUnreadCountUrl(userId: string): string {
        return `${this.baseUrl}/GetUnreadCount/${userId}`;
    }
}
