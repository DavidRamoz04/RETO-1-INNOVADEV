using Application.Common.Models;
using Application.Repositories;
using Application.Services;
using MediatR;

namespace Application.UseCases.File.Commands.Handlers;

internal class UploadFileHandler(
    IFileRepository fileRepository,
    IFileValidationService fileValidationService,
    IImageStorageService imageStorageService)
    : IRequestHandler<UploadFileCommand, ApiResponse<FileDto>>
{
    private readonly IFileRepository _fileRepository = fileRepository ?? throw new ArgumentNullException(nameof(fileRepository));
    private readonly IFileValidationService _fileValidationService = fileValidationService ?? throw new ArgumentNullException(nameof(fileValidationService));
    private readonly IImageStorageService _imageStorageService = imageStorageService ?? throw new ArgumentNullException(nameof(imageStorageService));

    public async Task<ApiResponse<FileDto>> Handle(UploadFileCommand request, CancellationToken cancellationToken)
    {
        // Validar que se haya proporcionado un archivo
        if (request.File == null || request.File.Length == 0)
            return ApiResponse<FileDto>.BadRequest("No se ha proporcionado un archivo válido");

        // Validar RelatedType
        if (request.RelatedType != "Announcement" && request.RelatedType != "Message")
            return ApiResponse<FileDto>.BadRequest("El tipo relacionado debe ser 'Announcement' o 'Message'");

        // Determinar el tipo de validación
        var validationType = request.ValidationType.ToLower() switch
        {
            "image" => FileValidationType.Image,
            "document" => FileValidationType.Document,
            _ => FileValidationType.All
        };

        // Validar el archivo
        var validation = await _fileValidationService.ValidateFileAsync(request.File, validationType);
        if (!validation.IsValid)
            return ApiResponse<FileDto>.BadRequest(validation.ErrorMessage ?? "El archivo no es válido");

        // Guardar el archivo en la base de datos
        var storageResult = await _imageStorageService.SaveImageAsync(request.File);
        if (!storageResult.Success)
            return ApiResponse<FileDto>.BadRequest(storageResult.ErrorMessage ?? "Error al guardar el archivo");

        // Generar URL para acceder al archivo
        var fileUrl = $"/api/Files/Download/{Guid.NewGuid()}";

        // Crear la entidad File con los datos del archivo
        var file = new Domain.Entities.File(
            validation.FileName ?? request.File.FileName,
            fileUrl,
            validation.ContentType ?? request.File.ContentType,
            validation.FileSize,
            request.RelatedType,
            request.RelatedId,
            storageResult.ImageData  // Guardar el archivo en la BD
        );

        var created = await _fileRepository.AddAsync(file);

        var dto = new FileDto
        {
            Id = created.Id,
            FileName = created.FileName,
            FileUrl = created.FileUrl,
            UploadedAt = created.UploadedAt,
            RelatedType = created.RelatedType,
            RelatedId = created.RelatedId
        };

        return ApiResponse<FileDto>.SuccessResponse(dto, "Archivo subido exitosamente");
    }
}