using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Domain.Entities;

namespace Application.Repositories
{
    public interface IUserRepository
    {
        Task<User?> GetByIdAsync(Guid id);
        Task<User?> GetByEmailAsync(string email);
        Task<IEnumerable<User>> GetAllAsync();
        Task<User> AddAsync(User user);
        Task UpdateAsync(User user);
        Task DeleteAsync(Guid id);
        Task<bool> ExistsAsync(Guid id);
        Task<bool> ExistsByEmailAsync(string email);

        Task<IEnumerable<User>> GetByRoleAsync(Guid roleId);
        Task<IEnumerable<User>> GetActiveUsersAsync();
        Task<IEnumerable<User>> GetByTowerAsync(string tower);
        Task<IEnumerable<User>> GetByApartmentAsync(string tower, string apartment);
        Task<IEnumerable<User>> GetResidentsAsync(); 
        Task<IEnumerable<User>> GetAdministratorsAsync(); 
    }
}
