using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.ReadConfirmation.Commands.Handlers;

internal class MarkAsReadHandler(
    IReadConfirmationRepository repository,
    IAnnouncementRepository announcementRepository)
    : IRequestHandler<MarkAsReadCommand, ApiResponse<bool>>
{
    private readonly IReadConfirmationRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));
    private readonly IAnnouncementRepository _announcementRepository = announcementRepository ?? throw new ArgumentNullException(nameof(announcementRepository));

    public async Task<ApiResponse<bool>> Handle(MarkAsReadCommand request, CancellationToken cancellationToken)
    {
        var announcement = await _announcementRepository.GetByIdAsync(request.AnnouncementId);
        if (announcement == null)
            return ApiResponse<bool>.NotFound("Anuncio no encontrado");

        var hasRead = await _repository.HasUserReadAnnouncementAsync(request.AnnouncementId, request.UserId);
        if (hasRead)
            return ApiResponse<bool>.SuccessResponse(true, "Ya había sido marcado como leído");

        await _repository.MarkAsReadAsync(request.AnnouncementId, request.UserId);
        return ApiResponse<bool>.SuccessResponse(true, "Anuncio marcado como leído exitosamente");
    }
}