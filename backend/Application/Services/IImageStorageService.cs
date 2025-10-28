using Microsoft.AspNetCore.Http;

namespace Application.Services;

public interface IImageStorageService
{
    /// <summary>
    /// Guarda una imagen en la base de datos
    /// </summary>
    Task<ImageStorageResult> SaveImageAsync(IFormFile file);

    /// <summary>
    /// Obtiene una imagen desde la base de datos como byte array
    /// </summary>
    Task<byte[]?> GetImageBytesAsync(Guid fileId);

    /// <summary>
    /// Convierte un IFormFile a byte array
    /// </summary>
    Task<byte[]> ConvertToByteArrayAsync(IFormFile file);
}

public class ImageStorageResult
{
    public bool Success { get; set; }
    public byte[]? ImageData { get; set; }
    public string? FileName { get; set; }
    public string? ContentType { get; set; }
    public long FileSize { get; set; }
    public string? ErrorMessage { get; set; }

    public static ImageStorageResult SuccessResult(byte[] imageData, string fileName, string contentType, long fileSize)
    {
        return new ImageStorageResult
        {
            Success = true,
            ImageData = imageData,
            FileName = fileName,
            ContentType = contentType,
            FileSize = fileSize
        };
    }

    public static ImageStorageResult FailureResult(string errorMessage)
    {
        return new ImageStorageResult
        {
            Success = false,
            ErrorMessage = errorMessage
        };
    }
}