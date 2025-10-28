import { ImplMessagesGateway } from "../infrastructure/gateway-impl.service";
import { MessagesGateway } from "./gateway";
import { MessagesUseCase } from "./use-case";

export const MessagesProviders = [
    { provide: MessagesGateway, useClass: ImplMessagesGateway },
    { provide: MessagesUseCase, useClass: MessagesUseCase },
];
