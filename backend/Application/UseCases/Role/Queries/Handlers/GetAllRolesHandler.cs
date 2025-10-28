using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Role.Queries.Handlers;

internal class GetAllRolesHandler(IRoleRepository repository)
    : IRequestHandler<GetAllRolesQuery, ApiResponse<IEnumerable<RoleDto>>>
{
    private readonly IRoleRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<IEnumerable<RoleDto>>> Handle(GetAllRolesQuery request, CancellationToken cancellationToken)
    {
        var roles = await _repository.GetAllAsync();

        var dtos = roles.Select(r => new RoleDto
        {
            Id = r.Id,
            Name = r.Name,
            UserCount = r.Users?.Count ?? 0
        });

        return ApiResponse<IEnumerable<RoleDto>>.SuccessResponse(dtos);
    }
}