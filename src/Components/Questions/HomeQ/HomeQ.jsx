import { useEffect, useState } from "react";
import { PlusCircle, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../Navbar/Navbar.jsx";
import "./HomeQ.css";



export default function Questions() {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem("token");


    const fetchQuestions = async () => {
        try {
            const res = await fetch("http://localhost:3000/question/all");
            const data = await res.json();
            setQuestions(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchQuestions();
    }, []);

    const removeQuestion = async (questionId) => {
        if (!window.confirm("Delete this question?")) return;

        try {
            await fetch(`http://localhost:3000/question/remove/${questionId}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            setQuestions((prev) => prev.filter((q) => q.questionId !== questionId));
        } catch (e) {
            console.error(e);
        }
    };

    if (loading) return <p className="loading">Loading questions...</p>;

    return (
        <>
            <Navbar />
        <main className="questions-page">
            <div className="questions-header">
                <h1 className="questions-title">All Questions</h1>
                <button
                    className="add-question-btn"
                    onClick={() => navigate("/questions/add")}
                >
                    <PlusCircle size={18} />
                    Add Question
                </button>
            </div>

            {questions.length === 0 && (
                <p className="empty-state">No questions found.</p>
            )}

            <div className="question-list">
                {questions.map((q) => (
                    <div className="question-card" key={q._id}>
                        <div className="question-info">
                            <h3 className="question-title">{q.title}</h3>
                            <p className="qid">ID: {q.questionId}</p>
                            <span className={`difficulty-badge ${q.difficulty}`}>
                {q.difficulty.toUpperCase()}
              </span>
                        </div>

                        <button
                            className="delete-btn"
                            onClick={() => removeQuestion(q.questionId)}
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
