import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Typography,
  Snackbar,
  Alert
} from "@mui/material";
import API from "../services/api";

function EmployeeForm({
  open,
  handleClose,
  fetchEmployees,
  employee
}) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: ""
  });

  const [file, setFile] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  useEffect(() => {
    if (employee) {
      setFormData({
        name: employee.name,
        email: employee.email,
        phone: employee.phone,
        department: employee.department,
        salary: employee.salary
      });
    } else {
      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "",
        salary: ""
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
 
  const handleSubmit = async () => {
     if (
  !formData.name ||
  !formData.email ||
  !formData.phone ||
  !formData.department ||
  !formData.salary
) {
  setSnackbar({
    open: true,
    severity: "error",
    message: "Please fill all fields"
  });
  return;
}
    try {
      const data = new FormData();

      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });

      if (file) {
        data.append("file", file);
      }

      if (employee) {
        await API.put(`/employees/${employee._id}`, data);
      } else {
        await API.post("/employees", data);
      }

      setSnackbar({
        open: true,
        severity: "success",
        message: employee
          ? "Employee Updated Successfully"
          : "Employee Added Successfully"
      });

      fetchEmployees();

      setTimeout(() => {
        handleClose();
      }, 800);

    } catch (err) {
      setSnackbar({
        open: true,
        severity: "error",
        message:
          err.response?.data?.message ||
          "Something went wrong"
      });
    }
  };

  return (
    <>
      <Dialog
  fullScreen={window.innerWidth < 600}
        open={open}
        onClose={handleClose}
        fullWidth
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1
          }
        }}
      >
        <DialogTitle
  sx={{
    fontWeight: "bold",
    textAlign: "center",
    fontSize: {
      xs: "1.2rem",
      sm: "1.5rem"
    }
  }}
>
        
          {employee
            ? "Update Employee"
            : "Add Employee"}
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2} mt={1}>
            <TextField
              label="Name"
              name="name"
              fullWidth
              value={formData.name}
              onChange={handleChange}
            />

            <TextField
              label="Email"
              name="email"
              fullWidth
              value={formData.email}
              onChange={handleChange}
            />

            <TextField
              label="Phone"
              name="phone"
              fullWidth
              value={formData.phone}
              onChange={handleChange}
            />

            <TextField
              label="Department"
              name="department"
              fullWidth
              value={formData.department}
              onChange={handleChange}
            />

            <TextField
              label="Salary"
              name="salary"
              fullWidth
              value={formData.salary}
              onChange={handleChange}
            />

            <Button
variant="outlined"
component="label"
fullWidth
>
              Upload File
              <input
                hidden
                type="file"
                onChange={(e) =>
                  setFile(e.target.files[0])
                }
              />
            </Button>

            {file && (
              <Typography
                variant="body2"
                color="primary"
              >
                {file.name}
              </Typography>
            )}
          </Stack>
        </DialogContent>

        <DialogActions
sx={{
p:2,
flexDirection:{
xs:"column",
sm:"row"
},
gap:1
}}
>
          <Button
fullWidth
onClick={handleClose}
            color="inherit"
          >
            Cancel
          </Button>

         <Button
fullWidth
variant="contained"
onClick={handleSubmit}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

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
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default EmployeeForm;