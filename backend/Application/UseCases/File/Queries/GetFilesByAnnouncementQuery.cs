using Application.Common.Models;
using MediatR;

namespace Application.UseCases.File.Queries;

public record GetFilesByAnnouncementQuery() : IRequest<ApiResponse<IEnumerable<FileDto>>>
{
    public Guid AnnouncementId { get; init; }
}