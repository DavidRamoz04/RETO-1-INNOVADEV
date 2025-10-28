using Application.Common.Models;
using MediatR;

namespace Application.UseCases.User.Queries;

public record GetActiveUsersQuery() : IRequest<ApiResponse<IEnumerable<UserDto>>>;
