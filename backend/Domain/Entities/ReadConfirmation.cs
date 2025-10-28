using Domain.Common;

namespace Domain.Entities;

public class ReadConfirmation : BaseEntity
{
    public Guid AnnouncementId { get; private set; }
    public Guid UserId { get; private set; }
    public DateTime ReadAt { get; private set; }

    // Navigation properties
    public virtual Announcement Announcement { get; private set; } = null!;
    public virtual User User { get; private set; } = null!;

    private ReadConfirmation() { }

    public ReadConfirmation(Guid announcementId, Guid userId)
    {
        AnnouncementId = announcementId;
        UserId = userId;
        ReadAt = DateTime.UtcNow;
    }
}