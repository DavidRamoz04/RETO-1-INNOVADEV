using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Role.Commands.Handlers;

internal class UpdateRoleHandler(IRoleRepository repository)
    : IRequestHandler<UpdateRoleCommand, ApiResponse<RoleDto>>
{
    private readonly IRoleRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<RoleDto>> Handle(UpdateRoleCommand request, CancellationToken cancellationToken)
    {
        // Validar que el nombre no esté vacío
        if (string.IsNullOrWhiteSpace(request.Name))
            return ApiResponse<RoleDto>.BadRequest("El nombre del rol es requerido");

        // Verificar que el rol existe
        var role = await _repository.GetByIdAsync(request.RoleId);
        if (role == null)
            return ApiResponse<RoleDto>.NotFound("Rol no encontrado");

        // Verificar si el nuevo nombre ya está en uso por otro rol
        var existingRole = await _repository.GetByNameAsync(request.Name);
        if (existingRole != null && existingRole.Id != request.RoleId)
            return ApiResponse<RoleDto>.BadRequest($"Ya existe otro rol con el nombre '{request.Name}'");

        // Actualizar el rol
        role.UpdateName(request.Name);
        await _repository.UpdateAsync(role);

        var dto = new RoleDto
        {
            Id = role.Id,
            Name = role.Name,
            UserCount = role.Users?.Count ?? 0
        };

        return ApiResponse<RoleDto>.SuccessResponse(dto, "Rol actualizado exitosamente");
    }
}