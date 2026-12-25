using MedicalDashboard.API.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;


namespace MedicalDashboard.API.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<MedicalRecord> MedicalRecords { get; set; }
    }

}
