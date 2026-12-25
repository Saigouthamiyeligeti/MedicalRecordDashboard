namespace MedicalDashboard.API.DTOs
{
    public class MedicalRecordDto
    {
        public string FileType { get; set; } = string.Empty; // Dropdown value
        public string FileName { get; set; } = string.Empty; // User input
        public IFormFile File { get; set; } = default!;      // PDF or image
    }

}
