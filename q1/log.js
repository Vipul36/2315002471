const TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2aXB1bC5rdW1hcl9jczIzQGdsYS5hYy5pbiIsImV4cCI6MTc4MTA3OTM2MywiaWF0IjoxNzgxMDc4NDYzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMDNjZGRlYzItNGRkMC00ZGMxLWI5M2ItNzFlOWRiYmRhMmZlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidmlwdWwga3VtYXIiLCJzdWIiOiI1YWRjNzI4Ni04YWVkLTQ0NzItOWQ3NC0xYTQxMGRlZjJlOGEifSwiZW1haWwiOiJ2aXB1bC5rdW1hcl9jczIzQGdsYS5hYy5pbiIsIm5hbWUiOiJ2aXB1bCBrdW1hciIsInJvbGxObyI6IjIzMTUwMDI0NzEiLCJhY2Nlc3NDb2RlIjoiUlBzZ1l0IiwiY2xpZW50SUQiOiI1YWRjNzI4Ni04YWVkLTQ0NzItOWQ3NC0xYTQxMGRlZjJlOGEiLCJjbGllbnRTZWNyZXQiOiJLa3NZcWZaZ1lVTXNtQnBnIn0.WHq7fvYcCi5QHhsrVD2tJny5r28yVMcMgVDzr6ntM-8";

async function Log(stack, level, pkg, message) {
  try {
    await fetch("http://4.224.186.213/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": TOKEN
      },
      body: JSON.stringify({
        stack: stack,
        level: level,
        package: pkg,
        message: message
      })
    });
  } catch (err) {
    console.error("Log failed:", err);
  }
}

export { Log };