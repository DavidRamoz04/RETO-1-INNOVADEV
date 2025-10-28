using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.User.Commands.Handlers;

internal class CreateUserHandler(
    IUserRepository userRepository,
    IRoleRepository roleRepository)
    : IRequestHandler<CreateUserCommand, ApiResponse<UserDto>>
{
    private readonly IUserRepository _userRepository = userRepository ?? throw new ArgumentNullException(nameof(userRepository));
    private readonly IRoleRepository _roleRepository = roleRepository ?? throw new ArgumentNullException(nameof(roleRepository));

    public async Task<ApiResponse<UserDto>> Handle(CreateUserCommand request, CancellationToken cancellationToken)
    {
        // Validar campos requeridos
        if (string.IsNullOrWhiteSpace(request.FullName))
            return ApiResponse<UserDto>.BadRequest("El nombre completo es requerido");

        if (string.IsNullOrWhiteSpace(request.Email))
            return ApiResponse<UserDto>.BadRequest("El email es requerido");

        if (string.IsNullOrWhiteSpace(request.Password))
            return ApiResponse<UserDto>.BadRequest("La contraseña es requerida");

        if (request.Password.Length < 6)
            return ApiResponse<UserDto>.BadRequest("La contraseña debe tener al menos 6 caracteres");

        // Verificar que el email no esté en uso
        var emailExists = await _userRepository.ExistsByEmailAsync(request.Email);
        if (emailExists)
            return ApiResponse<UserDto>.BadRequest($"El email '{request.Email}' ya está registrado");

        // Verificar que el rol exista
        var role = await _roleRepository.GetByIdAsync(request.RoleId);
        if (role == null)
            return ApiResponse<UserDto>.NotFound("El rol especificado no existe");

        // Hashear la contraseña usando BCrypt
        var passwordHash = BCrypt.Net.BCrypt.HashPassword(request.Password);

        // Crear el usuario
        var user = new Domain.Entities.User(
            request.FullName,
            request.Email,
            passwordHash,
            request.RoleId,
            request.Apartment,
            request.Tower
        );

        var created = await _userRepository.AddAsync(user);

        var dto = new UserDto
        {
            Id = created.Id,
            FullName = created.FullName,
            Email = created.Email,
            RoleId = created.RoleId,
            RoleName = role.Name,
            Apartment = created.Apartment,
            Tower = created.Tower,
            IsActive = created.IsActive
        };

        return ApiResponse<UserDto>.SuccessResponse(dto, "Usuario creado exitosamente");
    }
}