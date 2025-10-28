using Application.Common.Models;
using Application.Repositories;
using Domain.Entities;
using MediatR;

namespace Application.UseCases.Announcements.Commands.Handlers;

internal class CreateAnnouncementHandler(
    IAnnouncementRepository repository,
    IUserRepository userRepository)
    : IRequestHandler<CreateAnnouncementCommand, ApiResponse<AnnouncementDto>>
{
    private readonly IAnnouncementRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));
    private readonly IUserRepository _userRepository = userRepository ?? throw new ArgumentNullException(nameof(userRepository));

    public async Task<ApiResponse<AnnouncementDto>> Handle(CreateAnnouncementCommand request, CancellationToken cancellationToken)
    {
        var publisher = await _userRepository.GetByIdAsync(request.PublishedById);
        if (publisher == null)
            return ApiResponse<AnnouncementDto>.NotFound("Usuario no encontrado");

        var announcement = new Announcement(
            request.Title,
            request.Content,
            request.PublishedById,
            request.TargetType,
            request.TargetTower,
            request.TargetApartment,
            request.VisibleUntil
        );

        var created = await _repository.AddAsync(announcement);

        var dto = new AnnouncementDto
        {
            Id = created.Id,
            Title = created.Title,
            Content = created.Content,
            PublishedAt = created.PublishedAt,
            PublishedById = created.PublishedById,
            PublishedByName = publisher.FullName,
            TargetType = created.TargetType,
            TargetTower = created.TargetTower,
            TargetApartment = created.TargetApartment,
            IsActive = created.IsActive
        };

        return ApiResponse<AnnouncementDto>.SuccessResponse(dto, "Anuncio creado exitosamente");
    }
}