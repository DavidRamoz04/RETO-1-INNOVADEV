using Application.Services;
using Application.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;

namespace Infrastructure.Services;

public class ImageStorageService : IImageStorageService
{
    private readonly ILogger<ImageStorageService> _logger;
    private readonly IFileRepository _fileRepository;

    public ImageStorageService(
        ILogger<ImageStorageService> logger,
        IFileRepository fileRepository)
    {
        _logger = logger;
        _fileRepository = fileRepository;
    }

    public async Task<ImageStorageResult> SaveImageAsync(IFormFile file)
    {
        try
        {
            if (file == null || file.Length == 0)
                return ImageStorageResult.FailureResult("El archivo está vacío");

            // Convertir el archivo a byte array
            var imageData = await ConvertToByteArrayAsync(file);

            return ImageStorageResult.SuccessResult(
                imageData,
                file.FileName,
                file.ContentType,
                file.Length
            );
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al guardar imagen: {FileName}", file?.FileName);
            return ImageStorageResult.FailureResult($"Error al guardar imagen: {ex.Message}");
        }
    }

    public async Task<byte[]?> GetImageBytesAsync(Guid fileId)
    {
        try
        {
            var file = await _fileRepository.GetByIdAsync(fileId);
            return file?.FileData;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error al obtener imagen con ID: {FileId}", fileId);
            return null;
        }
    }

    public async Task<byte[]> ConvertToByteArrayAsync(IFormFile file)
    {
        using var memoryStream = new MemoryStream();
        await file.CopyToAsync(memoryStream);
        return memoryStream.ToArray();
    }
}