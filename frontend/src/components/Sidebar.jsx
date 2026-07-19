import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Snackbar,
  Alert,
  useMediaQuery
} from "@mui/material";
import {
  Home,
  Person,
  Logout,
} from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

const drawerWidth = 220;

function Sidebar({ mobileOpen, setMobileOpen }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });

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

      {isMobile ? (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{
            keepMounted: true
          }}
         sx={{
  "& .MuiDrawer-paper": {
    width: drawerWidth,
    boxSizing: "border-box",
    top: {
      xs: 56,
      sm: 64
    },
    height: {
      xs: "calc(100% - 56px)",
      sm: "calc(100% - 64px)"
    }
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