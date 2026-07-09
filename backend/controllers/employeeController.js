const Employee = require("../models/Employee");



const addEmployee = async (req, res) => {

    try {

        const { name, email, phone, department, salary } = req.body;

    
        if (!name || !email || !phone || !department || !salary) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        
        const existingEmployee = await Employee.findOne({ email });

        if (existingEmployee) {
            return res.status(400).json({
                message: "Employee with this email already exists"
            });
        }

        const employee = await Employee.create({

            name,
            email,
            phone,
            department,
            salary,

            // Save uploaded file name
            file: req.file ? req.file.filename : ""

        });

        res.status(201).json({

            message: "Employee Added Successfully",

            employee

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};



const getEmployees = async (req, res) => {

    try {

        const employees = await Employee.find().sort({ createdAt: -1 });

        res.status(200).json(employees);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};



const getEmployee = async (req, res) => {

    try {

        const employee = await Employee.findById(req.params.id);

        if (!employee) {

            return res.status(404).json({

                message: "Employee Not Found"

            });

        }

        res.status(200).json(employee);

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};



const updateEmployee = async (req, res) => {

    try {

        const employee = await Employee.findById(req.params.id);

        if (!employee) {

            return res.status(404).json({

                message: "Employee Not Found"

            });

        }

        employee.name = req.body.name || employee.name;
        employee.email = req.body.email || employee.email;
        employee.phone = req.body.phone || employee.phone;
        employee.department = req.body.department || employee.department;
        employee.salary = req.body.salary || employee.salary;


        if (req.file) {
            employee.file = req.file.filename;
        }

        await employee.save();

        res.status(200).json({

            message: "Employee Updated Successfully",

            employee

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};



const deleteEmployee = async (req, res) => {

    try {

        const employee = await Employee.findById(req.params.id);

        if (!employee) {

            return res.status(404).json({

                message: "Employee Not Found"

            });

        }

        await employee.deleteOne();

        res.status(200).json({

            message: "Employee Deleted Successfully"

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

module.exports = {

    addEmployee,

    getEmployees,

    getEmployee,

    updateEmployee,

    deleteEmployee

};