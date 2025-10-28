using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Message.Commands.Handlers;

internal class SendMessageHandler(
    IMessageRepository repository,
    IUserRepository userRepository)
    : IRequestHandler<SendMessageCommand, ApiResponse<MessageDto>>
{
    private readonly IMessageRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));
    private readonly IUserRepository _userRepository = userRepository ?? throw new ArgumentNullException(nameof(userRepository));

    public async Task<ApiResponse<MessageDto>> Handle(SendMessageCommand request, CancellationToken cancellationToken)
    {
        var sender = await _userRepository.GetByIdAsync(request.SenderId);
        if (sender == null)
            return ApiResponse<MessageDto>.NotFound("Remitente no encontrado");

        var receiver = await _userRepository.GetByIdAsync(request.ReceiverId);
        if (receiver == null)
            return ApiResponse<MessageDto>.NotFound("Destinatario no encontrado");

        var message = new Domain.Entities.Message(request.SenderId, request.ReceiverId, request.Subject, request.Body);
        var created = await _repository.AddAsync(message);

        var dto = new MessageDto
        {
            Id = created.Id,
            SenderId = created.SenderId,
            SenderName = sender.FullName,
            ReceiverId = created.ReceiverId,
            ReceiverName = receiver.FullName,
            Subject = created.Subject,
            Body = created.Body,
            SentAt = created.SentAt,
            IsRead = created.IsRead
        };

        return ApiResponse<MessageDto>.SuccessResponse(dto, "Mensaje enviado exitosamente");
    }
}