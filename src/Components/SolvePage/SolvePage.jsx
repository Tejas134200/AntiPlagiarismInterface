import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Editor from "@monaco-editor/react";
import Navbar from "../Navbar/Navbar.jsx";
import "./SolvePage.css";

const LANGUAGES = [
    { label: "JavaScript", value: "javascript", id: "js" },
    { label: "Python", value: "python", id: "python" },
    { label: "C++", value: "cpp", id: "cpp" },
    { label: "Java", value: "java", id: "java" },
];

const DEFAULT_CODE = {
    js: "// Write your solution here\nfunction solve(input) {\n  \n}\n",
    python: "# Write your solution here\ndef solve(input):\n    pass\n",
    cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}\n',
    java: 'public class Solution {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}\n',
};

export default function SolvePage() {
    const { id } = useParams();
    const [question, setQuestion] = useState(null);
    const [loading, setLoading] = useState(true);
    const [lang, setLang] = useState(LANGUAGES[2]); // default: C++
    const [code, setCode] = useState(DEFAULT_CODE["cpp"]);
    const [customInput, setCustomInput] = useState("");
    const [output, setOutput] = useState(null);
    const [running, setRunning] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState("testcases"); // 'testcases' | 'output'
    const [runStatus, setRunStatus] = useState(null); // 'success' | 'error' | null
    const outputRef = useRef(null);

    useEffect(() => {
        const fetchQuestionData = async () => {
            try {
                const res = await fetch(`http://localhost:3000/question/${id}`);
                const data = await res.json();
                setQuestion(data);
                if (data.testCases?.[0]) {
                    setCustomInput(data.testCases[0].input);
                }
            } catch (e) {
                console.error("Error fetching question:", e);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestionData();
    }, [id]);

    const handleLangChange = (e) => {
        const selected = LANGUAGES.find((l) => l.value === e.target.value);
        setLang(selected);
        setCode(DEFAULT_CODE[selected.id]);
        setOutput(null);
        setRunStatus(null);
    };

    const handleRun = async () => {
        setRunning(true);
        setOutput(null);
        setRunStatus(null);
        setActiveTab("output");

        try {

            console.log(JSON.stringify({
    language: lang.id,
    code,
    input: customInput,
}));
            const res = await fetch("http://localhost:5000/run", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    language: lang.id,
                    code,
                    input: customInput,
                }),
            });

            const data = await res.json();

            if (data.error || data.stderr) {
                setOutput(data.error || data.stderr);
                setRunStatus("error");
            } else {
                setOutput(data.output ?? data.stdout ?? JSON.stringify(data));
                setRunStatus("success");
            }
        } catch (e) {
            setOutput(`Failed to connect to execution server.\n${e.message}`);
            setRunStatus("error");
        } finally {
            setRunning(false);
            setTimeout(() => outputRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
        }
    };

    const handleSubmit = async () => {
        setSubmitting(true);
        setActiveTab("output");
        setOutput("Judging your submission...");
        setRunStatus(null);

        try {
            const results = await Promise.all(
                (question.testCases || []).map(async (tc) => {
                    const res = await fetch("http://localhost:5000/run", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ language: lang.id, code, input: tc.input }),
                    });
                    const data = await res.json();
                    const actual = (data.output ?? data.stdout ?? "").trim();
                    const expected = tc.output.trim();
                    return { input: tc.input, expected, actual, pass: actual === expected };
                })
            );

            const allPass = results.every((r) => r.pass);
            setRunStatus(allPass ? "success" : "error");

            const lines = results.map((r, i) =>
                `Test ${i + 1}: ${r.pass ? "✓ PASS" : "✗ FAIL"}\n  Input:    ${r.input}\n  Expected: ${r.expected}\n  Got:      ${r.actual}`
            );
            setOutput(
                (allPass ? "🎉 All test cases passed!\n\n" : "❌ Some test cases failed.\n\n") + lines.join("\n\n")
            );
        } catch (e) {
            setOutput(`Submission error: ${e.message}`);
            setRunStatus("error");
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return (
            <div className="sp-loader">
                <div className="sp-loader-inner">
                    <div className="sp-spinner" />
                    <span>Loading challenge...</span>
                </div>
            </div>
        );
    }
    if (!question) {
        return (
            <div className="sp-loader">
                <div className="sp-loader-inner sp-error-msg">Question not found.</div>
            </div>
        );
    }

    return (
        <div className="sp-root">
            <Navbar />
            <div className="sp-body">

                {/* ── LEFT PANEL ── */}
                <aside className="sp-left">
                    <div className="sp-left-scroll">
                        <div className="sp-meta">
                            <span className={`sp-badge sp-badge--${question.difficulty}`}>
                                {question.difficulty?.toUpperCase()}
                            </span>
                            <span className="sp-qid">#{question.questionId}</span>
                        </div>

                        <h1 className="sp-title">{question.title}</h1>

                        <p className="sp-desc">{question.description}</p>

                        {question.tags?.length > 0 && (
                            <div className="sp-tags">
                                {question.tags.map((t) => (
                                    <span key={t} className="sp-tag">{t}</span>
                                ))}
                            </div>
                        )}

                        <div className="sp-divider" />

                        <div className="sp-section-label">Examples</div>
                        {question.testCases?.map((tc, i) => (
                            <div key={i} className="sp-case">
                                <div className="sp-case-row">
                                    <span className="sp-case-label">Input</span>
                                    <code className="sp-case-code">{tc.input}</code>
                                </div>
                                <div className="sp-case-row">
                                    <span className="sp-case-label">Output</span>
                                    <code className="sp-case-code sp-case-out">{tc.output}</code>
                                </div>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* ── RIGHT PANEL ── */}
                <section className="sp-right">

                    {/* Toolbar */}
                    <div className="sp-toolbar">
                        <div className="sp-lang-wrap">
                            <span className="sp-lang-icon">⌥</span>
                            <select className="sp-lang-select" value={lang.value} onChange={handleLangChange}>
                                {LANGUAGES.map((l) => (
                                    <option key={l.value} value={l.value}>{l.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="sp-actions">
                            <button
                                className="sp-btn sp-btn--run"
                                onClick={handleRun}
                                disabled={running || submitting}
                            >
                                {running ? (
                                    <><span className="sp-btn-spinner" /> Running…</>
                                ) : (
                                    <><span className="sp-btn-icon">▶</span> Run</>
                                )}
                            </button>
                            <button
                                className="sp-btn sp-btn--submit"
                                onClick={handleSubmit}
                                disabled={running || submitting}
                            >
                                {submitting ? (
                                    <><span className="sp-btn-spinner" /> Judging…</>
                                ) : (
                                    <><span className="sp-btn-icon">⬆</span> Submit</>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Editor */}
                    <div className="sp-editor-wrap">
                        <Editor
                            height="100%"
                            theme="vs-dark"
                            language={lang.value}
                            value={code}
                            onChange={(v) => setCode(v)}
                            options={{
                                fontSize: 14,
                                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                                fontLigatures: true,
                                minimap: { enabled: false },
                                scrollBeyondLastLine: false,
                                automaticLayout: true,
                                lineNumbersMinChars: 3,
                                padding: { top: 16, bottom: 16 },
                                renderLineHighlight: "gutter",
                                bracketPairColorization: { enabled: true },
                            }}
                        />
                    </div>

                    {/* Bottom Panel */}
                    <div className="sp-bottom">
                        <div className="sp-tabs">
                            <button
                                className={`sp-tab ${activeTab === "testcases" ? "sp-tab--active" : ""}`}
                                onClick={() => setActiveTab("testcases")}
                            >
                                Custom Input
                            </button>
                            <button
                                className={`sp-tab ${activeTab === "output" ? "sp-tab--active" : ""}`}
                                onClick={() => setActiveTab("output")}
                            >
                                Output
                                {runStatus && (
                                    <span className={`sp-tab-dot sp-tab-dot--${runStatus}`} />
                                )}
                            </button>
                        </div>

                        <div className="sp-panel-body">
                            {activeTab === "testcases" && (
                                <textarea
                                    className="sp-input-area"
                                    value={customInput}
                                    onChange={(e) => setCustomInput(e.target.value)}
                                    placeholder="Enter custom input here..."
                                    spellCheck={false}
                                />
                            )}

                            {activeTab === "output" && (
                                <div
                                    ref={outputRef}
                                    className={`sp-output-area ${runStatus ? `sp-output--${runStatus}` : ""}`}
                                >
                                    {running || submitting ? (
                                        <div className="sp-output-loading">
                                            <div className="sp-spinner sp-spinner--sm" />
                                            <span>{running ? "Executing code…" : "Judging all test cases…"}</span>
                                        </div>
                                    ) : output ? (
                                        <pre className="sp-output-pre">{output}</pre>
                                    ) : (
                                        <span className="sp-output-placeholder">
                                            Run your code to see output here.
                                        </span>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}