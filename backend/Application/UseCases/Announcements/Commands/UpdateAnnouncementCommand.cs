using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Announcements.Commands;

public record UpdateAnnouncementCommand() : IRequest<ApiResponse<AnnouncementDto>>
{
    public Guid AnnouncementId { get; init; }
    public string Title { get; init; } = string.Empty;
    public string Content { get; init; } = string.Empty;
    public Guid ModifiedById { get; init; }
    public string? TargetType { get; init; }
    public string? TargetTower { get; init; }
    public string? TargetApartment { get; init; }
    public DateTime? VisibleUntil { get; init; }
}