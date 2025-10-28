using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.File.Commands.Handlers;

internal class DeleteFileHandler(IFileRepository repository)
    : IRequestHandler<DeleteFileCommand, ApiResponse<bool>>
{
    private readonly IFileRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<bool>> Handle(DeleteFileCommand request, CancellationToken cancellationToken)
    {
        // Verificar que el archivo existe
        var file = await _repository.GetByIdAsync(request.FileId);
        if (file == null)
            return ApiResponse<bool>.NotFound("Archivo no encontrado");

        // Eliminar el archivo
        await _repository.DeleteAsync(request.FileId);

        return ApiResponse<bool>.SuccessResponse(true, "Archivo eliminado exitosamente");
    }
}