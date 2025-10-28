using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.File.Queries.Handlers;

internal class GetFileDownloadHandler(IFileRepository repository)
    : IRequestHandler<GetFileDownloadQuery, ApiResponse<FileDownloadDto>>
{
    private readonly IFileRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<FileDownloadDto>> Handle(GetFileDownloadQuery request, CancellationToken cancellationToken)
    {
        var file = await _repository.GetByIdAsync(request.FileId);
        if (file == null)
            return ApiResponse<FileDownloadDto>.NotFound("Archivo no encontrado");

        if (file.FileData == null || file.FileData.Length == 0)
            return ApiResponse<FileDownloadDto>.NotFound("El archivo no tiene datos almacenados");

        var dto = new FileDownloadDto
        {
            FileData = file.FileData,
            FileName = file.FileName,
            ContentType = file.ContentType,
            FileSize = file.FileSize
        };

        return ApiResponse<FileDownloadDto>.SuccessResponse(dto);
    }
}