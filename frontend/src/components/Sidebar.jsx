import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
  IconButton,
  Toolbar,
  useMediaQuery
} from "@mui/material";
import {
  Home,
  Person,
  Logout,
  Menu
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

const drawerWidth = 220;

function Sidebar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [mobileOpen, setMobileOpen] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      dispatch(logout());

      setSnackbar({
        open: true,
        severity: "success",
        message: "Logged out successfully"
      });

      setTimeout(() => {
        navigate("/");
      }, 1000);
    }
  };

  const drawer = (
    <List>
      <ListItemButton
        onClick={() => {
          navigate("/dashboard");
          if (isMobile) setMobileOpen(false);
        }}
      >
        <ListItemIcon>
          <Home />
        </ListItemIcon>
        <ListItemText primary="Home" />
      </ListItemButton>

      <ListItemButton
        onClick={() => {
          navigate("/dashboard/profile");
          if (isMobile) setMobileOpen(false);
        }}
      >
        <ListItemIcon>
          <Person />
        </ListItemIcon>
        <ListItemText primary="Profile" />
      </ListItemButton>

      <ListItemButton onClick={handleLogout}>
        <ListItemIcon>
          <Logout />
        </ListItemIcon>
        <ListItemText primary="Logout" />
      </ListItemButton>
    </List>
  );

  return (
    <>
      {isMobile && (
        <Toolbar
sx={{
    justifyContent:"flex-start"
}}
>
          <IconButton
color="inherit"
edge="start"
 onClick={handleDrawerToggle}>
            <Menu />
          </IconButton>
        </Toolbar>
      )}

      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true
          }}
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth
            }
          }}
        >
          {drawer}
        </Drawer>
      ) : (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              top: 64,
              boxSizing: "border-box"
            }
          }}
        >
          {drawer}
        </Drawer>
      )}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        anchorOrigin={{
          vertical: "top",
          horizontal: "center"
        }}
        onClose={() =>
          setSnackbar({
            ...snackbar,
            open: false
          })
        }
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
          onClose={() =>
            setSnackbar({
              ...snackbar,
              open: false
            })
          }
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default Sidebar;