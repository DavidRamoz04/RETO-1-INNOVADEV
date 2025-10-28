using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Announcements.Queries;

public record GetActiveAnnouncementsQuery() : IRequest<ApiResponse<IEnumerable<AnnouncementDto>>>
{
    public Guid UserId { get; init; }
}