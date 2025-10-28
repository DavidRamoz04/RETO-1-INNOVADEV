using Domain.Common;

namespace Domain.Entities;

public class Announcement : BaseEntity
{
    public string Title { get; private set; } = string.Empty;
    public string Content { get; private set; } = string.Empty;
    public DateTime PublishedAt { get; private set; }
    public Guid PublishedById { get; private set; }
    public DateTime? ModifiedAt { get; private set; }
    public Guid? ModifiedById { get; private set; }
    public DateTime? VisibleUntil { get; private set; }
    public string TargetType { get; private set; } = "All";
    public string? TargetTower { get; private set; }
    public string? TargetApartment { get; private set; }
    public bool IsActive { get; private set; } = true;

    // Navigation properties
    public virtual User PublishedBy { get; private set; } = null!;
    public virtual User? ModifiedBy { get; private set; }
    public virtual ICollection<ReadConfirmation> ReadConfirmations { get; private set; } = new List<ReadConfirmation>();

    private Announcement() { }

    public Announcement(string title, string content, Guid publishedById, 
                       string targetType = "All", string? targetTower = null, 
                       string? targetApartment = null, DateTime? visibleUntil = null)
    {
        Title = title ?? throw new ArgumentNullException(nameof(title));
        Content = content ?? throw new ArgumentNullException(nameof(content));
        PublishedById = publishedById;
        PublishedAt = DateTime.UtcNow;
        TargetType = targetType;
        TargetTower = targetTower;
        TargetApartment = targetApartment;
        VisibleUntil = visibleUntil;
        IsActive = true;
    }

    public void UpdateContent(string title, string content, Guid modifiedById)
    {
        Title = title ?? throw new ArgumentNullException(nameof(title));
        Content = content ?? throw new ArgumentNullException(nameof(content));
        ModifiedAt = DateTime.UtcNow;
        ModifiedById = modifiedById;
    }

    public void SetVisibility(DateTime? visibleUntil)
    {
        VisibleUntil = visibleUntil;
    }

    public void ChangeTarget(string targetType, string? targetTower = null, string? targetApartment = null)
    {
        TargetType = targetType ?? throw new ArgumentNullException(nameof(targetType));
        TargetTower = targetTower;
        TargetApartment = targetApartment;
    }

    public void Activate()
    {
        IsActive = true;
    }

    public void Deactivate()
    {
        IsActive = false;
    }

    public bool IsVisible()
    {
        return IsActive && (VisibleUntil == null || VisibleUntil > DateTime.UtcNow);
    }

    public bool IsVisibleFor(User user)
    {
        if (!IsVisible())
            return false;

        return TargetType switch
        {
            "All" => true,
            "ByTower" => user.Tower == TargetTower,
            "ByApartment" => user.Tower == TargetTower && user.Apartment == TargetApartment,
            _ => false
        };
    }
}