using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Role.Commands.Handlers;

internal class CreateRoleHandler(IRoleRepository repository)
    : IRequestHandler<CreateRoleCommand, ApiResponse<RoleDto>>
{
    private readonly IRoleRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<RoleDto>> Handle(CreateRoleCommand request, CancellationToken cancellationToken)
    {
        // Validar que el nombre no esté vacío
        if (string.IsNullOrWhiteSpace(request.Name))
            return ApiResponse<RoleDto>.BadRequest("El nombre del rol es requerido");

        // Verificar si ya existe un rol con el mismo nombre
        var exists = await _repository.ExistsByNameAsync(request.Name);
        if (exists)
            return ApiResponse<RoleDto>.BadRequest($"Ya existe un rol con el nombre '{request.Name}'");

        // Crear el nuevo rol
        var role = new Domain.Entities.Role(request.Name);
        var created = await _repository.AddAsync(role);

        var dto = new RoleDto
        {
            Id = created.Id,
            Name = created.Name,
            UserCount = 0
        };

        return ApiResponse<RoleDto>.SuccessResponse(dto, "Rol creado exitosamente");
    }
}