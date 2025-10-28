using Microsoft.AspNetCore.Http;

namespace Application.Services;

public interface IFileValidationService
{
    /// <summary>
    /// Valida un archivo según su tipo permitido
    /// </summary>
    Task<FileValidationResult> ValidateFileAsync(IFormFile file, FileValidationType validationType);

    /// <summary>
    /// Valida múltiples archivos
    /// </summary>
    Task<IEnumerable<FileValidationResult>> ValidateFilesAsync(IEnumerable<IFormFile> files, FileValidationType validationType);

    /// <summary>
    /// Obtiene el tipo MIME de un archivo
    /// </summary>
    string GetMimeType(string fileName);
}

public enum FileValidationType
{
    Image,      // jpg, jpeg, png, gif, webp
    Document,   // pdf, docx
    All         // Todos los tipos permitidos
}

public class FileValidationResult
{
    public bool IsValid { get; set; }
    public string? ErrorMessage { get; set; }
    public string? FileName { get; set; }
    public long FileSize { get; set; }
    public string? ContentType { get; set; }
    public string? FileExtension { get; set; }

    public static FileValidationResult Success(string fileName, long fileSize, string contentType, string extension)
    {
        return new FileValidationResult
        {
            IsValid = true,
            FileName = fileName,
            FileSize = fileSize,
            ContentType = contentType,
            FileExtension = extension
        };
    }

    public static FileValidationResult Failure(string errorMessage, string? fileName = null)
    {
        return new FileValidationResult
        {
            IsValid = false,
            ErrorMessage = errorMessage,
            FileName = fileName
        };
    }
}