import { ImplReadConfirmationsGateway } from "../infrastructure/gateway-impl.service";
import { ReadConfirmationsGateway } from "./gateway";
import { ReadConfirmationsUseCase } from "./use-case";

export const ReadConfirmationsProviders = [
    { provide: ReadConfirmationsGateway, useClass: ImplReadConfirmationsGateway },
    { provide: ReadConfirmationsUseCase, useClass: ReadConfirmationsUseCase },
];
