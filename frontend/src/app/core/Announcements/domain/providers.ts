import { ImplAnnouncementsGateway } from "../infrastructure/gateway-impl.service";
import { AnnouncementsGateway } from "./gateway";
import { AnnouncementsUseCase } from "./use-case";

export const AnnouncementsProviders = [
    { provide: AnnouncementsGateway, useClass: ImplAnnouncementsGateway },
    { provide: AnnouncementsUseCase, useClass: AnnouncementsUseCase },
];
