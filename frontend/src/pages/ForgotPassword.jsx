import React, { useState } from "react";

import {

    Container,

    Card,

    CardContent,

    Typography,

    TextField,

    Button,

    Snackbar,

    Alert

} from "@mui/material";

import { useNavigate } from "react-router-dom";

import API from "../services/api";

function ForgotPassword() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [snackbar, setSnackbar] = useState({

        open: false,

        severity: "success",

        message: ""

    });

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await API.post("/auth/forgot-password", {

                email,

                password

            });

            setSnackbar({

                open: true,

                severity: "success",

                message: res.data.message

            });

            setTimeout(() => {

                navigate("/");

            }, 2000);

        }

        catch (err) {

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

        <Container maxWidth="sm" sx={{ mt: 8 }}>

            <Card>

                <CardContent>

                    <Typography

                        variant="h4"

                        align="center"

                        gutterBottom

                    >

                        Forgot Password

                    </Typography>

                    <form onSubmit={handleSubmit}>

                        <TextField

                            fullWidth

                            margin="normal"

                            label="Email"

                            value={email}

                            onChange={(e) => setEmail(e.target.value)}

                        />

                        <TextField

                            fullWidth

                            margin="normal"

                            type="password"

                            label="New Password"

                            value={password}

                            onChange={(e) => setPassword(e.target.value)}

                        />

                        <Button

                            fullWidth

                            variant="contained"

                            type="submit"

                            sx={{ mt: 3 }}

                        >

                            Reset Password

                        </Button>

                    </form>

                </CardContent>

            </Card>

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

                >

                    {snackbar.message}

                </Alert>

            </Snackbar>

        </Container>

    );

}

export default ForgotPassword;