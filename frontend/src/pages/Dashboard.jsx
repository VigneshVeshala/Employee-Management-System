import React from "react";

import { Box } from "@mui/material";

import { Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import Home from "./Home";
import Profile from "./Profile";

function Dashboard() {

  return (

    <>

      <Navbar />

      <Box
        display="flex"
      >

        <Sidebar />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            ml: "220px"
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