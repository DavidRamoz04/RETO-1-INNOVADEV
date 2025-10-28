using Application.Common.Models;
using MediatR;

namespace Application.UseCases.User.Commands;

public record UpdateUserCommand() : IRequest<ApiResponse<UserDto>>
{
    public Guid UserId { get; init; }
    public string FullName { get; init; } = string.Empty;
    public string? Apartment { get; init; }
    public string? Tower { get; init; }
}