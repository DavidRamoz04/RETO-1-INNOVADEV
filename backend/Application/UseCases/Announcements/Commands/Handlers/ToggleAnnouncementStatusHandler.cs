using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Announcements.Commands.Handlers;

internal class ToggleAnnouncementStatusHandler(IAnnouncementRepository repository)
    : IRequestHandler<ToggleAnnouncementStatusCommand, ApiResponse<bool>>
{
    private readonly IAnnouncementRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<bool>> Handle(ToggleAnnouncementStatusCommand request, CancellationToken cancellationToken)
    {
        var success = await _repository.ToggleActiveStatusAsync(request.AnnouncementId, request.ModifiedById);
        
        if (!success)
            return ApiResponse<bool>.NotFound("Anuncio no encontrado");

        return ApiResponse<bool>.SuccessResponse(true, "Estado del anuncio actualizado exitosamente");
    }
}