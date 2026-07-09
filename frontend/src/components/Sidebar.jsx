import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";

function Sidebar() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {

    const confirmLogout = window.confirm("Are you sure you want to logout?");

    if (confirmLogout) {

      dispatch(logout());

      navigate("/");

    }

  };

  return (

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

  );

}

export default Sidebar;