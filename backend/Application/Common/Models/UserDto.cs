namespace Application.Common.Models;

public class UserDto
{
    public Guid Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public Guid RoleId { get; set; }
    public string RoleName { get; set; } = string.Empty;
    public string? Apartment { get; set; }
    public string? Tower { get; set; }
    public bool IsActive { get; set; }
}