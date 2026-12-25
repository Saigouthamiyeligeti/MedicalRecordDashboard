namespace MedicalDashboard.API.Models
{
    public class User
    {
        public int Id { get; set; }
        public required string FullName { get; set; }
        public required string Email { get; set; }
        public string? Gender { get; set; }       // optional
        public string? PhoneNumber { get; set; }  // optional
        public string? ProfileImageUrl { get; set; } // optional, stores image path
        public string PasswordHash { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }


}
