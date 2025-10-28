using Application.Common.Models;
using MediatR;

namespace Application.UseCases.File.Queries;

public record GetFileDownloadQuery() : IRequest<ApiResponse<FileDownloadDto>>
{
    public Guid FileId { get; init; }
}

public class FileDownloadDto
{
    public byte[] FileData { get; set; } = Array.Empty<byte>();
    public string FileName { get; set; } = string.Empty;
    public string ContentType { get; set; } = string.Empty;
    public long FileSize { get; set; }
}