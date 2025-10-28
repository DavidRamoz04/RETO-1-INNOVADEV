namespace Application.Common.Models;

public class AnnouncementDto
{
    public Guid Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public DateTime PublishedAt { get; set; }
    public Guid PublishedById { get; set; }
    public string PublishedByName { get; set; } = string.Empty;
    public DateTime? ModifiedAt { get; set; }
    public Guid? ModifiedById { get; set; }
    public string? ModifiedByName { get; set; }
    public DateTime? VisibleUntil { get; set; }
    public string TargetType { get; set; } = string.Empty;
    public string? TargetTower { get; set; }
    public string? TargetApartment { get; set; }
    public bool IsActive { get; set; }
    public bool HasRead { get; set; }
    public int ReadCount { get; set; }
    public double ReadPercentage { get; set; }
}