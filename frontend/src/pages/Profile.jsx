import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
  IconButton,
  InputAdornment
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import API from "../services/api";

function Profile() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);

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
        elevation={4}
        sx={{
          width: {
            xs: "95%",
            sm: "85%",
            md: 500
          },
          mx: "auto",
          mt: {
            xs: 2,
            sm: 4
          },
          p: {
            xs: 3,
            sm: 4
          },
          borderRadius: 3
        }}
      >
        <Typography
          variant="h5"
          align="center"
          fontWeight="bold"
          gutterBottom
        >
          My Profile
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          align="center"
          mb={2}
        >
          Update your profile information below.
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
          type="email"
          value={formData.email}
          onChange={handleChange}
        />

        <TextField
          fullWidth
          margin="normal"
          label="New Password"
          name="password"
          type={showPassword ? "text" : "password"}
          value={formData.password}
          onChange={handleChange}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  edge="end"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <VisibilityOff />
                  ) : (
                    <Visibility />
                  )}
                </IconButton>
              </InputAdornment>
            )
          }}
        />

        <Box
          mt={3}
          display="flex"
          justifyContent="center"
        >
          <Button
            variant="contained"
            size="large"
            onClick={handleUpdate}
            sx={{
              px: 4,
              width: {
                xs: "100%",
                sm: "auto"
              }
            }}
          >
            Update Profile
          </Button>
        </Box>
      </Paper>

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

export default Profile;