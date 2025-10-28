using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Announcements.Queries.Handlers;

internal class GetActiveAnnouncementsHandler(
    IAnnouncementRepository repository,
    IUserRepository userRepository,
    IReadConfirmationRepository readConfirmationRepository)
    : IRequestHandler<GetActiveAnnouncementsQuery, ApiResponse<IEnumerable<AnnouncementDto>>>
{
    private readonly IAnnouncementRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));
    private readonly IUserRepository _userRepository = userRepository ?? throw new ArgumentNullException(nameof(userRepository));
    private readonly IReadConfirmationRepository _readConfirmationRepository = readConfirmationRepository ?? throw new ArgumentNullException(nameof(readConfirmationRepository));

    public async Task<ApiResponse<IEnumerable<AnnouncementDto>>> Handle(GetActiveAnnouncementsQuery request, CancellationToken cancellationToken)
    {
        var user = await _userRepository.GetByIdAsync(request.UserId);
        if (user == null)
            return ApiResponse<IEnumerable<AnnouncementDto>>.NotFound("Usuario no encontrado");

        var announcements = await _repository.GetActiveAnnouncementsForUserAsync(user);
        
        var dtos = new List<AnnouncementDto>();
        foreach (var announcement in announcements)
        {
            var hasRead = await _readConfirmationRepository.HasUserReadAnnouncementAsync(announcement.Id, request.UserId);
            
            dtos.Add(new AnnouncementDto
            {
                Id = announcement.Id,
                Title = announcement.Title,
                Content = announcement.Content,
                PublishedAt = announcement.PublishedAt,
                PublishedById = announcement.PublishedById,
                PublishedByName = announcement.PublishedBy?.FullName ?? "",
                TargetType = announcement.TargetType,
                TargetTower = announcement.TargetTower,
                TargetApartment = announcement.TargetApartment,
                IsActive = announcement.IsActive,
                HasRead = hasRead
            });
        }

        return ApiResponse<IEnumerable<AnnouncementDto>>.SuccessResponse(dtos);
    }
}