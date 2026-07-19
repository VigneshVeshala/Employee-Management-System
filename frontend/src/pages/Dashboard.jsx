import React, { useState } from "react";
import { Box } from "@mui/material";
import { Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import Home from "./Home";
import Profile from "./Profile";

function Dashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <Navbar
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <Box
        sx={{
          display: "flex",
          minHeight: "100vh",
          bgcolor: "#f5f5f5"
        }}
      >
        <Sidebar
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: {
              xs: 2,
              sm: 3
            },
            ml: {
              xs: 0,
              md: "220px"
            },
            mt: {
              xs: 8,
              sm: 8
            },
            overflowX: "auto"
          }}
        >
          <Routes>
            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="profile"
              element={<Profile />}
            />
          </Routes>
        </Box>
      </Box>
    </>
  );
}

export default Dashboard;