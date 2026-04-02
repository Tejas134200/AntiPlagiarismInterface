import { useEffect, useState } from "react";
import { Trash2, UserPlus } from "lucide-react"; // Added UserPlus icon
import { Link } from "react-router-dom"; // Import Link
import Navbar from "../../Navbar/Navbar.jsx";
import "./Students.css";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchStudents = async () => {
    try {
      const res = await fetch("http://localhost:3000/student/all", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      setStudents(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const removeStudent = async (rollNo) => {
    if (!window.confirm("Delete this student?")) return;

    try {
      await fetch(`http://localhost:3000/student/remove/${rollNo}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      setStudents((prev) => prev.filter((s) => s.rollNo !== rollNo));
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <p className="loading">Loading students...</p>;

  return (
    <>
      <Navbar />
      <main className="questions-page">
        <div className="questions-header">
          <h1 className="questions-title">All Students</h1>
          {/* New Add Student Button */}
          <Link to="/admin/students/add" className="add-student-btn">
            <UserPlus size={18} />
            Add Student
          </Link>
        </div>

        {students.length === 0 && (
          <p className="empty-state">No students found.</p>
        )}

        <div className="question-list">
          {students.map((s) => (
            <div className="question-card" key={s._id}>
              <div className="question-info">
                <h3 className="question-title">Roll No: {s.rollNo}</h3>
                <p className="qid">{s.email}</p>

                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "10px" }}>
                  <span className="difficulty-badge easy">
                    Easy: {s.questionsSolved?.easy || 0}
                  </span>
                  <span className="difficulty-badge medium">
                    Medium: {s.questionsSolved?.medium || 0}
                  </span>
                  <span className="difficulty-badge hard">
                    Hard: {s.questionsSolved?.hard || 0}
                  </span>
                </div>
              </div>

              <button
                className="delete-btn"
                onClick={() => removeStudent(s.rollNo)}
              >
                <Trash2 size={16} />
                Remove
              </button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}