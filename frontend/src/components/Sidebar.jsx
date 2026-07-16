import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Snackbar,
  Alert
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

function Sidebar() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  const handleLogout = () => {

    const confirmLogout = window.confirm("Are you sure you want to logout?");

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

  return (

    <>

      <Drawer
        variant="permanent"
        sx={{
          width: 220,
          "& .MuiDrawer-paper": {
            width: 220,
            top: 64
          }
        }}
      >

        <List>

          <ListItemButton onClick={() => navigate("/dashboard")}>
            <ListItemText primary="Home" />
          </ListItemButton>

          <ListItemButton onClick={() => navigate("/dashboard/profile")}>
            <ListItemText primary="Profile" />
          </ListItemButton>

          <ListItemButton onClick={handleLogout}>
            <ListItemText primary="Logout" />
          </ListItemButton>

        </List>

      </Drawer>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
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
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

    </>

  );

}

export default Sidebar;