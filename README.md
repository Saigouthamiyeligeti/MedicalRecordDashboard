# Medical Record Dashboard – Backend

Backend API for the Medical Record Dashboard application, built using ASP.NET Core Web API.

## Tech Stack

- C#
- ASP.NET Core Web API
- .NET 8
- SQL Database
- Entity Framework Core (if configured)

## Project Structure

```text
MedicalRecordDashboard Backend/
├── MedicalDashboard.API/
├── MedicalRecordDashboard.sln
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- .NET 8 SDK
- Visual Studio 2022 or later
- Configured database

### Setup

1. Clone the backend branch:

```bash
git clone -b backend https://github.com/Saigouthamiyeligeti/MedicalRecordDashboard.git
```

2. Open `MedicalRecordDashboard.sln` in Visual Studio.

3. Configure the required database connection and application settings.

4. Restore dependencies:

```bash
dotnet restore
```

5. Build the project:

```bash
dotnet build
```

6. Run the API:

```bash
dotnet run --project MedicalDashboard.API
```

## Security

Store database credentials, JWT keys and other secrets outside source control.

## Author

Saigouthami
