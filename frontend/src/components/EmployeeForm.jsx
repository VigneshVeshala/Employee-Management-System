import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  DialogActions
} from "@mui/material";
import API from "../services/api";

function EmployeeForm({ open, handleClose, fetchEmployees, employee }) {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    salary: ""
  });

  const [file, setFile] = useState(null);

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

    try {

      const data = new FormData();

      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("department", formData.department);
      data.append("salary", formData.salary);

      if (file) {
        data.append("file", file);
      }

      if (employee) {

        await API.put(`/employees/${employee._id}`, data);

      } else {

        await API.post("/employees", data);

      }

      fetchEmployees();
      handleClose();

    } catch (err) {

      alert(err.response?.data?.message || "Something went wrong");

    }

  };

  return (

    <Dialog open={open} onClose={handleClose} fullWidth>

      <DialogTitle>

        {employee ? "Edit Employee" : "Add Employee"}

      </DialogTitle>

      <DialogContent>

        <TextField
          margin="dense"
          label="Name"
          name="name"
          fullWidth
          value={formData.name}
          onChange={handleChange}
        />

        <TextField
          margin="dense"
          label="Email"
          name="email"
          fullWidth
          value={formData.email}
          onChange={handleChange}
        />

        <TextField
          margin="dense"
          label="Phone"
          name="phone"
          fullWidth
          value={formData.phone}
          onChange={handleChange}
        />

        <TextField
          margin="dense"
          label="Department"
          name="department"
          fullWidth
          value={formData.department}
          onChange={handleChange}
        />

        <TextField
          margin="dense"
          label="Salary"
          name="salary"
          fullWidth
          value={formData.salary}
          onChange={handleChange}
        />

        <input
          type="file"
          onChange={(e) => setFile(e.target.files[0])}
          style={{ marginTop: 15 }}
        />

      </DialogContent>

      <DialogActions>

        <Button onClick={handleClose}>Cancel</Button>

        <Button variant="contained" onClick={handleSubmit}>
          Save
        </Button>

      </DialogActions>

    </Dialog>

  );

}

export default EmployeeForm;