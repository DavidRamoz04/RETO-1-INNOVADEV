using Domain.Common;

namespace Domain.Entities;

public class Role : BaseEntity
{
    public string Name { get; private set; } = string.Empty;

    // Navigation properties
    public virtual ICollection<User> Users { get; private set; } = new List<User>();

    private Role() { }

    public Role(string name)
    {
        Name = name ?? throw new ArgumentNullException(nameof(name));
    }

    public void UpdateName(string name)
    {
        Name = name ?? throw new ArgumentNullException(nameof(name));
    }
}