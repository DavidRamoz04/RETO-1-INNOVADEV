using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Announcements.Commands.Handlers;

internal class UpdateAnnouncementHandler(IAnnouncementRepository repository)
    : IRequestHandler<UpdateAnnouncementCommand, ApiResponse<AnnouncementDto>>
{
    private readonly IAnnouncementRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<AnnouncementDto>> Handle(UpdateAnnouncementCommand request, CancellationToken cancellationToken)
    {
        var announcement = await _repository.GetByIdAsync(request.AnnouncementId);
        if (announcement == null)
            return ApiResponse<AnnouncementDto>.NotFound("Anuncio no encontrado");

        announcement.UpdateContent(request.Title, request.Content, request.ModifiedById);
        await _repository.UpdateAsync(announcement);

        var dto = new AnnouncementDto
        {
            Id = announcement.Id,
            Title = announcement.Title,
            Content = announcement.Content,
            PublishedAt = announcement.PublishedAt,
            PublishedById = announcement.PublishedById,
            ModifiedAt = announcement.ModifiedAt,
            ModifiedById = announcement.ModifiedById,
            TargetType = announcement.TargetType,
            TargetTower = announcement.TargetTower,
            TargetApartment = announcement.TargetApartment,
            IsActive = announcement.IsActive
        };

        return ApiResponse<AnnouncementDto>.SuccessResponse(dto, "Anuncio actualizado exitosamente");
    }
}