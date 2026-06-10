import { useState, useEffect } from "react";
import { fetchNotifications } from "../api";
import { Log } from "../log";
import {
  Box, Typography, Card, CardContent, Chip, CircularProgress
} from "@mui/material";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [viewed, setViewed] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      await Log("frontend", "info", "component", "AllNotifications component mounted");
      const data = await fetchNotifications();
      setNotifications(data);
      setLoading(false);
    }
    loadData();
  }, []);

  const markViewed = (id) => {
    if (!viewed.includes(id)) {
      setViewed([...viewed, id]);
      Log("frontend", "info", "state", "Notification marked as viewed: " + id);
    }
  };

  if (loading) return <CircularProgress sx={{ m: 4 }} />;

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>All Notifications</Typography>
      {notifications.map((notif) => (
        <Card
          key={notif.ID}
          sx={{ mb: 2, cursor: "pointer", opacity: viewed.includes(notif.ID) ? 0.6 : 1 }}
          onClick={() => markViewed(notif.ID)}
        >
          <CardContent>
            <Box sx={{ display: "flex", justifyContent: "space-between" }}>
              <Typography variant="body1">{notif.Message}</Typography>
              <Chip
                label={viewed.includes(notif.ID) ? "Viewed" : "New"}
                color={viewed.includes(notif.ID) ? "default" : "primary"}
                size="small"
              />
            </Box>
            <Typography variant="caption" color="text.secondary">
              {notif.Type} | {notif.Timestamp}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}

export default AllNotifications;