using Domain.Common;

namespace Domain.Entities;

public class File : BaseEntity
{
    public string FileName { get; private set; } = string.Empty;
    public string FileUrl { get; private set; } = string.Empty;
    public string ContentType { get; private set; } = string.Empty;
    public long FileSize { get; private set; }
    public byte[]? FileData { get; private set; } // Para guardar el contenido del archivo en BD
    public string RelatedType { get; private set; } = string.Empty;
    public Guid RelatedId { get; private set; }
    public DateTime UploadedAt { get; private set; }

    // Navigation properties
    public virtual Announcement? Announcement { get; private set; }
    public virtual Message? Message { get; private set; }

    private File() { }

    public File(string fileName, string fileUrl, string contentType, long fileSize, string relatedType, Guid relatedId, byte[]? fileData = null)
    {
        FileName = fileName ?? throw new ArgumentNullException(nameof(fileName));
        FileUrl = fileUrl ?? throw new ArgumentNullException(nameof(fileUrl));
        ContentType = contentType ?? throw new ArgumentNullException(nameof(contentType));
        FileSize = fileSize;
        FileData = fileData;
        RelatedType = relatedType ?? throw new ArgumentNullException(nameof(relatedType));
        RelatedId = relatedId;
        UploadedAt = DateTime.UtcNow;
        
        ValidateRelatedType(relatedType);
    }

    public void UpdateUrl(string newUrl)
    {
        FileUrl = newUrl ?? throw new ArgumentNullException(nameof(newUrl));
    }

    public void UpdateName(string newName)
    {
        FileName = newName ?? throw new ArgumentNullException(nameof(newName));
    }

    public void UpdateFileData(byte[] fileData)
    {
        FileData = fileData ?? throw new ArgumentNullException(nameof(fileData));
    }

    private static void ValidateRelatedType(string type)
    {
        if (type != "Announcement" && type != "Message")
        {
            throw new ArgumentException("El tipo relacionado debe ser 'Announcement' o 'Message'", nameof(type));
        }
    }
}