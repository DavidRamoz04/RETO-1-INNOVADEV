using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Message.Commands;

public record MarkMessageAsReadCommand() : IRequest<ApiResponse<bool>>
{
    public Guid MessageId { get; init; }
    public Guid UserId { get; init; }
}