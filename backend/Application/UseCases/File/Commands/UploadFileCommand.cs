using Application.Common.Models;
using MediatR;
using Microsoft.AspNetCore.Http;

namespace Application.UseCases.File.Commands;

public record UploadFileCommand() : IRequest<ApiResponse<FileDto>>
{
    public IFormFile File { get; init; } = null!;
    public string RelatedType { get; init; } = string.Empty;
    public Guid RelatedId { get; init; }
    public string ValidationType { get; init; } = "All";
}

