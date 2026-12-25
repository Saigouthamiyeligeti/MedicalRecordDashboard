using MedicalDashboard.API.Data;
using MedicalDashboard.API.DTOs;
using MedicalDashboard.API.Models;
using Microsoft.AspNetCore.Mvc;
using BCrypt.Net;

[ApiController]
[Route("api/auth")]
public class AuthController : ControllerBase
{
    private readonly AppDbContext _context;

    public AuthController(AppDbContext context)
    {
        _context = context;
    }

    // ================= REGISTER =================
    [HttpPost("register")]
    public IActionResult Register(RegisterDto dto)
    {
        // Check if email already exists
        if (_context.Users.Any(u => u.Email == dto.Email))
            return BadRequest("Email already exists");

        var user = new User
        {
            FullName = dto.FullName,
            Email = dto.Email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            CreatedAt = DateTime.UtcNow
        };

        _context.Users.Add(user);
        _context.SaveChanges();

        return Ok(new { message = "User registered successfully" });
    }

    // ================= LOGIN =================
    [HttpPost("login")]
    public IActionResult Login(LoginDto dto)
    {
        var user = _context.Users.FirstOrDefault(u => u.Email == dto.Email);

        if (user == null || !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return Unauthorized("Invalid credentials");

        // Store user ID in session
        HttpContext.Session.SetInt32("UserId", user.Id);

        return Ok(new { message = "Logged in successfully" });
    }

    // ================= LOGOUT =================
    [HttpPost("logout")]
    public IActionResult Logout()
    {
        HttpContext.Session.Remove("UserId");
        return Ok(new { message = "Logged out successfully" });
    }
}



//using MedicalDashboard.API.Data;
//using MedicalDashboard.API.DTOs;
//using MedicalDashboard.API.Models;
//using MedicalDashboard.API.Services;
//using Microsoft.AspNetCore.Mvc;


//namespace MedicalDashboard.API.Controllers
//{
//    [ApiController]
//    [Route("api/auth")]
//    public class AuthController : ControllerBase
//    {
//        private readonly AppDbContext _context;
//        private readonly JwtService _jwt;

//        public AuthController(AppDbContext context, JwtService jwt)
//        {
//            _context = context;
//            _jwt = jwt;
//        }

//        [HttpPost("register")]
//        public async Task<IActionResult> Register(RegisterDto dto)
//        {
//            if (_context.Users.Any(u => u.Email == dto.Email))
//                return BadRequest("Email already exists");

//            var user = new User
//            {
//                FullName = dto.FullName,
//                Email = dto.Email,
//                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password)
//            };

//            _context.Users.Add(user);
//            await _context.SaveChangesAsync();

//            return Ok("User registered successfully");
//        }

//        [HttpPost("login")]
//        public IActionResult Login(LoginDto dto)
//        {
//            var user = _context.Users.FirstOrDefault(u => u.Email == dto.Email);
//            if (user == null ||
//                !BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
//                return Unauthorized("Invalid credentials");

//            var token = _jwt.GenerateToken(user);

//            return Ok(new { token });
//        }
//    }

//}
