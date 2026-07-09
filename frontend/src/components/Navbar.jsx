import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Box
} from "@mui/material";

function Navbar() {

  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "#1976d2" }}
    >

      <Toolbar>

        <Typography
          variant="h6"
          sx={{ flexGrow: 1 }}
        >
          Employee Management System
        </Typography>

        <Box
          display="flex"
          alignItems="center"
          gap={2}
        >
          <Typography>Admin</Typography>

          <Avatar>
            A
          </Avatar>

        </Box>

      </Toolbar>

    </AppBar>
  );

}

export default Navbar;