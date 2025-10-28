using Application.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class FileValidationService : IFileValidationService
{
    private readonly ILogger<FileValidationService> _logger;

    // Tamaños máximos permitidos
    private const long MaxImageSize = 5 * 1024 * 1024; // 5 MB
    private const long MaxDocumentSize = 10 * 1024 * 1024; // 10 MB

    // Extensiones permitidas
    private static readonly HashSet<string> ImageExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".jpg", ".jpeg", ".png", ".gif", ".webp"
    };

    private static readonly HashSet<string> DocumentExtensions = new(StringComparer.OrdinalIgnoreCase)
    {
        ".pdf", ".docx"
    };

    // Content Types permitidos (magic numbers para validación adicional)
    private static readonly Dictionary<string, byte[]> FileSignatures = new()
    {
        // Imágenes
        { ".jpg", new byte[] { 0xFF, 0xD8, 0xFF } },
        { ".jpeg", new byte[] { 0xFF, 0xD8, 0xFF } },
        { ".png", new byte[] { 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A } },
        { ".gif", new byte[] { 0x47, 0x49, 0x46, 0x38 } },
        { ".webp", new byte[] { 0x52, 0x49, 0x46, 0x46 } },
        
        // Documentos
        { ".pdf", new byte[] { 0x25, 0x50, 0x44, 0x46 } },
        { ".docx", new byte[] { 0x50, 0x4B, 0x03, 0x04 } } // ZIP format
    };

    private static readonly Dictionary<string, string> MimeTypes = new()
    {
        { ".jpg", "image/jpeg" },
        { ".jpeg", "image/jpeg" },
        { ".png", "image/png" },
        { ".gif", "image/gif" },
        { ".webp", "image/webp" },
        { ".pdf", "application/pdf" },
        { ".docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }
    };

    public FileValidationService(ILogger<FileValidationService> logger)
    {
        _logger = logger;
    }

    public async Task<FileValidationResult> ValidateFileAsync(IFormFile file, FileValidationType validationType)
    {
        try
        {
            // Validación básica
            if (file == null || file.Length == 0)
                return FileValidationResult.Failure("El archivo está vacío o es nulo");

            var fileName = file.FileName;
            var extension = Path.GetExtension(fileName).ToLowerInvariant();

            // Validar extensión según el tipo
            if (!IsExtensionAllowed(extension, validationType))
                return FileValidationResult.Failure(
                    $"Extensión '{extension}' no permitida. Extensiones válidas: {GetAllowedExtensions(validationType)}",
                    fileName);

            // Validar tamaño
            var maxSize = validationType == FileValidationType.Image ? MaxImageSize : MaxDocumentSize;
            if (file.Length > maxSize)
                return FileValidationResult.Failure(
                    $"El archivo excede el tamaño máximo permitido de {maxSize / 1024 / 1024} MB",
                    fileName);

            // Validar content type
            var expectedMimeType = GetMimeType(fileName);
            if (!string.IsNullOrEmpty(expectedMimeType) && 
                !file.ContentType.Equals(expectedMimeType, StringComparison.OrdinalIgnoreCase))
            {
                _logger.LogWarning("Content-Type mismatch para {FileName}. Esperado: {Expected}, Recibido: {Actual}", 
                    fileName, expectedMimeType, file.ContentType);
            }

            // Validar firma del archivo (magic numbers)
            if (!await ValidateFileSignatureAsync(file, extension))
                return FileValidationResult.Failure(
                    "El contenido del archivo no coincide con su extensión. El archivo puede estar corrupto o ser malicioso",
                    fileName);

            return FileValidationResult.Success(fileName, file.Length, file.ContentType, extension);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al validar archivo {FileName}", file?.FileName);
            return FileValidationResult.Failure($"Error al validar archivo: {ex.Message}", file?.FileName);
        }
    }

    public async Task<IEnumerable<FileValidationResult>> ValidateFilesAsync(
        IEnumerable<IFormFile> files, 
        FileValidationType validationType)
    {
        var results = new List<FileValidationResult>();

        foreach (var file in files)
        {
            var result = await ValidateFileAsync(file, validationType);
            results.Add(result);
        }

        return results;
    }

    public string GetMimeType(string fileName)
    {
        var extension = Path.GetExtension(fileName).ToLowerInvariant();
        return MimeTypes.TryGetValue(extension, out var mimeType) ? mimeType : "application/octet-stream";
    }

    private static bool IsExtensionAllowed(string extension, FileValidationType validationType)
    {
        return validationType switch
        {
            FileValidationType.Image => ImageExtensions.Contains(extension),
            FileValidationType.Document => DocumentExtensions.Contains(extension),
            FileValidationType.All => ImageExtensions.Contains(extension) || DocumentExtensions.Contains(extension),
            _ => false
        };
    }

    private static string GetAllowedExtensions(FileValidationType validationType)
    {
        return validationType switch
        {
            FileValidationType.Image => string.Join(", ", ImageExtensions),
            FileValidationType.Document => string.Join(", ", DocumentExtensions),
            FileValidationType.All => string.Join(", ", ImageExtensions.Concat(DocumentExtensions)),
            _ => string.Empty
        };
    }

    private static async Task<bool> ValidateFileSignatureAsync(IFormFile file, string extension)
    {
        if (!FileSignatures.TryGetValue(extension, out var signature))
            return true; // Si no hay firma definida, aceptamos el archivo

        using var stream = file.OpenReadStream();
        var headerBytes = new byte[signature.Length];
        var bytesRead = await stream.ReadAsync(headerBytes, 0, signature.Length);

        if (bytesRead < signature.Length)
            return false;

        // Para .webp necesitamos validación adicional
        if (extension == ".webp")
        {
            // RIFF header + validar que sea WEBP
            if (headerBytes.Length < 4)
                return false;

            var riffMatch = headerBytes[0] == 0x52 && headerBytes[1] == 0x49 && 
                           headerBytes[2] == 0x46 && headerBytes[3] == 0x46;

            if (!riffMatch)
                return false;

            // Leer más bytes para verificar WEBP
            stream.Seek(8, SeekOrigin.Begin);
            var webpBytes = new byte[4];
            await stream.ReadAsync(webpBytes, 0, 4);
            return webpBytes[0] == 0x57 && webpBytes[1] == 0x45 && 
                   webpBytes[2] == 0x42 && webpBytes[3] == 0x50;
        }

        return signature.SequenceEqual(headerBytes.Take(signature.Length));
    }
}