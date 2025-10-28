using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.User.Commands.Handlers;

internal class ToggleUserStatusHandler(IUserRepository repository)
    : IRequestHandler<ToggleUserStatusCommand, ApiResponse<bool>>
{
    private readonly IUserRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<bool>> Handle(ToggleUserStatusCommand request, CancellationToken cancellationToken)
    {
        var user = await _repository.GetByIdAsync(request.UserId);
        if (user == null)
            return ApiResponse<bool>.NotFound("Usuario no encontrado");

        if (user.IsActive)
            user.Deactivate();
        else
            user.Activate();

        await _repository.UpdateAsync(user);

        return ApiResponse<bool>.SuccessResponse(true, $"Usuario {(user.IsActive ? "activado" : "desactivado")} exitosamente");
    }
}