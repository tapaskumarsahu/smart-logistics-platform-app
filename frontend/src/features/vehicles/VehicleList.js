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

const VehicleList = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchVehicles = async (pageNum = 1) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("jwt");
      const res = await axios.get(`/api/v1/vehicles?page=${pageNum}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.length === 0) setHasMore(false);
      setVehicles((prev) => [...prev, ...res.data]);
    } catch (err) {
      setError("Failed to load vehicles");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchVehicles(page);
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
        Vehicles
      </Typography>
      {vehicles.length === 0 && !loading && (
        <Typography>No vehicles found.</Typography>
      )}
      <List>
        {vehicles.map((vehicle) => (
          <ListItem key={vehicle.id} divider>
            <ListItemText
              primary={`Vehicle #${vehicle.id}`}
              secondary={`Plate: ${vehicle.licensePlate} Type: ${vehicle.type} Status: ${vehicle.status}`}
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

export default VehicleList;
