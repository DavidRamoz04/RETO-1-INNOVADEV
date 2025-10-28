using Application.Common.Models;
using MediatR;

namespace Application.UseCases.Message.Queries;

public record GetConversationQuery() : IRequest<ApiResponse<IEnumerable<MessageDto>>>
{
    public Guid User1Id { get; init; }
    public Guid User2Id { get; init; }
}