import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../api/axios";

import "./Signup.css";

const Signup = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
    });
    useEffect(() => {

        const token = localStorage.getItem("token");

        if (token) {
            navigate("/chat");
        }

    }, []);
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        try {

            const res = await API.post(
                "/auth/signup",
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
                onSubmit={handleSignup}
            >

                <h2>Signup</h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Enter name"
                    onChange={handleChange}
                />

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
                    Signup
                </button>

                <p>
                    Already have account?
                    <Link to="/">
                        Login
                    </Link>
                </p>

            </form>

        </div>
    );
};

export default Signup;