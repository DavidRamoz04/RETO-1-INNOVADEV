using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Announcements.Queries;

public record GetAnnouncementByIdQuery() : IRequest<ApiResponse<AnnouncementDto>>
{
    public Guid AnnouncementId { get; init; }
}