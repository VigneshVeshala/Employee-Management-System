const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const upload = require("../middleware/upload");

const {

    addEmployee,

    getEmployees,

    getEmployee,

    updateEmployee,

    deleteEmployee

} = require("../controllers/employeeController");


router.post(
    "/",
    authMiddleware,
    upload.single("file"),
    addEmployee
);


router.get(
    "/",
    authMiddleware,
    getEmployees
);


router.get(
    "/:id",
    authMiddleware,
    getEmployee
);


router.put(
    "/:id",
    authMiddleware,
    upload.single("file"),
    updateEmployee
);


router.delete(
    "/:id",
    authMiddleware,
    deleteEmployee
);

module.exports = router;