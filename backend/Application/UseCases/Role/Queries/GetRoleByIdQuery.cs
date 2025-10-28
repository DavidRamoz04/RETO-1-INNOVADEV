using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Role.Queries;

public record GetRoleByIdQuery() : IRequest<ApiResponse<RoleDto>>
{
    public Guid RoleId { get; init; }
}