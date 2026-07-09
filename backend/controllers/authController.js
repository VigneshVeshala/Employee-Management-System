const User = require("../models/User");
const bcrypt = require("bcryptjs");
const generateToken = require("../utils/jwt");

// ================= REGISTER =================

const register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {

            return res.status(400).json({
                message: "User already exists"
            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await User.create({

            name,
            email,
            password: hashedPassword

        });

        res.status(201).json({

            message: "User Registered Successfully",

            user: {

                id: user._id,
                name: user.name,
                email: user.email

            }

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// ================= LOGIN =================

const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                message: "Email and Password are required"

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                message: "User not found"

            });

        }

        const match = await bcrypt.compare(password, user.password);

        if (!match) {

            return res.status(401).json({

                message: "Invalid Password"

            });

        }

        const token = generateToken(user._id);

        res.status(200).json({

            message: "Login Successful",

            token,

            user: {

                id: user._id,
                name: user.name,
                email: user.email

            }

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

// ================= FORGOT PASSWORD =================

const forgotPassword = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {

            return res.status(400).json({

                message: "Email and New Password are required"

            });

        }

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({

                message: "User not found"

            });

        }

        const hashedPassword = await bcrypt.hash(password, 10);

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({

            message: "Password updated successfully"

        });

    }

    catch (err) {

        res.status(500).json({

            message: err.message

        });

    }

};

module.exports = {

    register,

    login,

    forgotPassword

};