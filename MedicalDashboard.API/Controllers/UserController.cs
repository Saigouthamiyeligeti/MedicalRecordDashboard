using Microsoft.AspNetCore.Mvc;
using MedicalDashboard.API.Data;
using MedicalDashboard.API.DTOs;

[ApiController]
[Route("api/user")]
public class UserController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly IWebHostEnvironment _env;

    public UserController(AppDbContext context, IWebHostEnvironment env)
    {
        _context = context;
        _env = env;
    }

    private int? GetUserId() => HttpContext.Session.GetInt32("UserId");

    // ================= GET PROFILE =================
    [HttpGet("profile")]
    public IActionResult GetProfile()
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized("Please login");

        var user = _context.Users.Find(userId.Value);

        if (user == null) return NotFound("User not found");

        return Ok(new UserProfileResponseDto
        {
            FullName = user.FullName,
            Email = user.Email,
            Gender = user.Gender,
            PhoneNumber = user.PhoneNumber,
            ProfileImageUrl = user.ProfileImageUrl
        });
    }

    // ================= UPDATE PROFILE =================
    [HttpPost("profile")]
    public async Task<IActionResult> UpdateProfile([FromForm] UserProfileDto dto)
    {
        var userId = GetUserId();
        if (userId == null) return Unauthorized("Please login");

        var user = _context.Users.Find(userId.Value);
        if (user == null) return NotFound("User not found");

        // Update basic fields
        //user.FullName = dto.FullName;
        //user.Email = dto.Email;
        user.Gender = dto.Gender;
        user.PhoneNumber = dto.PhoneNumber;

        // Handle profile image upload
        if (dto.ProfileImage != null && dto.ProfileImage.Length > 0)
        {
            var uploadsFolder = Path.Combine(_env.WebRootPath ?? "wwwroot", "uploads");
            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            var fileName = $"{Guid.NewGuid()}{Path.GetExtension(dto.ProfileImage.FileName)}";
            var filePath = Path.Combine(uploadsFolder, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);
            await dto.ProfileImage.CopyToAsync(stream);

            user.ProfileImageUrl = $"/uploads/{fileName}";
        }

        _context.Users.Update(user);
        await _context.SaveChangesAsync();

        return Ok(new { message = "Profile updated successfully", ProfileImageUrl = user.ProfileImageUrl });
    }
}
