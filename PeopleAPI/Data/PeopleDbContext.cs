using Microsoft.EntityFrameworkCore;
using PeopleAPI.People;

namespace PeopleAPI.Data
{
    public class PeopleDbContext : DbContext
    {
        public PeopleDbContext(DbContextOptions<PeopleDbContext> options) : base(options) { }

        public DbSet<Person> People { get; set; }
    }
}
