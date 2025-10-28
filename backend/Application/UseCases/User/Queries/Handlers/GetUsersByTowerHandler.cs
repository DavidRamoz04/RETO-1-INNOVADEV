using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.User.Queries.Handlers;

internal class GetUsersByTowerHandler(IUserRepository repository)
    : IRequestHandler<GetUsersByTowerQuery, ApiResponse<IEnumerable<UserDto>>>
{
    private readonly IUserRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<IEnumerable<UserDto>>> Handle(GetUsersByTowerQuery request, CancellationToken cancellationToken)
    {
        var users = await _repository.GetByTowerAsync(request.Tower);

        var dtos = users.Select(u => new UserDto
        {
            Id = u.Id,
            FullName = u.FullName,
            Email = u.Email,
            RoleId = u.RoleId,
            RoleName = u.Role.Name,
            Apartment = u.Apartment,
            Tower = u.Tower,
            IsActive = u.IsActive
        });

        return ApiResponse<IEnumerable<UserDto>>.SuccessResponse(dtos);
    }
}