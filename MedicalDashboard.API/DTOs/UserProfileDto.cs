namespace MedicalDashboard.API.DTOs
{
    public class UserProfileDto
    {
        public string FullName { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string? Gender { get; set; }
        public string? PhoneNumber { get; set; }
        public IFormFile? ProfileImage { get; set; } // for uploading new image
    }

}
