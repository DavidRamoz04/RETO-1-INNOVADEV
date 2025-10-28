using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Role.Queries;

public record GetAllRolesQuery() : IRequest<ApiResponse<IEnumerable<RoleDto>>>;
