using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domain.Entities;

namespace Application.Repositories;

public interface IAnnouncementRepository
{
    // Operaciones CRUD básicas
    Task<Announcement?> GetByIdAsync(Guid id);
    Task<IEnumerable<Announcement>> GetAllAsync();
    Task<Announcement> AddAsync(Announcement announcement);
    Task UpdateAsync(Announcement announcement);
    Task DeleteAsync(Guid id);
    Task<bool> ExistsAsync(Guid id);

    // HU: Como residente, quiero ver los anuncios activos que me correspondan
    Task<IEnumerable<Announcement>> GetActiveAnnouncementsForUserAsync(User user);
    Task<IEnumerable<Announcement>> GetActiveAnnouncementsAsync();
    
    // HU: Listado paginado; filtro por fecha o tipo
    Task<(IEnumerable<Announcement> announcements, int totalCount)> GetAnnouncementsPaginatedAsync(
        int page, int pageSize, DateTime? fromDate = null, DateTime? toDate = null, 
        string? targetType = null, bool? isActive = null);

    // HU: Como administrador, quiero consultar quiénes leyeron cada anuncio
    Task<Announcement?> GetAnnouncementWithReadConfirmationsAsync(Guid announcementId);
    
    // Consultas específicas por targeting
    Task<IEnumerable<Announcement>> GetAnnouncementsByTargetTypeAsync(string targetType);
    Task<IEnumerable<Announcement>> GetAnnouncementsByTowerAsync(string tower);
    Task<IEnumerable<Announcement>> GetAnnouncementsByApartmentAsync(string tower, string apartment);
    
    // Consultas por publicador
    Task<IEnumerable<Announcement>> GetAnnouncementsByPublisherAsync(Guid publisherId);
    
    // HU: Como administrador, quiero editar o desactivar un anuncio publicado
    Task<bool> ToggleActiveStatusAsync(Guid announcementId, Guid modifiedById);
    
    // Estadísticas para administradores
    Task<int> GetTotalActiveAnnouncementsAsync();
    Task<int> GetTotalAnnouncementsByPublisherAsync(Guid publisherId);
}
