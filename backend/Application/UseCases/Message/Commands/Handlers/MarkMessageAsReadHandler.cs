using Application.Common.Models;
using Application.Repositories;
using MediatR;

namespace Application.UseCases.Message.Commands.Handlers;

internal class MarkMessageAsReadHandler(IMessageRepository repository)
    : IRequestHandler<MarkMessageAsReadCommand, ApiResponse<bool>>
{
    private readonly IMessageRepository _repository = repository ?? throw new ArgumentNullException(nameof(repository));

    public async Task<ApiResponse<bool>> Handle(MarkMessageAsReadCommand request, CancellationToken cancellationToken)
    {
        var message = await _repository.GetByIdAsync(request.MessageId);
        if (message == null)
            return ApiResponse<bool>.NotFound("Mensaje no encontrado");

        if (message.ReceiverId != request.UserId)
            return ApiResponse<bool>.Unauthorized("No tiene permiso para marcar este mensaje como leído");

        if (message.IsRead)
            return ApiResponse<bool>.SuccessResponse(true, "El mensaje ya estaba marcado como leído");

        message.MarkAsRead();
        await _repository.UpdateAsync(message);

        return ApiResponse<bool>.SuccessResponse(true, "Mensaje marcado como leído exitosamente");
    }
}