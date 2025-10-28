using Application.Common.Models;
using MediatR;

namespace Application.UseCases.User.Commands;

public record CreateUserCommand() : IRequest<ApiResponse<UserDto>>
{
    public string FullName { get; init; } = string.Empty;
    public string Email { get; init; } = string.Empty;
    public string Password { get; init; } = string.Empty;
    public Guid RoleId { get; init; }
    public string? Apartment { get; init; }
    public string? Tower { get; init; }
}