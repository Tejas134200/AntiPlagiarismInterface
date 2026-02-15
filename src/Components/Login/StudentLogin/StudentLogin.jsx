import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../Navbar/Navbar";
import "./StudentLogin.css";

export default function StudentLogin() {
    const [rollNo, setRollNo] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const login = async (e) => {
        e.preventDefault();

        try {
            const res = await fetch("http://localhost:3000/student/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ rollNo, password }),
            });

            const data = await res.json();

            if (res.ok) {
                localStorage.setItem("Student_Token", data.token);
                localStorage.setItem("Username",data.rollNo);
                navigate("/"); // or "/instructions" or "/dashboard"
            } else {
                alert(data.error || "Invalid credentials");
            }
        } catch (err) {
            alert("Network error. Please try again.");
        }
    };

    return (
        <main className="student-login-page">
            <Navbar />

            <div className="student-login-wrapper">
                <div className="student-login-card">
                    <h1 className="student-title">Student Login</h1>
                    <p className="student-subtitle">Enter your roll number to continue</p>

                    <form onSubmit={login} className="student-login-form">
                        <input
                            type="text"
                            placeholder="Roll Number"
                            value={rollNo}
                            onChange={(e) => setRollNo(e.target.value)}
                            required
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <button type="submit" className="student-login-btn">
                            Login
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
