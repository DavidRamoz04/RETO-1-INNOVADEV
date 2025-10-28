using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.User.Commands.Handlers;

internal class UpdateUserHandler(IUserRepository repository)
    : IRequestHandler<UpdateUserCommand, ApiResponse<UserDto>>
{
    private readonly IUserRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<UserDto>> Handle(UpdateUserCommand request, CancellationToken cancellationToken)
    {
        var user = await _repository.GetByIdAsync(request.UserId);
        if (user == null)
            return ApiResponse<UserDto>.NotFound("Usuario no encontrado");

        user.UpdateProfile(request.FullName, request.Apartment, request.Tower);
        await _repository.UpdateAsync(user);

        var dto = new UserDto
        {
            Id = user.Id,
            FullName = user.FullName,
            Email = user.Email,
            RoleId = user.RoleId,
            RoleName = user.Role.Name,
            Apartment = user.Apartment,
            Tower = user.Tower,
            IsActive = user.IsActive
        };

        return ApiResponse<UserDto>.SuccessResponse(dto, "Usuario actualizado exitosamente");
    }
}