import { useState } from "react";
import axios from "axios";

function AITutor() {

    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);

    function askQuestion(query = question) {

        const prompt = query.trim();

        if (prompt === "") {
            setAnswer("Please enter a question.");
            return;
        }

        setLoading(true);
        setAnswer("");

        axios.post("https://edu-ai-7ip7.onrender.com/api/ai-tutor/", {
            question: prompt
        })
        .then(function (response) {
            const fullText = response.data.answer;
            // 9. Smooth typing stream effect
            let i = 0;
            const timer = setInterval(() => {
                setAnswer(fullText.slice(0, i + 1));
                i++;
                if (i >= fullText.length) clearInterval(timer);
            }, 16);
        })
        .catch(function () {
            setAnswer("Unable to connect to AI Tutor. Please try again later.");
        })
        .finally(function () {
            setLoading(false);
        });
    }

    return (
        <div className="dashboard hero-orchestrated">

            <div className="dashboard-header card-lift">
                <div>
                    <p className="small-title hero-pill">STUDENT LEARNING</p>
                    <h1 className="hero-headline">AI Tutor 🤖</h1>
                    <p className="hero-subtext">Ask questions and get instant, intelligent learning support.</p>
                </div>

                <div className="header-icon floating-element hero-card-enter">
                    🤖
                </div>
            </div>

            <div className="modern-ai-card card-lift featured-card-glow hero-card-enter">

                <div className="ai-top">
                    <span className="ai-round">🤖</span>

                    <span className="ai-label">
                        AI POWERED ASSISTANT
                    </span>
                </div>

                <h2>Ask Your AI Tutor</h2>

                <p>
                    Get instant guidance with Python, React, Django, SQL and other
                    computer science concepts.
                </p>

                <input
                    className="ai-tutor-input"
                    type="text"
                    placeholder="Ask your question..."
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            askQuestion();
                        }
                    }}
                />

                <div className="quick-buttons">
                    <button className="btn-shine" onClick={() => { setQuestion("What is Python?"); askQuestion("What is Python?"); }}>
                        🐍 What is Python?
                    </button>

                    <button className="btn-shine" onClick={() => { setQuestion("What is React?"); askQuestion("What is React?"); }}>
                        ⚛️ What is React?
                    </button>

                    <button className="btn-shine" onClick={() => { setQuestion("What is Django?"); askQuestion("What is Django?"); }}>
                        🌐 What is Django?
                    </button>

                    <button className="btn-shine" onClick={() => { setQuestion("What is SQL?"); askQuestion("What is SQL?"); }}>
                        🗄️ What is SQL?
                    </button>
                </div>

                <button
                    className="ai-button btn-shine"
                    onClick={() => askQuestion()}
                    disabled={loading}
                >
                    {loading ? "Analyzing..." : "Ask AI Tutor ➔"}
                </button>

                <button
                    className="primary-button btn-shine"
                    onClick={() => {
                        setQuestion("");
                        setAnswer("");
                    }}
                >
                    Clear Chat
                </button>

                {/* 9. Three-Dot Typing Indicator While Waiting */}
                {loading && (
                    <div className="typing-dots chat-message-animated" style={{ marginTop: "20px" }}>
                        <span />
                        <span />
                        <span />
                    </div>
                )}

            </div>

            {/* 9. Slide-in Response Display */}
            {answer && !loading && (

                <div className="modern-card card-lift chat-message-animated" style={{ marginTop: "22px" }}>

                    <p className="small-title">
                        AI RESPONSE
                    </p>

                    <h2>💡 Answer</h2>

                    <p style={{ whiteSpace: "pre-wrap" }}>{answer}</p>

                </div>

            )}

        </div>
    );
}

export default AITutor;
