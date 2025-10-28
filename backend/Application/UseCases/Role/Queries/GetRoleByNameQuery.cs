using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Role.Queries;

public record GetRoleByNameQuery() : IRequest<ApiResponse<RoleDto>>
{
    public string Name { get; init; } = string.Empty;
}