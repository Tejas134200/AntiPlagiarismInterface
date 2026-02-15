import React from 'react';
import { Code2, ShieldCheck, Home, LogOut, LockKeyhole, ScanEye, Moon, Sun, LogIn } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import './Navbar.css';
import pic from "../Assets/pic.jpg";
import { useTheme } from "../../ThemeContext.jsx";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token")||localStorage.getItem("Student_Token");
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="logo-container" onClick={() => navigate('/')}>
            <div className="logo-orb">
              <div className="logo-orb-inner">
                <Code2 className="logo-icon" size={28} />
                <div className="logo-orb-ring"></div>
                <ScanEye className="logo-icon-secondary" size={14} />
                <LockKeyhole className="logo-icon-tertiary" size={10} />
              </div>
            </div>
            <div className="logo-text">
              <span className="logo-title">API</span>
              <span className="logo-subtitle">ANTI PLAGIARISM INTERFACE</span>
            </div>
          </div>

          <div className="nav-buttons">
            <button className="nav-button" onClick={() => navigate('/')}>
              <Home className="nav-icon" size={20} />
              <span>Home</span>
            </button>

            <button className="nav-button theme-toggle-button" onClick={toggleTheme}>
              {theme === "dark" ? <Sun className="nav-icon" size={20} /> : <Moon className="nav-icon" size={20} />}
              <span>{theme === "dark" ? 'Light Mode' : 'Dark Mode'}</span>
            </button>

            {isLoggedIn ? (
                <button className="nav-button" onClick={handleLogout}>
                  <LogOut className="nav-icon" size={20} />
                  <span>Logout</span>
                </button>
            ) : (
                <button className="nav-button" onClick={() => navigate('/auth/StudentLogin')}>
                  <LogIn className="nav-icon" size={20} />
                  <span>Login</span>
                </button>
            )}

            <button className="admin-button" onClick={() => navigate('/questions')}>
              <ShieldCheck className="admin-icon" size={20} />
              <span>Admin Portal</span>
            </button>

            <div className="college-logo">
              <img
                  src={pic}
                  alt="College Logo"
                  className="college-logo-img"
                  onClick={() => window.open("https://pict.edu", "_blank")}
              />
            </div>
          </div>
        </div>
      </nav>
  );
}

export default Navbar;
