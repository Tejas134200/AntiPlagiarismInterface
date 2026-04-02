import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../../Navbar/Navbar.jsx";
import "./AddStudent.css";

export default function AddStudent() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    rollNo: ""
  });

  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/student/add", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form)
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      alert("Student added successfully ✅");
      navigate("/admin/students");
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="add-student-page">
        <div className="form-container">
          <h1>Add Student</h1>

          <form onSubmit={handleSubmit} className="student-form">
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="rollNo"
              placeholder="Roll Number"
              value={form.rollNo}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            <button type="submit" disabled={loading}>
              {loading ? "Adding..." : "Add Student"}
            </button>
          </form>
        </div>
      </main>
    </>
  );
}