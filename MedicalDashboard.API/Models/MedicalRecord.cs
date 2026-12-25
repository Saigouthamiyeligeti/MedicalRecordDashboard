namespace MedicalDashboard.API.Models
{
    public class MedicalRecord
    {
        public int Id { get; set; }
        public int UserId { get; set; }           // Who uploaded it
        public string FileType { get; set; }      // Lab Report, Prescription, etc.
        public string FileName { get; set; }      // Name of the file
        public string FileUrl { get; set; }       // Path to uploaded file
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        // Navigation property (optional)
        public User? User { get; set; }
    }


}
