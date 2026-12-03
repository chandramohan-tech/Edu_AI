import { useEffect, useState, useMemo, useCallback } from "react";
import axios from "axios";
import "./Quizzes.css";

const quizQuestions = [
    {
        id: "q1",
        category: "Backend Development",
        question: "Which language are we using for the backend?",
        options: ["Java", "Python", "PHP"],
        correctAnswer: "Python",
        explanation: "Python powers the backend using Django REST Framework for rapid, secure, and scalable API development."
    },
    {
        id: "q2",
        category: "Frontend Development",
        question: "Which library are we using for frontend?",
        options: ["React", "Django", "MySQL"],
        correctAnswer: "React",
        explanation: "React is the frontend library utilized to create responsive, modular, component-based user interfaces."
    },
    {
        id: "q3",
        category: "Database & Storage",
        question: "Which database can we use?",
        options: ["Python", "React", "MySQL"],
        correctAnswer: "MySQL",
        explanation: "MySQL is a relational database management system (RDBMS) suitable for storing structured application data."
    }
];

function Quizzes() {
    const [score, setScore] = useState(0);
    const [submitted, setSubmitted] = useState(false);
    const [results, setResults] = useState([]);
    const [validationMessage, setValidationMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showReview, setShowReview] = useState(false);
    const [answers, setAnswers] = useState({
        q1: "",
        q2: "",
        q3: ""
    });

    const studentId = localStorage.getItem("student_id");

    const loadResults = useCallback(() => {
        axios
            .get("https://edu-ai-7ip7.onrender.com/api/quiz-results/")
            .then(function (response) {
                const myResults = response.data.filter(function (result) {
                    return String(result.student) === String(studentId);
                });
                setResults(myResults);
            })
            .catch(function (error) {
                console.log("Failed to load quiz results:", error);
            });
    }, [studentId]);

    useEffect(function () {
        loadResults();
    }, [loadResults]);

    // Quick stats calculations
    const stats = useMemo(() => {
        const totalAttempts = results.length;
        if (totalAttempts === 0) {
            return {
                totalAttempts: 0,
                bestScore: 0,
                bestPercent: 0,
                averagePercent: 0,
                latestAttempt: null
            };
        }

        const scores = results.map((r) => (r.score / r.total) * 100);
        const bestPercent = Math.round(Math.max(...scores));
        const bestScoreObj = results.reduce(
            (prev, curr) => (curr.score > prev.score ? curr : prev),
            results[0]
        );
        const avg = Math.round(
            scores.reduce((sum, val) => sum + val, 0) / totalAttempts
        );

        return {
            totalAttempts,
            bestScore: bestScoreObj.score,
            bestPercent,
            averagePercent: avg,
            latestAttempt: results[results.length - 1]
        };
    }, [results]);

    // Live progress of current test
    const answeredCount = useMemo(() => {
        return Object.values(answers).filter((val) => Boolean(val)).length;
    }, [answers]);

    const progressPercentage = Math.round(
        (answeredCount / quizQuestions.length) * 100
    );

    function handleOptionSelect(questionId, value) {
        setAnswers((prev) => ({
            ...prev,
            [questionId]: prev[questionId] === value ? "" : value
        }));
        if (validationMessage) {
            setValidationMessage("");
        }
    }

    function resetChoices() {
        setAnswers({
            q1: "",
            q2: "",
            q3: ""
        });
        setValidationMessage("");
        setSuccessMessage("");
    }

    function retakeQuiz() {
        resetChoices();
        setSubmitted(false);
        setShowReview(false);
        setScore(0);
        window.scrollTo({ top: 180, behavior: "smooth" });
    }

    function submitQuiz() {
        const unansweredQuestion = quizQuestions.find(function (question) {
            return !answers[question.id];
        });

        if (unansweredQuestion) {
            setValidationMessage(
                "Please answer all questions before submitting the quiz."
            );
            setSuccessMessage("");
            return;
        }

        setValidationMessage("");
        setSuccessMessage("");
        setIsSubmitting(true);

        let totalScore = 0;
        quizQuestions.forEach(function (question) {
            if (answers[question.id] === question.correctAnswer) {
                totalScore++;
            }
        });

        axios
            .post("https://edu-ai-7ip7.onrender.com/api/quiz-results/", {
                student: studentId,
                score: totalScore,
                total: quizQuestions.length
            })
            .then(function () {
                setScore(totalScore);
                setSubmitted(true);
                setShowReview(true);
                setSuccessMessage("Quiz submitted and saved successfully!");
                loadResults();
            })
            .catch(function () {
                setValidationMessage("Failed to save quiz result. Please try again.");
            })
            .finally(function () {
                setIsSubmitting(false);
            });
    }

    // Helper for formatting date strings
    function formatDate(dateStr) {
        if (!dateStr) return "Recent";
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return dateStr;
            return date.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            });
        } catch {
            return dateStr;
        }
    }

    const optionLetters = ["A", "B", "C", "D"];

    return (
        <div className="dashboard hero-orchestrated">
            <div className="quiz-wrapper">

                {/* Header Banner */}
                <div className="quiz-header-card card-lift">
                    <div>
                        <span className="quiz-header-pill hero-pill">
                            ⚡ Continuous Learning & Assessment
                        </span>
                        <h1 className="quiz-header-title hero-headline">
                            Interactive Quizzes 📝
                        </h1>
                        <p className="quiz-header-subtitle hero-subtext">
                            Evaluate your full-stack knowledge, test your skills, and track your performance growth over time.
                        </p>
                    </div>

                    <div className="quiz-header-badge floating-element hero-card-enter" title="Assessment Hub">
                        🎯
                    </div>
                </div>

                {/* Quick Performance Metrics Grid */}
                <div className="quiz-stats-grid hero-card-enter">
                    <div className="quiz-stat-card card-lift">
                        <div className="quiz-stat-icon-wrap icon-purple">
                            📝
                        </div>
                        <div className="quiz-stat-info">
                            <span className="quiz-stat-label">Total Attempts</span>
                            <span className="quiz-stat-value">
                                {stats.totalAttempts} {stats.totalAttempts === 1 ? "Quiz" : "Quizzes"}
                            </span>
                        </div>
                    </div>

                    <div className="quiz-stat-card card-lift">
                        <div className="quiz-stat-icon-wrap icon-amber">
                            🏆
                        </div>
                        <div className="quiz-stat-info">
                            <span className="quiz-stat-label">Best Score</span>
                            <span className="quiz-stat-value">
                                {stats.totalAttempts > 0
                                    ? `${stats.bestScore} / 3 (${stats.bestPercent}%)`
                                    : "—"}
                            </span>
                        </div>
                    </div>

                    <div className="quiz-stat-card card-lift">
                        <div className="quiz-stat-icon-wrap icon-emerald">
                            📈
                        </div>
                        <div className="quiz-stat-info">
                            <span className="quiz-stat-label">Average Accuracy</span>
                            <span className="quiz-stat-value">
                                {stats.totalAttempts > 0
                                    ? `${stats.averagePercent}%`
                                    : "—"}
                            </span>
                        </div>
                    </div>

                    <div className="quiz-stat-card card-lift">
                        <div className="quiz-stat-icon-wrap icon-cyan">
                            ⚡
                        </div>
                        <div className="quiz-stat-info">
                            <span className="quiz-stat-label">Current Progress</span>
                            <span className="quiz-stat-value">
                                {answeredCount} of {quizQuestions.length} Done
                            </span>
                        </div>
                    </div>
                </div>

                {/* Celebration Card (Shown when quiz is submitted) */}
                {submitted && (
                    <div className="quiz-celebration-card card-lift chat-message-animated">
                        <div className="quiz-celebration-grid">
                            <div className="celebration-left">
                                <div className="celebration-trophy floating-element">
                                    {score === 3 ? "🏆" : score === 2 ? "🌟" : "💪"}
                                </div>
                                <div className="celebration-texts">
                                    <span className="quiz-header-pill">
                                        {score === 3
                                            ? "Perfect Score!"
                                            : score === 2
                                            ? "Great Performance!"
                                            : "Good Effort!"}
                                    </span>
                                    <h3>
                                        {score === 3
                                            ? "Mastery Achieved! All Answers Correct."
                                            : score === 2
                                            ? "Solid understanding! Just one question off."
                                            : "Review the answers below to strengthen your fundamentals."}
                                    </h3>
                                    <p>
                                        Your quiz attempt has been recorded to your learning record.
                                    </p>
                                </div>
                            </div>

                            <div className="celebration-score-pill">
                                <div className="score-number">
                                    {score} / {quizQuestions.length}
                                </div>
                                <div className="score-percent">
                                    {Math.round((score / quizQuestions.length) * 100)}% Accuracy
                                </div>
                            </div>
                        </div>

                        <div className="celebration-actions">
                            <button
                                className="quiz-btn-review btn-shine"
                                onClick={() => setShowReview(!showReview)}
                            >
                                {showReview ? "▲ Hide Answer Details" : "▼ Review Answer Breakdown"}
                            </button>

                            <button
                                className="quiz-btn-retake btn-shine"
                                onClick={retakeQuiz}
                            >
                                🔄 Retake Quiz
                            </button>
                        </div>

                        {/* Detailed Answer Breakdown Accordion */}
                        {showReview && (
                            <div className="quiz-review-container">
                                {quizQuestions.map((q, idx) => {
                                    const isCorrect = answers[q.id] === q.correctAnswer;
                                    return (
                                        <div
                                            className={`quiz-review-card chat-message-animated ${
                                                isCorrect ? "quiz-answer-correct" : "quiz-answer-incorrect"
                                            }`}
                                            key={q.id}
                                        >
                                            <div className="review-card-head">
                                                <span className="review-q-num">
                                                    Question {idx + 1}: {q.question}
                                                </span>
                                                <span
                                                    className={`review-badge ${
                                                        isCorrect
                                                            ? "badge-correct"
                                                            : "badge-incorrect"
                                                    }`}
                                                >
                                                    {isCorrect ? "✓ Correct" : "✗ Incorrect"}
                                                </span>
                                            </div>

                                            <div className="review-answers-compare">
                                                <div className="answer-row">
                                                    <span className="answer-label">Your Answer:</span>
                                                    <strong
                                                        style={{
                                                            color: isCorrect ? "#059669" : "#dc2626"
                                                        }}
                                                    >
                                                        {answers[q.id] || "None selected"}
                                                    </strong>
                                                </div>
                                                {!isCorrect && (
                                                    <div className="answer-row">
                                                        <span className="answer-label">Correct Answer:</span>
                                                        <strong style={{ color: "#059669" }}>
                                                            {q.correctAnswer}
                                                        </strong>
                                                    </div>
                                                )}
                                            </div>

                                            {q.explanation && (
                                                <div className="review-explanation">
                                                    💡 <strong>Insight:</strong> {q.explanation}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}

                {/* Active Quiz Card */}
                <div className="quiz-main-card card-lift featured-card-glow">
                    <div className="quiz-card-head">
                        <div className="quiz-card-intro">
                            <span className="quiz-header-pill">
                                Module Knowledge Check
                            </span>
                            <h2>Full-Stack Foundations Assessment</h2>
                            <p>
                                Select the correct option for each question. Answers can be modified anytime before submission.
                            </p>
                        </div>

                        <div className="quiz-progress-pill">
                            📊 {answeredCount} / {quizQuestions.length} Answered ({progressPercentage}%)
                        </div>
                    </div>

                    {/* Progress track */}
                    <div className="quiz-progress-track">
                        <div
                            className="quiz-progress-fill quiz-progress-bar-animated"
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>

                    {/* Question List */}
                    <div className="quiz-questions-list">
                        {quizQuestions.map(function (question, index) {
                            return (
                                <div className="quiz-q-box" key={question.id}>
                                    <div className="quiz-q-top">
                                        <span className="quiz-q-chip">
                                            Question 0{index + 1}
                                        </span>
                                        <span className="quiz-q-category">
                                            {question.category}
                                        </span>
                                    </div>

                                    <h3 className="quiz-q-title">
                                        {question.question}
                                    </h3>

                                    <div className="quiz-options-grid">
                                        {question.options.map(function (option, optIdx) {
                                            const isSelected = answers[question.id] === option;

                                            return (
                                                <button
                                                    type="button"
                                                    key={option}
                                                    className={`quiz-opt-btn ${
                                                        isSelected ? "is-active" : ""
                                                    }`}
                                                    onClick={() =>
                                                        handleOptionSelect(question.id, option)
                                                    }
                                                >
                                                    <span className="quiz-opt-letter">
                                                        {optionLetters[optIdx]}
                                                    </span>
                                                    <span className="quiz-opt-text">
                                                        {option}
                                                    </span>
                                                    <span className="quiz-opt-check">
                                                        ✓
                                                    </span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Actions Row */}
                    <div className="quiz-actions-row">
                        <button
                            type="button"
                            className="quiz-btn-submit btn-shine"
                            onClick={submitQuiz}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Submitting..." : "Submit Quiz ➔"}
                        </button>

                        <button
                            type="button"
                            className="quiz-btn-reset btn-shine"
                            onClick={resetChoices}
                            disabled={isSubmitting || answeredCount === 0}
                        >
                            Reset Choices
                        </button>
                    </div>

                    {/* Feedback Alerts */}
                    {validationMessage && (
                        <div className="quiz-alert alert-warning chat-message-animated">
                            <span>⚠️</span>
                            <span>{validationMessage}</span>
                        </div>
                    )}

                    {successMessage && (
                        <div className="quiz-alert alert-success chat-message-animated">
                            <span>✓</span>
                            <span>{successMessage}</span>
                        </div>
                    )}
                </div>

                {/* Quiz History Card */}
                <div className="quiz-history-card card-lift">
                    <div className="quiz-history-head">
                        <div className="quiz-history-title">
                            <span className="quiz-header-pill">Performance Log</span>
                            <h2>Previous Quiz Attempts</h2>
                        </div>
                        <span className="quiz-progress-pill">
                            {results.length} Recorded {results.length === 1 ? "Attempt" : "Attempts"}
                        </span>
                    </div>

                    {results.length === 0 ? (
                        <div className="quiz-empty-history">
                            <div className="quiz-empty-icon">📊</div>
                            <h3 className="quiz-empty-title">No previous attempts yet</h3>
                            <p className="quiz-empty-desc">
                                Complete your first quiz above to track your historical scores, accuracy ratings, and learning progress.
                            </p>
                        </div>
                    ) : (
                        <div className="quiz-history-grid">
                            {[...results].reverse().map(function (result) {
                                const percentage = Math.round(
                                    (result.score / result.total) * 100
                                );

                                const gradeBadgeClass =
                                    percentage >= 80
                                        ? "badge-grade-high"
                                        : percentage >= 50
                                        ? "badge-grade-mid"
                                        : "badge-grade-low";

                                const fillClass =
                                    percentage >= 80
                                        ? "fill-high"
                                        : percentage >= 50
                                        ? "fill-mid"
                                        : "fill-low";

                                return (
                                    <div className="quiz-history-item card-lift" key={result.id}>
                                        <div className="history-item-top">
                                            <span className="history-item-id">
                                                <span>📝</span> Attempt #{result.id}
                                            </span>
                                            <span className={`history-item-badge ${gradeBadgeClass}`}>
                                                {percentage === 100
                                                    ? "Perfect"
                                                    : percentage >= 60
                                                    ? "Passed"
                                                    : "Review Needed"}
                                            </span>
                                        </div>

                                        <div className="history-score-display">
                                            <div className="history-score-val">
                                                {result.score}{" "}
                                                <small>/ {result.total}</small>
                                            </div>
                                            <div className="history-percent-val">
                                                {percentage}%
                                            </div>
                                        </div>

                                        <div className="history-progress-track">
                                            <div
                                                className={`history-progress-fill ${fillClass}`}
                                                style={{ width: `${percentage}%` }}
                                            ></div>
                                        </div>

                                        <div className="history-date">
                                            <span>📅</span> {formatDate(result.created_at)}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}

export default Quizzes;
