using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Announcements.Commands;

public record CreateAnnouncementCommand() : IRequest<ApiResponse<AnnouncementDto>>
{
    public string Title { get; init; } = string.Empty;
    public string Content { get; init; } = string.Empty;
    public Guid PublishedById { get; init; }
    public string TargetType { get; init; } = "All";
    public string? TargetTower { get; init; }
    public string? TargetApartment { get; init; }
    public DateTime? VisibleUntil { get; init; }
}