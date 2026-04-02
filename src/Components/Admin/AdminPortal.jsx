import { Users, FileText, ClipboardList } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../Navbar/Navbar.jsx";
import "./AdminPortal.css";

export default function AdminPortal() {
  const navigate = useNavigate();

  const options = [
    {
      title: "Students",
      icon: <Users size={26} />,
      path: "/admin/students"
    },
    {
      title: "Questions",
      icon: <FileText size={26} />,
      path: "/admin/questions"
    },
    {
      title: "Tests",
      icon: <ClipboardList size={26} />,
      path: "/admin/test"
    }
  ];

  return (
    <>
      <Navbar />
      <main className="admin-page">
        <h1 className="admin-title">Admin Portal</h1>

        <div className="admin-grid">
          {options.map((opt, idx) => (
            <div
              key={idx}
              className="admin-card"
              onClick={() => navigate(opt.path)}
            >
              <div className="admin-icon">{opt.icon}</div>
              <h3>{opt.title}</h3>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}