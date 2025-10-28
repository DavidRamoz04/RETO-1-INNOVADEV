namespace Application.Services;

public interface ITokenService
{
    Guid GetUserId();
    string GetEmail();
    string GetRole();
    string GetFullName();
}