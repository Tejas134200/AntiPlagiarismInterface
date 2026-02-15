import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";
import Navbar from "../../Navbar/Navbar.jsx";

export default function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const login = async (e) => {
        e.preventDefault();

        const res = await fetch("http://localhost:3000/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        const data = await res.json();

        if (res.ok) {
            localStorage.setItem("token", data.token);
            navigate("/questions");
        } else {
            alert(data.error || "Login failed");
        }
    };

    return (
        <main className="admin-login-page">
            {/* Keep navbar consistent */}
            <Navbar />

            <div className="admin-login-wrapper">
                <div className="admin-login-card">
                    <h1 className="admin-title">Admin Login</h1>
                    <p className="admin-subtitle">Manage questions & assessments</p>

                    <form onSubmit={login} className="admin-login-form">
                        <input
                            type="email"
                            placeholder="Admin Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit" className="admin-login-btn">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
