import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import Navbar from "../Navbar/Navbar.jsx";
import "./SolvePage.css";

export default function SolvePage() {
    const { id } = useParams();
    const [question, setQuestion] = useState(null);
    const [loading, setLoading] = useState(true);
    const [code, setCode] = useState("// Write your solution here...\n\nfunction solve() {\n\n}");

    useEffect(() => {
        const fetchQuestionData = async () => {
            try {
                const res = await fetch(`http://localhost:3000/question/${id}`);
                const data = await res.json();
                setQuestion(data);
            } catch (e) {
                console.error("Error fetching question:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestionData();
    }, [id]);

    if (loading) return <div className="solve-loader">Loading challenge...</div>;
    if (!question) return <div className="solve-error">Question not found.</div>;

    return (
        <div className="solve-page">
            <Navbar />
            <div className="solve-content">
                {/* Left Side: Description */}
                <aside className="description-panel">
                    <div className="panel-header">
                        <span className={`diff-badge ${question.difficulty}`}>
                            {question.difficulty.toUpperCase()}
                        </span>
                        <h2 className="q-title">{question.questionId}: {question.title}</h2>
                    </div>

                    <div className="description-body">
                        <p className="q-text">{question.description}</p>

                        <div className="tags-container">
                            {question.tags.map(tag => (
                                <span key={tag} className="tag">#{tag}</span>
                            ))}
                        </div>

                        <hr className="divider" />

                        <div className="test-cases">
                            <h3>Test Cases</h3>
                            {question.testCases.map((tc, index) => (
                                <div key={index} className="case-card">
                                    <div className="case-item">
                                        <strong>Input:</strong> <code>{tc.input}</code>
                                    </div>
                                    <div className="case-item">
                                        <strong>Output:</strong> <code>{tc.output}</code>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Right Side: Editor */}
                <section className="editor-panel">
                    <div className="editor-header">
                        <select className="lang-select">
                            <option>JavaScript</option>
                            <option>Python</option>
                            <option>Java</option>
                        </select>
                        <button className="run-btn">Run Code</button>
                        <button className="submit-btn">Submit</button>
                    </div>

                    <div className="editor-wrapper">
                        <Editor
                            height="100%"
                            theme="vs-dark"
                            defaultLanguage="javascript"
                            value={code}
                            onChange={(value) => setCode(value)}
                            options={{
                                fontSize: 14,
                                minimap: { enabled: false },
                                scrollBeyondLastLine: false,
                                automaticLayout: true,
                            }}
                        />
                    </div>
                </section>
            </div>
        </div>
    );
}