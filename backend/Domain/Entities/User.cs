using Domain.Common;

namespace Domain.Entities;

public class User : BaseEntity
{
    public string FullName { get; private set; } = string.Empty;
    public string Email { get; private set; } = string.Empty;
    public string PasswordHash { get; private set; } = string.Empty;
    public Guid RoleId { get; private set; }
    public string? Apartment { get; private set; }
    public string? Tower { get; private set; }
    public bool IsActive { get; private set; } = true;

    // Navigation properties
    public virtual Role Role { get; private set; } = null!;
    public virtual ICollection<Announcement> PublishedAnnouncements { get; private set; } = new List<Announcement>();
    public virtual ICollection<Announcement> ModifiedAnnouncements { get; private set; } = new List<Announcement>();
    public virtual ICollection<ReadConfirmation> ReadConfirmations { get; private set; } = new List<ReadConfirmation>();
    public virtual ICollection<Message> SentMessages { get; private set; } = new List<Message>();
    public virtual ICollection<Message> ReceivedMessages { get; private set; } = new List<Message>();

    private User() { }

    public User(string fullName, string email, string passwordHash, Guid roleId, 
                string? apartment = null, string? tower = null)
    {
        FullName = fullName ?? throw new ArgumentNullException(nameof(fullName));
        Email = email ?? throw new ArgumentNullException(nameof(email));
        PasswordHash = passwordHash ?? throw new ArgumentNullException(nameof(passwordHash));
        RoleId = roleId;
        Apartment = apartment;
        Tower = tower;
        IsActive = true;
    }

    public void UpdateData(string fullName, string email, string? apartment = null, string? tower = null)
    {
        FullName = fullName ?? throw new ArgumentNullException(nameof(fullName));
        Email = email ?? throw new ArgumentNullException(nameof(email));
        Apartment = apartment;
        Tower = tower;
    }

    public void UpdateProfile(string fullName, string? apartment = null, string? tower = null)
    {
        FullName = fullName ?? throw new ArgumentNullException(nameof(fullName));
        Apartment = apartment;
        Tower = tower;
    }

    public void ChangePassword(string newPasswordHash)
    {
        PasswordHash = newPasswordHash ?? throw new ArgumentNullException(nameof(newPasswordHash));
    }

    public void ChangeRole(Guid newRoleId)
    {
        RoleId = newRoleId;
    }

    public void Activate()
    {
        IsActive = true;
    }

    public void Deactivate()
    {
        IsActive = false;
    }
}