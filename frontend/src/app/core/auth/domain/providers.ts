import { ImplAuthGateway } from "../infrastructure/gateway-impl.service";
import { AuthGateway } from "./gateway";
import { AuthUseCase } from "./use-case";

export const AuthProviders = [
    { provide: AuthGateway, useClass: ImplAuthGateway },
    { provide: AuthUseCase, useClass: AuthUseCase },
];