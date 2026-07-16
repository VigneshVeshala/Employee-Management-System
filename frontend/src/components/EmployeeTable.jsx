import React, { useEffect, useState } from "react";

import {
  Button,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  Typography,
  Box,
  Snackbar,
  Alert
} from "@mui/material";

import API from "../services/api";

import EmployeeForm from "./EmployeeForm";

function EmployeeTable() {

  const [employees, setEmployees] = useState([]);

  const [open, setOpen] = useState(false);

  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  const fetchEmployees = async () => {

    try {

      const res = await API.get("/employees");

      setEmployees(res.data);

    }

    catch (err) {

      setSnackbar({
        open: true,
        severity: "error",
        message: "Failed to fetch employees"
      });

    }

  };

  useEffect(() => {

    fetchEmployees();

  }, []);

  const handleAdd = () => {

    setSelectedEmployee(null);

    setOpen(true);

  };

  const handleEdit = (employee) => {

    setSelectedEmployee(employee);

    setOpen(true);

  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm("Delete Employee?");

    if (!confirmDelete) return;

    try {

      await API.delete(`/employees/${id}`);

      setSnackbar({
        open: true,
        severity: "success",
        message: "Employee deleted successfully"
      });

      fetchEmployees();

    }

    catch (err) {

      setSnackbar({
        open: true,
        severity: "error",
        message:
          err.response?.data?.message || "Delete Failed"
      });

    }

  };

  return (

    <>

      <Box
        display="flex"
        justifyContent="space-between"
        mb={2}
      >

        <Typography variant="h5">

          Employee List

        </Typography>

        <Button
          variant="contained"
          onClick={handleAdd}
        >

          Add Employee

        </Button>

      </Box>

      <TableContainer component={Paper}>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>Name</TableCell>

              <TableCell>Email</TableCell>

              <TableCell>Phone</TableCell>

              <TableCell>Department</TableCell>

              <TableCell>Salary</TableCell>

              <TableCell>File</TableCell>

              <TableCell>Actions</TableCell>

            </TableRow>

          </TableHead>

          <TableBody>

            {employees.map((emp) => (

              <TableRow key={emp._id}>

                <TableCell>{emp.name}</TableCell>

                <TableCell>{emp.email}</TableCell>

                <TableCell>{emp.phone}</TableCell>

                <TableCell>{emp.department}</TableCell>

                <TableCell>{emp.salary}</TableCell>

                <TableCell>

                  {emp.file ? (

                    <a
                      href={`https://employee-management-backend-1694.onrender.com/uploads/${emp.file}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View
                    </a>

                  ) : (

                    "No File"

                  )}

                </TableCell>

                <TableCell>

                  <Button
                    size="small"
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </Button>

                  <Button
                    size="small"
                    color="error"
                    onClick={() => handleDelete(emp._id)}
                  >
                    Delete
                  </Button>

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </TableContainer>

      <EmployeeForm

        open={open}

        handleClose={() => setOpen(false)}

        fetchEmployees={fetchEmployees}

        employee={selectedEmployee}

      />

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

export default EmployeeTable;