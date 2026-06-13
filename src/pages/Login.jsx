import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import API from "../api/axios";

import "./Login.css";

const Login = () => {
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (token) {
            navigate("/chat");
        }

    }, []);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {

            const res = await API.post(
                "/auth/login",
                formData
            );

            localStorage.setItem(
                "token",
                res.data.token
            );

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            navigate("/chat");

        } catch (error) {
            console.log(error);
            alert(error.response.data.message);
        }
    };

    return (
        <div className="auth-container">

            <form
                className="auth-form"
                onSubmit={handleLogin}
            >

                <h2>Login</h2>

                <input
                    type="email"
                    name="email"
                    placeholder="Enter email"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Enter password"
                    onChange={handleChange}
                />

                <button type="submit">
                    Login
                </button>

                <p>
                    Don't have account?
                    <Link to="/signup">
                        Signup
                    </Link>
                </p>

            </form>

        </div>
    );
};

export default Login;