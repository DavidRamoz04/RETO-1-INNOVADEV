using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domain.Entities;

namespace Application.Repositories
{
    public interface IReadConfirmationRepository
    {
        Task<bool> HasUserReadAnnouncementAsync(Guid announcementId, Guid userId);
        Task<ReadConfirmation> MarkAsReadAsync(Guid announcementId, Guid userId);
    }
}
