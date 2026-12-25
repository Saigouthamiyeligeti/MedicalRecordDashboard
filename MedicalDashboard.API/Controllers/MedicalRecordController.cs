using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using MedicalDashboard.API.Data;
using MedicalDashboard.API.DTOs;
using MedicalDashboard.API.Models;

namespace MedicalDashboard.API.Controllers
{
    [ApiController]
    [Route("api/medical-records")]
    public class MedicalRecordController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly IWebHostEnvironment _env;

        public MedicalRecordController(AppDbContext context, IWebHostEnvironment env)
        {
            _context = context;
            _env = env;
        }

        // ================= Helper: Get current user ID from session =================
        private int? GetUserId() => HttpContext.Session.GetInt32("UserId");

        // ================= GET ALL USER RECORDS =================
        [HttpGet]
        public IActionResult GetMyRecords()
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized("Please login");

            var records = _context.MedicalRecords
                .Where(r => r.UserId == userId.Value)
                .OrderByDescending(r => r.CreatedAt)
                .Select(r => new
                {
                    r.Id,
                    r.FileName,
                    r.FileType,
                    r.FileUrl,
                    r.CreatedAt
                })
                .ToList();

            return Ok(records);
        }

        // ================= UPLOAD NEW FILE =================
        [HttpPost]
        public async Task<IActionResult> UploadRecord([FromForm] MedicalRecordDto dto)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized("Please login");

            if (dto.File == null || dto.File.Length == 0)
                return BadRequest("No file uploaded");

            // Save file to server
            var uploadsFolder = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads");
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.File.FileName)}";
            var filePath = Path.Combine(uploadsFolder, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);
            await dto.File.CopyToAsync(stream);

            // Save record in database
            var record = new MedicalRecord
            {
                UserId = userId.Value,
                FileType = dto.FileType,
                FileName = dto.FileName,
                FileUrl = $"/uploads/{fileName}",
                CreatedAt = DateTime.UtcNow
            };

            _context.MedicalRecords.Add(record);
            await _context.SaveChangesAsync();

            return Ok(new { message = "File uploaded successfully", record.FileUrl });
        }

        // ================= DELETE FILE =================
        [HttpDelete("{id}")]
        public IActionResult DeleteRecord(int id)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized("Please login");

            var record = _context.MedicalRecords.FirstOrDefault(r => r.Id == id && r.UserId == userId.Value);
            if (record == null) return NotFound("Record not found");

            // Delete file from server
            var filePath = Path.Combine(_env.WebRootPath ?? "wwwroot", record.FileUrl.TrimStart('/').Replace("/", "\\"));
            if (System.IO.File.Exists(filePath))
            {
                System.IO.File.Delete(filePath);
            }

            _context.MedicalRecords.Remove(record);
            _context.SaveChanges();

            return Ok(new { message = "File deleted successfully" });
        }
    }
}



//using Microsoft.AspNetCore.Mvc;
//using MedicalDashboard.API.Data;
//using MedicalDashboard.API.DTOs;
//using MedicalDashboard.API.Models;

//[ApiController]
//[Route("api/medical-records")]
//public class MedicalRecordController : ControllerBase
//{
//    private readonly AppDbContext _context;
//    private readonly IWebHostEnvironment _env;

//    public MedicalRecordController(AppDbContext context, IWebHostEnvironment env)
//    {
//        _context = context;
//        _env = env;
//    }

//    private int? GetUserId() => HttpContext.Session.GetInt32("UserId");

//    // ================= GET User Records =================
//    [HttpGet]
//    public IActionResult GetMyRecords()
//    {
//        var userId = GetUserId();
//        if (userId == null) return Unauthorized("Please login");

//        var records = _context.MedicalRecords
//            .Where(r => r.UserId == userId.Value)
//            .ToList();

//        return Ok(records);
//    }

//    // ================= UPLOAD NEW FILE =================
//    [HttpPost]
//    public async Task<IActionResult> UploadRecord([FromForm] MedicalRecordDto dto)
//    {
//        var userId = GetUserId();
//        if (userId == null) return Unauthorized("Please login");

//        if (dto.File == null || dto.File.Length == 0)
//            return BadRequest("No file uploaded");

//        // Save file to server
//        var uploadsFolder = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads");
//        if (!Directory.Exists(uploadsFolder))
//            Directory.CreateDirectory(uploadsFolder);

//        var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.File.FileName)}";
//        var filePath = Path.Combine(uploadsFolder, fileName);

//        using var stream = new FileStream(filePath, FileMode.Create);
//        await dto.File.CopyToAsync(stream);

//        // Save record in database
//        var record = new MedicalRecord
//        {
//            UserId = userId.Value,
//            FileType = dto.FileType,
//            FileName = dto.FileName,
//            FileUrl = $"/uploads/{fileName}"
//        };

//        _context.MedicalRecords.Add(record);
//        await _context.SaveChangesAsync();

//        return Ok(new { message = "File uploaded successfully", record.FileUrl });
//    }
//}





//using MedicalDashboard.API.Data;
//using MedicalDashboard.API.DTOs;
//using MedicalDashboard.API.Models;
//using Microsoft.AspNetCore.Mvc;

//[ApiController]
//[Route("api/medical-records")]
//public class MedicalRecordController : ControllerBase
//{
//    private readonly AppDbContext _context;

//    public MedicalRecordController(AppDbContext context)
//    {
//        _context = context;
//    }

//    private int? GetUserId() => HttpContext.Session.GetInt32("UserId");

//    [HttpGet]
//    public IActionResult GetMyRecords()
//    {
//        var userId = GetUserId();
//        if (userId == null) return Unauthorized("Please login");

//        var records = _context.MedicalRecords
//            .Where(r => r.UserId == userId.Value)
//            .ToList();

//        return Ok(records);
//    }

//    [HttpPost]
//    public IActionResult Create(MedicalRecordDto dto)
//    {
//        var userId = GetUserId();
//        if (userId == null) return Unauthorized("Please login");

//        var record = new MedicalRecord
//        {
//            UserId = userId.Value,
//            RecordType = dto.RecordType,
//            Description = dto.Description,
//            CreatedAt = DateTime.UtcNow
//        };

//        _context.MedicalRecords.Add(record);
//        _context.SaveChanges();

//        return Ok(record);
//    }
//}


//using MedicalDashboard.API.Data;
//using MedicalDashboard.API.DTOs;
//using MedicalDashboard.API.Models;
//using Microsoft.AspNetCore.Authorization;
//using Microsoft.AspNetCore.Mvc;
//using System.Security.Claims;

//namespace MedicalDashboard.API.Controllers
//{
//    [Authorize]
//    [ApiController]
//    [Route("api/medical-records")]
//    public class MedicalRecordController : ControllerBase
//    {
//        private readonly AppDbContext _context;

//        public MedicalRecordController(AppDbContext context)
//        {
//            _context = context;
//        }

//        [HttpPost]
//        public async Task<IActionResult> Create(MedicalRecordDto dto)
//        {
//            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

//            var record = new MedicalRecord
//            {
//                UserId = userId,
//                RecordType = dto.RecordType,
//                Description = dto.Description
//            };

//            _context.MedicalRecords.Add(record);
//            await _context.SaveChangesAsync();

//            return Ok(record);
//        }

//        [HttpGet]
//        public IActionResult GetMyRecords()
//        {
//            var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier));

//            var records = _context.MedicalRecords
//                .Where(r => r.UserId == userId)
//                .ToList();

//            return Ok(records);
//        }
//    }

//}
