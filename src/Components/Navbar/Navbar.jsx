import React from 'react';
import { Code2, ShieldCheck, Home, LogOut, LockKeyhole, ScanEye, Moon, Sun, LogIn } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import './Navbar.css';
import pic from "../Assets/pic.jpg";
import { useTheme } from "../../ThemeContext.jsx";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("token") || localStorage.getItem("Student_Token");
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
              <Code2 className="logo-icon" size={22} />
              <div className="logo-orb-ring"></div>
              <ScanEye className="logo-icon-secondary" size={12} />
              <LockKeyhole className="logo-icon-tertiary" size={9} />
            </div>
          </div>
          <div className="logo-text">
            <span className="logo-title">API</span>
            <span className="logo-subtitle">Anti Plagiarism Interface</span>
          </div>
        </div>

        {/* Nav Buttons */}
        <div className="nav-buttons">

          <button className="nav-button" onClick={() => navigate('/')}>
            <Home className="nav-icon" size={18} />
            <span>Home</span>
          </button>

          <button className="nav-button theme-toggle-button" onClick={toggleTheme}>
            {theme === "dark"
              ? <Sun className="nav-icon" size={18} />
              : <Moon className="nav-icon" size={18} />
            }
            <span>{theme === "dark" ? 'Light' : 'Dark'}</span>
          </button>

          {isLoggedIn ? (
            <button className="nav-button" onClick={handleLogout}>
              <LogOut className="nav-icon" size={18} />
              <span>Logout</span>
            </button>
          ) : (
            <button className="nav-button" onClick={() => navigate('/auth/StudentLogin')}>
              <LogIn className="nav-icon" size={18} />
              <span>Login</span>
            </button>
          )}

          <div className="nav-divider" />

          <button className="admin-button" onClick={() => navigate('/admin')}>
            <ShieldCheck className="admin-icon" size={18} />
            <span>Admin Portal</span>
          </button>

          <div
            className="college-logo"
            onClick={() => window.open("https://pict.edu", "_blank")}
          >
            <img
              src={pic}
              alt="College Logo"
              className="college-logo-img"
            />
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;