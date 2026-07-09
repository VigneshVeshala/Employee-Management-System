const User = require("../models/User");
const bcrypt = require("bcryptjs");



const getProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        res.status(200).json(user);

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};



const updateProfile = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        const user = await User.findById(req.user.id);

        if (!user) {

            return res.status(404).json({
                message: "User Not Found"
            });

        }

        user.name = name || user.name;
        user.email = email || user.email;

        if (password) {
            user.password = await bcrypt.hash(password, 10);
        }

        await user.save();

        res.status(200).json({

            message: "Profile Updated Successfully",

            user: {

                id: user._id,
                name: user.name,
                email: user.email

            }

        });

    } catch (err) {

        res.status(500).json({
            message: err.message
        });

    }

};

module.exports = {

    getProfile,

    updateProfile

};