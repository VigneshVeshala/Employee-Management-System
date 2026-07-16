import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert
} from "@mui/material";
import API from "../services/api";

function Profile() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {

    try {

      const res = await API.get("/profile");

      setFormData({
        name: res.data.name,
        email: res.data.email,
        password: ""
      });

    } catch (err) {

      setSnackbar({
        open: true,
        severity: "error",
        message: "Failed to load profile"
      });

    }

  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleUpdate = async () => {

    try {

      await API.put("/profile", formData);

      setSnackbar({
        open: true,
        severity: "success",
        message: "Profile Updated Successfully"
      });

    } catch (err) {

      setSnackbar({
        open: true,
        severity: "error",
        message:
          err.response?.data?.message || "Update Failed"
      });

    }

  };

  return (

    <>

      <Paper
        sx={{
          maxWidth: 500,
          margin: "30px auto",
          padding: 3
        }}
      >

        <Typography
          variant="h5"
          gutterBottom
        >
          My Profile
        </Typography>

        <TextField
          fullWidth
          margin="normal"
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          type="password"
          label="New Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />

        <Box mt={2}>

          <Button
            variant="contained"
            onClick={handleUpdate}
          >
            Update Profile
          </Button>

        </Box>

      </Paper>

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

export default Profile;