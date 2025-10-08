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

const ShipmentList = () => {
  const [shipments, setShipments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const fetchShipments = async (pageNum = 1) => {
    setLoading(true);
    try {
      const token = localStorage.getItem("jwt");
      const res = await axios.get(`/api/v1/shipments?page=${pageNum}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.length === 0) setHasMore(false);
      setShipments((prev) => [...prev, ...res.data]);
    } catch (err) {
      setError("Failed to load shipments");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchShipments(page);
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
        Shipments
      </Typography>
      {shipments.length === 0 && !loading && (
        <Typography>No shipments found.</Typography>
      )}
      <List>
        {shipments.map((shipment) => (
          <ListItem key={shipment.id} divider>
            <ListItemText
              primary={`Shipment #${shipment.id}`}
              secondary={`From: ${shipment.origin} To: ${shipment.destination} Status: ${shipment.status}`}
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

export default ShipmentList;
