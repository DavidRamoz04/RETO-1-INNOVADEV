using Application.Common.Models;
using Application.Repositories;
using Application.Services;
using MediatR;

namespace Application.UseCases.File.Commands.Handlers;

internal class UploadMultipleFilesHandler(
    IFileRepository fileRepository,
    IFileValidationService fileValidationService,
    IImageStorageService imageStorageService)
    : IRequestHandler<UploadMultipleFilesCommand, ApiResponse<IEnumerable<FileDto>>>
{
    private readonly IFileRepository _fileRepository = fileRepository ?? throw new ArgumentNullException(nameof(fileRepository));
    private readonly IFileValidationService _fileValidationService = fileValidationService ?? throw new ArgumentNullException(nameof(fileValidationService));
    private readonly IImageStorageService _imageStorageService = imageStorageService ?? throw new ArgumentNullException(nameof(imageStorageService));

    public async Task<ApiResponse<IEnumerable<FileDto>>> Handle(UploadMultipleFilesCommand request, CancellationToken cancellationToken)
    {
        // Validar que se hayan proporcionado archivos
        if (request.Files == null || !request.Files.Any())
            return ApiResponse<IEnumerable<FileDto>>.BadRequest("No se han proporcionado archivos");

        // Validar RelatedType
        if (request.RelatedType != "Announcement" && request.RelatedType != "Message")
            return ApiResponse<IEnumerable<FileDto>>.BadRequest("El tipo relacionado debe ser 'Announcement' o 'Message'");

        // Determinar el tipo de validación
        var validationType = request.ValidationType.ToLower() switch
        {
            "image" => FileValidationType.Image,
            "document" => FileValidationType.Document,
            _ => FileValidationType.All
        };

        var uploadedFiles = new List<FileDto>();
        var errors = new List<string>();

        foreach (var file in request.Files)
        {
            try
            {
                // Validar el archivo
                var validation = await _fileValidationService.ValidateFileAsync(file, validationType);
                if (!validation.IsValid)
                {
                    errors.Add($"{file.FileName}: {validation.ErrorMessage}");
                    continue;
                }

                // Guardar el archivo en la base de datos
                var storageResult = await _imageStorageService.SaveImageAsync(file);
                if (!storageResult.Success)
                {
                    errors.Add($"{file.FileName}: {storageResult.ErrorMessage}");
                    continue;
                }

                // Generar URL para acceder al archivo
                var fileUrl = $"/api/Files/Download/{Guid.NewGuid()}";

                // Crear la entidad File
                var fileEntity = new Domain.Entities.File(
                    validation.FileName ?? file.FileName,
                    fileUrl,
                    validation.ContentType ?? file.ContentType,
                    validation.FileSize,
                    request.RelatedType,
                    request.RelatedId,
                    storageResult.ImageData
                );

                var created = await _fileRepository.AddAsync(fileEntity);

                uploadedFiles.Add(new FileDto
                {
                    Id = created.Id,
                    FileName = created.FileName,
                    FileUrl = created.FileUrl,
                    UploadedAt = created.UploadedAt,
                    RelatedType = created.RelatedType,
                    RelatedId = created.RelatedId
                });
            }
            catch (Exception ex)
            {
                errors.Add($"{file.FileName}: {ex.Message}");
            }
        }

        if (!uploadedFiles.Any() && errors.Any())
            return ApiResponse<IEnumerable<FileDto>>.BadRequest($"No se pudo subir ningún archivo. Errores: {string.Join(", ", errors)}");

        var message = uploadedFiles.Any() 
            ? $"{uploadedFiles.Count} archivo(s) subido(s) exitosamente" + (errors.Any() ? $". {errors.Count} archivo(s) fallaron" : "")
            : "No se subió ningún archivo";

        return ApiResponse<IEnumerable<FileDto>>.SuccessResponse(uploadedFiles, message);
    }
}