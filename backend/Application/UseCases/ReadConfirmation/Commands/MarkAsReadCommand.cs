using Application.Common.Models;
using MediatR;

namespace Application.UseCases.ReadConfirmation.Commands;

public record MarkAsReadCommand() : IRequest<ApiResponse<bool>>
{
    public Guid AnnouncementId { get; init; }
    public Guid UserId { get; init; }
}