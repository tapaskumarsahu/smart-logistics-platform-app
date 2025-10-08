import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  List,
  ListItem,
  ListItemText,
  Typography,
  CircularProgress,
  Button,
} from "@mui/material";

const NotificationList = () => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchNotifications = async (pageNum = 1) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("jwt");
      const res = await axios.get(`/api/v1/notifications?page=${pageNum}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.length === 0) setHasMore(false);
      setNotifications((prev) => [...prev, ...res.data]);
    } catch (err) {
      setError("Failed to load notifications");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchNotifications(page);
    // eslint-disable-next-line
  }, [page]);

  const handleScroll = (e) => {
    const bottom =
      e.target.scrollHeight - e.target.scrollTop === e.target.clientHeight;
    if (bottom && hasMore && !loading) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <div style={{ height: "60vh", overflowY: "auto" }} onScroll={handleScroll}>
      <Typography variant="h5" gutterBottom>
        Notifications
      </Typography>
      {notifications.length === 0 && !loading && (
        <Typography>No notifications found.</Typography>
      )}
      <List>
        {notifications.map((notification) => (
          <ListItem key={notification.id} divider>
            <ListItemText
              primary={notification.message}
              secondary={`Type: ${notification.type} | ${new Date(
                notification.createdAt
              ).toLocaleString()}`}
            />
          </ListItem>
        ))}
      </List>
      {loading && <CircularProgress />}
      {error && <Typography color="error">{error}</Typography>}
      {!hasMore && <Typography variant="body2">End of list.</Typography>}
      <Button
        variant="contained"
        color="primary"
        onClick={() => setPage(1)}
        disabled={loading}
      >
        Refresh
      </Button>
    </div>
  );
};

export default NotificationList;
