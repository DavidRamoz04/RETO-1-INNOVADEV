using Application.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.UseCases.File.Commands;

public record UploadMultipleFilesCommand() : IRequest<ApiResponse<IEnumerable<FileDto>>>
{
    public IEnumerable<IFormFile> Files { get; init; } = new List<IFormFile>();
    public string RelatedType { get; init; } = string.Empty;
    public Guid RelatedId { get; init; }
    public string ValidationType { get; init; } = "All";
}