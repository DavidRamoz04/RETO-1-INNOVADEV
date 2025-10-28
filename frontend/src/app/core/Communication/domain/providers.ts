import { ImplCommunicationGateway } from "../infrastructure/gateway-impl.service";
import { CommunicationGateway } from "./gateway";
import { CommunicationUseCase } from "./use-case";

export const CommunicationProviders = [
    { provide: CommunicationGateway, useClass: ImplCommunicationGateway },
    { provide: CommunicationUseCase, useClass: CommunicationUseCase },
];
