import { useState } from "react";
import "./AddQ.css";
import Navbar from "../../Navbar/Navbar.jsx";

export default function AddQuestion() {

    const token = localStorage.getItem("token");
    const [form, setForm] = useState({
        questionId: "",
        title: "",
        description: "",
        difficulty: "easy",
        tags: "",
        testCases: [{ input: "", output: "" }],
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleTestCaseChange = (i, field, value) => {
        const updated = [...form.testCases];
        updated[i][field] = value;
        setForm({ ...form, testCases: updated });
    };

    const addTestCase = () => {
        setForm({
            ...form,
            testCases: [...form.testCases, { input: "", output: "" }],
        });
    };

    const submit = async (e) => {
        e.preventDefault();

        const payload = {
            ...form,
            tags: form.tags.split(",").map((t) => t.trim()),
        };

        const res =await fetch("http://localhost:3000/question/add", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(payload)
        });

        if (res.ok) {
            alert("Question added successfully");
            setForm({
                questionId: "",
                title: "",
                description: "",
                difficulty: "easy",
                tags: "",
                testCases: [{ input: "", output: "" }],
            });
        } else {
            const err = await res.json();
            alert(err.error || "Failed to add question");
        }
    };

    return (
        <>
            <Navbar />
        <main className="add-page">
            <div className="add-container">
                <h1 className="add-title">Add Question</h1>

                <form onSubmit={submit} className="add-form">
                    <input
                        name="questionId"
                        placeholder="Question ID (Q003)"
                        value={form.questionId}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="title"
                        placeholder="Title"
                        value={form.title}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="description"
                        placeholder="Description"
                        value={form.description}
                        onChange={handleChange}
                        rows={4}
                        required
                    />

                    <select
                        name="difficulty"
                        value={form.difficulty}
                        onChange={handleChange}
                    >
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                    </select>

                    <input
                        name="tags"
                        placeholder="Tags (comma separated)"
                        value={form.tags}
                        onChange={handleChange}
                    />

                    <h4 className="tc-heading">Test Cases</h4>

                    {form.testCases.map((tc, i) => (
                        <div key={i} className="tc-row">
                            <input
                                placeholder="Input"
                                value={tc.input}
                                onChange={(e) =>
                                    handleTestCaseChange(i, "input", e.target.value)
                                }
                                required
                            />
                            <input
                                placeholder="Output"
                                value={tc.output}
                                onChange={(e) =>
                                    handleTestCaseChange(i, "output", e.target.value)
                                }
                                required
                            />
                        </div>
                    ))}

                    <button type="button" onClick={addTestCase} className="add-tc">
                        + Add Test Case
                    </button>

                    <button type="submit" className="submit-btn">
                        Add Question
                    </button>
                </form>
            </div>
        </main>
            </>
    );
}
