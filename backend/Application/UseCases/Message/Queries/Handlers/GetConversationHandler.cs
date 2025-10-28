using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Message.Queries.Handlers;

internal class GetConversationHandler(IMessageRepository repository)
    : IRequestHandler<GetConversationQuery, ApiResponse<IEnumerable<MessageDto>>>
{
    private readonly IMessageRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<IEnumerable<MessageDto>>> Handle(GetConversationQuery request, CancellationToken cancellationToken)
    {
        var messages = await _repository.GetConversationAsync(request.User1Id, request.User2Id);

        var dtos = messages.Select(m => new MessageDto
        {
            Id = m.Id,
            SenderId = m.SenderId,
            SenderName = m.Sender?.FullName ?? "",
            ReceiverId = m.ReceiverId,
            ReceiverName = m.Receiver?.FullName ?? "",
            Subject = m.Subject,
            Body = m.Body,
            SentAt = m.SentAt,
            IsRead = m.IsRead,
            ReadAt = m.ReadAt
        });

        return ApiResponse<IEnumerable<MessageDto>>.SuccessResponse(dtos);
    }
}