using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Role.Queries.Handlers;

internal class GetRoleByIdHandler(IRoleRepository repository)
    : IRequestHandler<GetRoleByIdQuery, ApiResponse<RoleDto>>
{
    private readonly IRoleRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<RoleDto>> Handle(GetRoleByIdQuery request, CancellationToken cancellationToken)
    {
        var role = await _repository.GetByIdAsync(request.RoleId);
        if (role == null)
            return ApiResponse<RoleDto>.NotFound("Rol no encontrado");

        var dto = new RoleDto
        {
            Id = role.Id,
            Name = role.Name,
            UserCount = role.Users?.Count ?? 0
        };

        return ApiResponse<RoleDto>.SuccessResponse(dto);
    }
}