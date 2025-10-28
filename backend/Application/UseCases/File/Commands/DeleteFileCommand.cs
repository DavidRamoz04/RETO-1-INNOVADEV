using Application.Common.Models;
using MediatR;

namespace Application.UseCases.File.Commands;

public record DeleteFileCommand() : IRequest<ApiResponse<bool>>
{
    public Guid FileId { get; init; }
}