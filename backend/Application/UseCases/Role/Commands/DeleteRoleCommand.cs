using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Role.Commands;

public record DeleteRoleCommand() : IRequest<ApiResponse<bool>>
{
    public Guid RoleId { get; init; }
}