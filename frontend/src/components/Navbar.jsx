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
  ListItemIcon,
  IconButton,
  useMediaQuery
} from "@mui/material";

import BusinessCenterIcon from "@mui/icons-material/BusinessCenter";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import { useTheme } from "@mui/material/styles";

import { useNavigate } from "react-router-dom";

function Navbar({ mobileOpen, setMobileOpen }) {
  const navigate = useNavigate();

  const theme = useTheme();
const isMobile = useMediaQuery(theme.breakpoints.down("md"));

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
      <Toolbar
        sx={{
          minHeight: {
            xs: 56,
            sm: 64
          },
          px: {
            xs: 1,
            sm: 2
          }
        }}
      >
        {isMobile && (
  <IconButton
    color="inherit"
    edge="start"
    onClick={() => setMobileOpen(!mobileOpen)}
    sx={{ mr: 1 }}
  >
    <MenuIcon />
  </IconButton>
)}
        <BusinessCenterIcon
          sx={{
            mr: 1,
            fontSize: {
              xs: 24,
              sm: 30
            }
          }}
        />

        <Typography
          sx={{
            flexGrow: 1,
            fontWeight: "bold",
            fontSize: {
              xs: "1rem",
              sm: "1.25rem",
              md: "1.6rem"
            },
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
          }}
        >
          Employee Management System
        </Typography>

        <Box
          display="flex"
          alignItems="center"
          gap={{
            xs: 1,
            sm: 2
          }}
        >
          <Chip
            label="Administrator"
            size="small"
            sx={{
              display: {
                xs: "none",
                sm: "flex"
              },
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
              fontWeight: "bold",
              width: {
                xs: 34,
                sm: 40
              },
              height: {
                xs: 34,
                sm: 40
              }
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