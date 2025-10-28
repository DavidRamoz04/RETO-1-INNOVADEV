using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Role.Commands.Handlers;

internal class DeleteRoleHandler(IRoleRepository repository)
    : IRequestHandler<DeleteRoleCommand, ApiResponse<bool>>
{
    private readonly IRoleRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<bool>> Handle(DeleteRoleCommand request, CancellationToken cancellationToken)
    {
        // Verificar que el rol existe
        var role = await _repository.GetByIdAsync(request.RoleId);
        if (role == null)
            return ApiResponse<bool>.NotFound("Rol no encontrado");

        // Verificar si el rol tiene usuarios asociados
        if (role.Users != null && role.Users.Any())
            return ApiResponse<bool>.BadRequest($"No se puede eliminar el rol '{role.Name}' porque tiene {role.Users.Count} usuario(s) asociado(s)");

        // Eliminar el rol
        await _repository.DeleteAsync(request.RoleId);

        return ApiResponse<bool>.SuccessResponse(true, "Rol eliminado exitosamente");
    }
}