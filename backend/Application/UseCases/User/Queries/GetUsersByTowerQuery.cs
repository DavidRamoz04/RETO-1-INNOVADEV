using Application.Common.Models;
using MediatR;

namespace Application.UseCases.User.Queries;

public record GetUsersByTowerQuery() : IRequest<ApiResponse<IEnumerable<UserDto>>>
{
    public string Tower { get; init; } = string.Empty;
}