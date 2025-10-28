using Application.Common.Models;
using MediatR;

namespace Application.UseCases.User.Commands;

public record ToggleUserStatusCommand() : IRequest<ApiResponse<bool>>
{
    public Guid UserId { get; init; }
    public Guid ModifiedBy { get; init; }
}