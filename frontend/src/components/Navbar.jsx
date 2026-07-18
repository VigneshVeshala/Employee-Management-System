import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box,
  Chip,
  Menu,
  MenuItem,
  Divider,
  ListItemIcon
} from "@mui/material";

import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleProfile = () => {
    handleMenuClose();
    navigate("/dashboard/profile");
  };

  const handleLogout = () => {
    handleMenuClose();

    localStorage.removeItem("token");

    navigate("/");
  };

  return (
    <AppBar
      position="fixed"
      elevation={4}
      sx={{
        background: "linear-gradient(90deg,#1565c0,#42a5f5)",
        zIndex: (theme) => theme.zIndex.drawer + 1
      }}
    >
      <Toolbar>

        <BusinessCenterIcon sx={{ mr: 1.5, fontSize: 30 }} />

        <Typography
          variant="h5"
          sx={{
            flexGrow: 1,
            fontWeight: "bold"
          }}
        >
          Employee Management System
        </Typography>

        <Box
          display="flex"
          alignItems="center"
          gap={2}
        >
          <Chip
            label="Administrator"
            sx={{
              bgcolor: "rgba(255,255,255,.2)",
              color: "#fff",
              fontWeight: 600
            }}
          />

          <Avatar
            onClick={handleMenuOpen}
            sx={{
              bgcolor: "#fff",
              color: "#1565c0",
              cursor: "pointer",
              fontWeight: "bold"
            }}
          >
            A
          </Avatar>

          <Menu
            anchorEl={anchorEl}
            open={open}
            onClose={handleMenuClose}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right"
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right"
            }}
          >
            <MenuItem onClick={handleProfile}>
              <ListItemIcon>
                <AccountCircleIcon fontSize="small" />
              </ListItemIcon>

              My Profile
            </MenuItem>

            <Divider />

            <MenuItem onClick={handleLogout}>
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>

              Logout
            </MenuItem>
          </Menu>

        </Box>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;