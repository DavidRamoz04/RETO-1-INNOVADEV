import { ImplRolesGateway } from "../infrastructure/gateway-impl.service";
import { RolesGateway } from "./gateway";
import { RolesUseCase } from "./use-case";

export const RolesProviders = [
    { provide: RolesGateway, useClass: ImplRolesGateway },
    { provide: RolesUseCase, useClass: RolesUseCase },
];
