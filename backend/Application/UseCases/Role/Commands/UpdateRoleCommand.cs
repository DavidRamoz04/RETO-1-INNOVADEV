using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Role.Commands;

public record UpdateRoleCommand() : IRequest<ApiResponse<RoleDto>>
{
    public Guid RoleId { get; init; }
    public string Name { get; init; } = string.Empty;
}