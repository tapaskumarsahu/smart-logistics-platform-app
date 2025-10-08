import React from "react";
import { Box, Grid, Paper, Typography, Button, TextField, Avatar } from "@mui/material";
import { styled } from "@mui/material/styles";
import PersonIcon from '@mui/icons-material/Person';
import NotificationsIcon from '@mui/icons-material/Notifications';

const Card = styled(Paper)(({ theme }) => ({
  borderRadius: 20,
  boxShadow: "0 8px 32px rgba(60, 80, 255, 0.12)",
  padding: theme.spacing(3),
  minHeight: 160,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
}));

const MainDashboard = () => (
  <Box sx={{ background: "#f6f8fb", minHeight: "100vh", p: 4 }}>
    {/* Header */}
    <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
      <Typography variant="h5" sx={{ fontWeight: 700, mr: 2 }}>
        Smart Logistics Platform
      </Typography>
      <TextField
        variant="outlined"
        size="small"
        placeholder="Search"
        sx={{ mr: 2, width: 250, bgcolor: "#fff", borderRadius: 2 }}
      />
      <PersonIcon sx={{ mx: 1, color: '#3c50ff' }} />
      <PersonIcon sx={{ mx: 1, color: '#3c50ff' }} />
      <NotificationsIcon sx={{ mx: 1, color: '#3c50ff' }} />
      <Avatar sx={{ ml: 2, bgcolor: '#3c50ff' }} src="https://randomuser.me/api/portraits/women/44.jpg" />
    </Box>
    <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
      Admin Dashboard
    </Typography>
    <Grid container spacing={3}>
      <Grid item xs={12} md={3}>
        <Card>
          <Typography variant="h6">Sohips</Typography>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>$55.28</Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>Delivery</Typography>
          <Button variant="outlined" sx={{ borderRadius: 8 }}>Change</Button>
        </Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card>
          <Typography variant="h6">Delivers</Typography>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>$28.00</Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>Inventory</Typography>
          <Button variant="outlined" sx={{ borderRadius: 8 }}>Shans</Button>
        </Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card>
          <Typography variant="h6">Inventory</Typography>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>$27.5.50</Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>Delivers</Typography>
          <Button variant="outlined" sx={{ borderRadius: 8 }}>Shans</Button>
        </Card>
      </Grid>
      <Grid item xs={12} md={3}>
        <Card>
          <Typography variant="h6">Trackins</Typography>
          <Typography variant="h3" sx={{ fontWeight: 700 }}>$669.00</Typography>
          <Typography variant="body2" sx={{ mb: 1 }}>Trackis</Typography>
          <Button variant="outlined" sx={{ borderRadius: 8 }}>Shars</Button>
        </Card>
      </Grid>
      {/* Login Card */}
      <Grid item xs={12} md={4} sx={{ ml: 'auto' }}>
        <Card sx={{ alignItems: 'center', justifyContent: 'center', minHeight: 220 }}>
          <Typography variant="h6" sx={{ mb: 2 }}>Login</Typography>
          <TextField label="Username" fullWidth sx={{ mb: 2 }} />
          <TextField label="Password" type="password" fullWidth sx={{ mb: 2 }} />
          <Button variant="contained" sx={{ borderRadius: 8, width: '100%' }}>Login</Button>
        </Card>
      </Grid>
    </Grid>
  </Box>
);

export default MainDashboard;
