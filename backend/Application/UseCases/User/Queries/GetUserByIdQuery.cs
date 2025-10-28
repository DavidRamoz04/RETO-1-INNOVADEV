using Application.Common.Models;
using MediatR;

namespace Application.UseCases.User.Queries;

public record GetUserByIdQuery() : IRequest<ApiResponse<UserDto>>
{
    public Guid UserId { get; init; }
}