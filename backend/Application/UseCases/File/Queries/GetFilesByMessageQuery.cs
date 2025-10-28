using Application.Common.Models;
using MediatR;

namespace Application.UseCases.File.Queries;

public record GetFilesByMessageQuery() : IRequest<ApiResponse<IEnumerable<FileDto>>>
{
    public Guid MessageId { get; init; }
}