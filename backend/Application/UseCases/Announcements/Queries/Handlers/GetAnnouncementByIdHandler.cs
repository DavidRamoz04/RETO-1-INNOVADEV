using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Announcements.Queries.Handlers;

internal class GetAnnouncementByIdHandler(IAnnouncementRepository repository)
    : IRequestHandler<GetAnnouncementByIdQuery, ApiResponse<AnnouncementDto>>
{
    private readonly IAnnouncementRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<AnnouncementDto>> Handle(GetAnnouncementByIdQuery request, CancellationToken cancellationToken)
    {
        var announcement = await _repository.GetByIdAsync(request.AnnouncementId);
        if (announcement == null)
            return ApiResponse<AnnouncementDto>.NotFound("Anuncio no encontrado");

        var dto = new AnnouncementDto
        {
            Id = announcement.Id,
            Title = announcement.Title,
            Content = announcement.Content,
            PublishedAt = announcement.PublishedAt,
            PublishedById = announcement.PublishedById,
            PublishedByName = announcement.PublishedBy?.FullName ?? "",
            ModifiedAt = announcement.ModifiedAt,
            ModifiedById = announcement.ModifiedById,
            ModifiedByName = announcement.ModifiedBy?.FullName ?? "",
            TargetType = announcement.TargetType,
            TargetTower = announcement.TargetTower,
            TargetApartment = announcement.TargetApartment,
            IsActive = announcement.IsActive
        };

        return ApiResponse<AnnouncementDto>.SuccessResponse(dto);
    }
}