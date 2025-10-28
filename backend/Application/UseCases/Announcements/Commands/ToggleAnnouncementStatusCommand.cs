using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Announcements.Commands;

public record ToggleAnnouncementStatusCommand() : IRequest<ApiResponse<bool>>
{
    public Guid AnnouncementId { get; init; }
    public Guid ModifiedById { get; init; }
}