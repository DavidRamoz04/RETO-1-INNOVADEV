using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Role.Commands;

public record CreateRoleCommand() : IRequest<ApiResponse<RoleDto>>
{
    public string Name { get; init; } = string.Empty;
}