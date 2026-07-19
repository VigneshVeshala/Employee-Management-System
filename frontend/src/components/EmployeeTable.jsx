import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Grid,
  Paper,
  Snackbar,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography
} from "@mui/material";

import GroupIcon from "@mui/icons-material/Group";
import ApartmentIcon from "@mui/icons-material/Apartment";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

import API from "../services/api";
import EmployeeForm from "./EmployeeForm";

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  const [open, setOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });
  const theme = useTheme();
const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const fetchEmployees = async () => {
    try {
      setLoading(true);

      const res = await API.get("/employees");

      setEmployees(res.data);
    } catch (err) {
      setSnackbar({
        open: true,
        severity: "error",
        message: "Failed to fetch employees"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const totalEmployees = employees.length;

  const totalDepartments = useMemo(() => {
    return new Set(employees.map(emp => emp.department)).size;
  }, [employees]);

  const totalSalary = useMemo(() => {
    return employees.reduce(
      (sum, emp) => sum + Number(emp.salary || 0),
      0
    );
  }, [employees]);

  const handleAdd = () => {
    setSelectedEmployee(null);
    setOpen(true);
  };

  const handleEdit = (employee) => {
    setSelectedEmployee(employee);
    setOpen(true);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Delete Employee?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/employees/${id}`);

      setSnackbar({
        open: true,
        severity: "success",
        message: "Employee deleted successfully"
      });

      fetchEmployees();
    } catch (err) {
      setSnackbar({
        open: true,
        severity: "error",
        message:
          err.response?.data?.message ||
          "Delete Failed"
      });
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "70vh"
        }}
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <>
      <Box sx={{ mb: 3 }}>
        <Typography
  fontWeight="bold"
  sx={{
    fontSize: {
      xs: "1.8rem",
      sm: "2.2rem",
      md: "2.5rem"
    }
  }}
>
          Employee Dashboard
        </Typography>

        <Typography color="text.secondary">
          Employee Management System
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={4}>
  <Card
  elevation={4}
  sx={{
    borderRadius: 3,
    height: "100%",
    transition: "0.3s",
    "&:hover": {
      transform: "translateY(-2px)"
    }
  }}
>
    <CardContent>
      <Stack
  direction="row"
  spacing={2}
  alignItems="center"
  flexWrap="wrap"
>
        <GroupIcon color="primary" fontSize="large" />
        <Box>
          <Typography color="text.secondary">
            Total Employees
          </Typography>
          <Typography variant="h4" fontWeight="bold">
            {totalEmployees}
          </Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
</Grid>

<Grid item xs={12} md={4}>
 <Card
  elevation={4}
  sx={{
    borderRadius: 3,
    height: "100%",
    transition: "0.3s",
    "&:hover": {
      transform: "translateY(-2px)"
    }
  }}
>
    <CardContent>
      <Stack
  direction="row"
  spacing={2}
  alignItems="center"
  flexWrap="wrap"
>
        <ApartmentIcon color="success" fontSize="large" />
        <Box>
          <Typography color="text.secondary">
            Departments
          </Typography>
          <Typography variant="h4" fontWeight="bold">
            {totalDepartments}
          </Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
</Grid>

<Grid item xs={12} md={4}>
 <Card
  elevation={4}
  sx={{
    borderRadius: 3,
    height: "100%",
    transition: "0.3s",
    "&:hover": {
      transform: "translateY(-2px)"
    }
  }}
>
    <CardContent>
      <Stack
  direction="row"
  spacing={2}
  alignItems="center"
  flexWrap="wrap"
>
        <CurrencyRupeeIcon color="warning" fontSize="large" />
        <Box>
          <Typography color="text.secondary">
            Total Salary
          </Typography>
          <Typography variant="h5" fontWeight="bold">
            ₹ {totalSalary.toLocaleString()}
          </Typography>
        </Box>
      </Stack>
    </CardContent>
  </Card>
</Grid>
</Grid>

<Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
 <Box
  display="flex"
  flexDirection={{
    xs: "column",
    sm: "row"
  }}
  justifyContent="space-between"
  alignItems={{
    xs: "stretch",
    sm: "center"
  }}
  gap={2}
  mb={3}
>
    <Typography variant="h5" fontWeight="bold">
      Employee List
    </Typography>

    <Stack
  direction={{
    xs: "column",
    sm: "row"
  }}
  spacing={2}
  width={{
    xs: "100%",
    sm: "auto"
  }}
>
      <Chip
        label={`${totalEmployees} Employees`}
        color="primary"
      />

      <Button
  variant="contained"
  startIcon={<AddIcon />}
  onClick={handleAdd}
  fullWidth
  sx={{
    width: {
      xs: "100%",
      sm: "auto"
    }
  }}
>
        Add Employee
      </Button>
    </Stack>
  </Box>

  <TableContainer
  sx={{
    overflowX: "auto",
    "&::-webkit-scrollbar": {
      height: 6
    }
  }}
>
    <Table>
      <TableHead>
        <TableRow sx={{ bgcolor: "#f5f5f5" }}>
          <TableCell
  sx={{
    fontWeight: "bold",
    whiteSpace: "nowrap",
    px: isMobile ? 1 : 2
  }}
>
  Name
</TableCell>
          <TableCell
  sx={{
    fontWeight: "bold",
    whiteSpace: "nowrap",
    px: isMobile ? 1 : 2
  }}
>
  Email
</TableCell>
          <TableCell
  sx={{
    fontWeight: "bold",
    whiteSpace: "nowrap",
    px: isMobile ? 1 : 2
  }}
>
  Phone
</TableCell>
          <TableCell
  sx={{
    fontWeight: "bold",
    whiteSpace: "nowrap",
    px: isMobile ? 1 : 2
  }}
>
  Department
</TableCell>
          <TableCell
  sx={{
    fontWeight: "bold",
    whiteSpace: "nowrap",
    px: isMobile ? 1 : 2
  }}
>
  Salary
</TableCell>
          <TableCell
  sx={{
    fontWeight: "bold",
    whiteSpace: "nowrap",
    px: isMobile ? 1 : 2
  }}
>
  File
</TableCell>
          <TableCell align="center"><b>Actions</b></TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
  {employees.map((emp) => (
    <TableRow hover key={emp._id}>
      <TableCell
        sx={{
          whiteSpace: "nowrap",
          px: isMobile ? 1 : 2
        }}
      >
        {emp.name}
      </TableCell>

      <TableCell
        sx={{
          whiteSpace: "nowrap",
          px: isMobile ? 1 : 2
        }}
      >
        {emp.email}
      </TableCell>

      <TableCell
        sx={{
          whiteSpace: "nowrap",
          px: isMobile ? 1 : 2
        }}
      >
        {emp.phone}
      </TableCell>

      <TableCell
        sx={{
          px: isMobile ? 1 : 2
        }}
      >
        <Chip
          label={emp.department}
          color="success"
          size="small"
        />
      </TableCell>

      <TableCell
        sx={{
          whiteSpace: "nowrap",
          px: isMobile ? 1 : 2
        }}
      >
        ₹ {Number(emp.salary).toLocaleString()}
      </TableCell>

            <TableCell>
              {emp.file ? (
             <Button
  size={isMobile ? "small" : "medium"}
  variant="outlined"
  fullWidth={isMobile}
  href={`https://employee-management-backend-1694.onrender.com/uploads/${emp.file}`}
  target="_blank"
>
  View
</Button>
              ) : (
                "No File"
              )}
            </TableCell>

            <TableCell
  sx={{
    px: isMobile ? 1 : 2
  }}
>
  <Stack
    direction={isMobile ? "column" : "row"}
    spacing={1}
    justifyContent="center"
  >
    <Button
      size={isMobile ? "small" : "medium"}
      fullWidth={isMobile}
      startIcon={<EditIcon />}
      variant="contained"
      onClick={() => handleEdit(emp)}
    >
      Edit
    </Button>

    <Button
      size={isMobile ? "small" : "medium"}
      fullWidth={isMobile}
      startIcon={<DeleteIcon />}
      variant="contained"
      color="error"
      onClick={() => handleDelete(emp._id)}
    >
      Delete
    </Button>
  </Stack>
</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>

</Paper>
      <EmployeeForm
        open={open}
        handleClose={() => setOpen(false)}
        fetchEmployees={fetchEmployees}
        employee={selectedEmployee}
      />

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
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
}

export default EmployeeTable;