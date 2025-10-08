import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  List,
  ListItem,
  ListItemText,
  CircularProgress,
  Typography,
  Button,
} from "@mui/material";

const DriverList = () => {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchDrivers = async (pageNum = 1) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("jwt");
      const res = await axios.get(`/api/v1/drivers?page=${pageNum}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.length === 0) setHasMore(false);
      setDrivers((prev) => [...prev, ...res.data]);
    } catch (err) {
      setError("Failed to load drivers");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDrivers(page);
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
    <div style={{ height: "80vh", overflowY: "auto" }} onScroll={handleScroll}>
      <Typography variant="h5" gutterBottom>
        Drivers
      </Typography>
      {drivers.length === 0 && !loading && (
        <Typography>No drivers found.</Typography>
      )}
      <List>
        {drivers.map((driver) => (
          <ListItem key={driver.id} divider>
            <ListItemText
              primary={`Driver #${driver.id}`}
              secondary={`Contact: ${driver.contactInfo}`}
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

export default DriverList;
