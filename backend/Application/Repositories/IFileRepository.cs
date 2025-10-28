using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domain.Entities;
using DomainFile = Domain.Entities.File;

namespace Application.Repositories;

public interface IFileRepository
{
    Task<DomainFile?> GetByIdAsync(Guid id);
    Task<DomainFile> AddAsync(DomainFile file);
    Task DeleteAsync(Guid id);
    Task<IEnumerable<DomainFile>> GetFilesByAnnouncementAsync(Guid announcementId);
    Task<IEnumerable<DomainFile>> GetFilesByMessageAsync(Guid messageId);
}
