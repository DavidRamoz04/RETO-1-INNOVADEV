using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Message.Commands;

public record SendMessageCommand() : IRequest<ApiResponse<MessageDto>>
{
    public Guid SenderId { get; init; }
    public Guid ReceiverId { get; init; }
    public string Subject { get; init; } = string.Empty;
    public string Body { get; init; } = string.Empty;
}