import { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar.jsx";
import "./HomeQu.css";
import {useNavigate} from "react-router-dom";

export default function Questions() {
    const [questions, setQuestions] = useState([]);
    const [filtered, setFiltered] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const navigate = useNavigate();

    const fetchQuestions = async () => {
        try {
            const res = await fetch("http://localhost:3000/question/all");
            const data = await res.json();
            setQuestions(data);
            setFiltered(data);
        } catch (e) {
            console.error("Failed to fetch:", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuestions();
    }, []);

    useEffect(() => {
        let result = questions;

        // Apply Difficulty Filter
        if (filter !== "all") {
            result = result.filter(q => q.difficulty.toLowerCase() === filter);
        }

        // Apply Search Filter
        if (search) {
            result = result.filter(q =>
                q.title.toLowerCase().includes(search.toLowerCase()) ||
                q.questionId.toString().includes(search)
            );
        }

        setFiltered(result);
    }, [filter, search, questions]);

    return (
        <div className="page-wrapper">
            <Navbar />
            <main className="questions-container">
                <header className="questions-header">
                    <div className="header-content">
                        <h1 className="main-title">Problemset</h1>
                        <p className="subtitle">Master your skills with our curated challenges.</p>
                    </div>

                    <div className="controls-section">
                        <div className="search-wrapper">
                            <input
                                type="text"
                                placeholder="Search questions..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="search-input"
                            />
                        </div>

                        <div className="filter-tabs">
                            {["all", "easy", "medium", "hard"].map((lvl) => (
                                <button
                                    key={lvl}
                                    className={`filter-tab ${filter === lvl ? "active" : ""}`}
                                    onClick={() => setFilter(lvl)}
                                >
                                    {lvl.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                </header>

                {loading ? (
                    <div className="loading-container">
                        <div className="spinner"></div>
                        <p>Loading challenges...</p>
                    </div>
                ) : filtered.length === 0 ? (
                    <div className="empty-state">
                        <p>No questions match your criteria.</p>
                        <button onClick={() => {setFilter("all"); setSearch("");}} className="reset-btn">Reset Filters</button>
                    </div>
                ) : (
                    <div className="question-grid">
                        {filtered.map((q) => (
                            <div className="question-card" key={q._id}>
                                <div className="card-top">
                                    <span className={`difficulty-dot ${q.difficulty}`}></span>
                                    <span className="question-id">#{q.questionId}</span>
                                </div>
                                <h3 className="question-card-title">{q.title}</h3>
                                <div className="card-footer">
                                    <span className={`difficulty-label ${q.difficulty}`}>
                                        {q.difficulty}
                                    </span>
                                    <button className="solve-btn" onClick={()=>{navigate(`/solve/q/${q.questionId}`)}}>Solve</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
}