using Microsoft.EntityFrameworkCore;
using StudentAttendanceAPI.Models;

namespace StudentAttendanceAPI.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        public DbSet<Student> Students { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Seed data
            modelBuilder.Entity<Student>().HasData(
                new Student { Id = 1, FullName = "Jan Kowalski", Email = "jan.kowalski@example.com", IsPresent = true },
                new Student { Id = 2, FullName = "Anna Nowak", Email = "anna.nowak@example.com", IsPresent = false },
                new Student { Id = 3, FullName = "Piotr Wiśniewski", Email = "piotr.wisniewski@example.com", IsPresent = true }
            );
        }
    }
}
