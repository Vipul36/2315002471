import { Log } from "./log.js";

const TOKEN = "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJ2aXB1bC5rdW1hcl9jczIzQGdsYS5hYy5pbiIsImV4cCI6MTc4MTA3OTM2MywiaWF0IjoxNzgxMDc4NDYzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMDNjZGRlYzItNGRkMC00ZGMxLWI5M2ItNzFlOWRiYmRhMmZlIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidmlwdWwga3VtYXIiLCJzdWIiOiI1YWRjNzI4Ni04YWVkLTQ0NzItOWQ3NC0xYTQxMGRlZjJlOGEifSwiZW1haWwiOiJ2aXB1bC5rdW1hcl9jczIzQGdsYS5hYy5pbiIsIm5hbWUiOiJ2aXB1bCBrdW1hciIsInJvbGxObyI6IjIzMTUwMDI0NzEiLCJhY2Nlc3NDb2RlIjoiUlBzZ1l0IiwiY2xpZW50SUQiOiI1YWRjNzI4Ni04YWVkLTQ0NzItOWQ3NC0xYTQxMGRlZjJlOGEiLCJjbGllbnRTZWNyZXQiOiJLa3NZcWZaZ1lVTXNtQnBnIn0.WHq7fvYcCi5QHhsrVD2tJny5r28yVMcMgVDzr6ntM-8";

const PRIORITY = { "Placement": 3, "Result": 2, "Event": 1 };

async function getTopNotifications(n) {
  await Log("backend", "info", "api", "Fetching notifications from server");

  const response = await fetch("http://4.224.186.213/evaluation-service/notifications", {
    headers: { "Authorization": TOKEN }
  });

  const data = await response.json();
  console.log("API Response:", JSON.stringify(data));

  await Log("backend", "info", "api", "Notifications fetched successfully");

  const notifications = data.notifications;

  for (let i = 0; i < notifications.length; i++) {
    for (let j = i + 1; j < notifications.length; j++) {
      const priorityA = PRIORITY[notifications[i].Type];
      const priorityB = PRIORITY[notifications[j].Type];

      if (priorityB > priorityA) {
        let temp = notifications[i];
        notifications[i] = notifications[j];
        notifications[j] = temp;
      } else if (priorityB === priorityA) {
        if (new Date(notifications[j].Timestamp) > new Date(notifications[i].Timestamp)) {
          let temp = notifications[i];
          notifications[i] = notifications[j];
          notifications[j] = temp;
        }
      }
    }
  }

  const topN = [];
  for (let i = 0; i < n && i < notifications.length; i++) {
    topN.push(notifications[i]);
  }

  await Log("backend", "info", "utils", "Top " + n + " notifications selected");

  console.log("\nTop " + n + " Priority Notifications:\n");
  for (let i = 0; i < topN.length; i++) {
    console.log((i + 1) + ". [" + topN[i].Type + "] " + topN[i].Message + " | " + topN[i].Timestamp);
  }

  return topN;
}

getTopNotifications(10);