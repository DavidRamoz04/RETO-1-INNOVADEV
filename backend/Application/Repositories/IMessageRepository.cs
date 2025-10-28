using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domain.Entities;

namespace Application.Repositories
{
    public interface IMessageRepository
    {
        Task<Message?> GetByIdAsync(Guid id);
        Task<Message> AddAsync(Message message);
        Task UpdateAsync(Message message);
        Task<IEnumerable<Message>> GetConversationAsync(Guid user1Id, Guid user2Id);
        Task<int> GetUnreadMessageCountAsync(Guid userId);
    }
}
