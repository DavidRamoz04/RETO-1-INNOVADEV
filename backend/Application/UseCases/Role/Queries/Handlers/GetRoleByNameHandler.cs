using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Role.Queries.Handlers;

internal class GetRoleByNameHandler(IRoleRepository repository)
    : IRequestHandler<GetRoleByNameQuery, ApiResponse<RoleDto>>
{
    private readonly IRoleRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<RoleDto>> Handle(GetRoleByNameQuery request, CancellationToken cancellationToken)
    {
        var role = await _repository.GetByNameAsync(request.Name);
        if (role == null)
            return ApiResponse<RoleDto>.NotFound("Rol no encontrado");

        var dto = new RoleDto
        {
            Id = role.Id,
            Name = role.Name,
            UserCount = 0
        };

        return ApiResponse<RoleDto>.SuccessResponse(dto);
    }
}