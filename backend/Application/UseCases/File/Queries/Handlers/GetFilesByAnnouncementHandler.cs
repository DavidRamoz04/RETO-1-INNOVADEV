using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.File.Queries.Handlers;

internal class GetFilesByAnnouncementHandler(IFileRepository repository)
    : IRequestHandler<GetFilesByAnnouncementQuery, ApiResponse<IEnumerable<FileDto>>>
{
    private readonly IFileRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<IEnumerable<FileDto>>> Handle(GetFilesByAnnouncementQuery request, CancellationToken cancellationToken)
    {
        var files = await _repository.GetFilesByAnnouncementAsync(request.AnnouncementId);

        var dtos = files.Select(f => new FileDto
        {
            Id = f.Id,
            FileName = f.FileName,
            FileUrl = f.FileUrl,
            UploadedAt = f.UploadedAt,
            RelatedType = f.RelatedType,
            RelatedId = f.RelatedId
        });

        return ApiResponse<IEnumerable<FileDto>>.SuccessResponse(dtos);
    }
}