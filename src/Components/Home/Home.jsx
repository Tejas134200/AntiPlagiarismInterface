import React, { useState, useEffect } from 'react';
import { LogIn, PlayCircle ,User} from 'lucide-react';
import './Home.css';
import Navbar from '../Navbar/Navbar';
import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();
  const [typedText, setTypedText] = useState('');
  const fullText = "Coding Assessments";
  const [currentIndex, setCurrentIndex] = useState(0);
  const [text, setText] = useState('');
  const username = localStorage.getItem('Username');

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText((prev) => prev + fullText[currentIndex]);
        setCurrentIndex((prev) => prev + 1);
      }, 100);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex]);

  useEffect(() => {
    setTypedText('');
    setCurrentIndex(0);
  }, []);

  return (
      <main className="home">
        <Navbar />

        {username && (
            <div className="profile-chip" onClick={() => navigate('/profile')}>
              <User size={16} />
              <span>Hi, {username}</span>
            </div>
        )}
        {text && (
            <div className="welcome-master">
              <div className="welcome-sparkle">
                <span className="welcome-icon">✨</span>
                <span className="welcome-text">Welcome,</span>
                <span className="username-glow">{text}</span>
              </div>
            </div>
        )}

        <div className="background-pattern"></div>

        <div className="content-container">
          <div className="content-wrapper">
            <h1 className="main-title">
              Ensuring Integrity in <span className="highlight">{typedText}</span>
            </h1>

            <p className="description">
              Welcome to the Anti Plagiarism Interface (API), your trusted platform for maintaining academic integrity in programming assignments and assessments.
            </p>

            <div className="button-group">
              {/*<button className="primary-button login-button" onClick={() => navigate('/Login')}>*/}
              {/*  <LogIn className="button-icon" />*/}
              {/*  Login*/}
              {/*</button>*/}

              <button className="primary-button start-button" onClick={() => navigate('/Instructions')}>
                <PlayCircle className="button-icon" />
                Start Test
              </button>
            </div>

            <div className="learn-button-wrapper">
              <button className="primary-button learn-button" onClick={() => navigate('/solve/all')}>
                📚 Solve
              </button>
            </div>

            <p className="description bold">
              You must first Log-in then can click Start button
            </p>

            <div className="info-card">
              <h2 className="card-title">About Our Institution</h2>
              <p className="card-text">
                We are committed to fostering an environment of academic excellence and integrity. Our platform helps educators maintain fair assessment practices while providing students with a secure and user-friendly testing environment.
              </p>
            </div>
          </div>
        </div>
        <footer className="site-footer">
          <div className="footer-container">

            <div className="footer-brand">
              <h3>Anti-Plagiarism Interface</h3>
              <p>Ensuring fairness, integrity & transparency in coding assessments.</p>
            </div>

            <div className="footer-links">
              <h4>Quick Links</h4>
              <ul>
                <li onClick={() => navigate('/Instructions')}>Start Test</li>
                <li onClick={() => navigate('/LearnPractice')}>Learn & Practice</li>
                <li onClick={() => navigate('/Help')}>Help</li>
                <li onClick={() => navigate('/Feedback')}>Feedback</li>
              </ul>
            </div>

            <div className="footer-support">
              <h4>Support</h4>
              <p>Email: <span>support@apinterface.com</span></p>
              <p>Report Issues</p>
              <p>Privacy Policy</p>
            </div>

            <div className="footer-credits">
              <h4>Built By</h4>
              <p>Tejas Pokalwar</p>
              <p>Final Year CSE | MERN + DSA + AI</p>
            </div>

          </div>

          <div className="footer-bottom">
            <p>© 2026 Anti-Plagiarism Interface. All rights reserved.</p>
          </div>
        </footer>

      </main>
  );
}

export default Home;
