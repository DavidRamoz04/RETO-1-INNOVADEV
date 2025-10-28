import { ImplUsersGateway } from "../infrastructure/gateway-impl.service";
import { UsersGateway } from "./gateway";
import { UsersUseCase } from "./use-case";

export const UsersProviders = [
    { provide: UsersGateway, useClass: ImplUsersGateway },
    { provide: UsersUseCase, useClass: UsersUseCase },
];
