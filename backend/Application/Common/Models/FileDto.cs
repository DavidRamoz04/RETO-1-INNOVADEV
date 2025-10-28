namespace Application.Common.Models;

public class FileDto
{
    public Guid Id { get; set; }
    public string FileName { get; set; } = string.Empty;
    public string FileUrl { get; set; } = string.Empty;
    public DateTime UploadedAt { get; set; }
    public string RelatedType { get; set; } = string.Empty;
    public Guid RelatedId { get; set; }
}