import { useEffect, useState, useCallback } from "react";
import axios from "axios";
import Skeleton from "../components/Skeleton";

function SupportTickets() {

    const [problem, setProblem] = useState("");
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showSuccess, setShowSuccess] = useState(false);
    const [validationMessage, setValidationMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const studentId = localStorage.getItem("student_id");

    const loadTickets = useCallback(function () {

        axios.get("https://edu-ai-7ip7.onrender.com/api/support-tickets/")
            .then(function (response) {

                const myTickets = response.data.filter(
                    function (ticket) {
                        return String(ticket.student) === String(studentId);
                    }
                );

                setTickets(myTickets);
            })
            .catch(function (error) {
                console.log(error);
            })
            .finally(function () {
                setLoading(false);
            });
    }, [studentId]);

    useEffect(function () {
        loadTickets();
    }, [loadTickets]);

    function createTicket() {

        if (problem.trim() === "") {
            setValidationMessage("Please enter your problem before submitting the ticket.");
            setSuccessMessage("");
            return;
        }

        setValidationMessage("");
        setSuccessMessage("");

        axios.post(
            "https://edu-ai-7ip7.onrender.com/api/support-tickets/",
            {
                student: studentId,
                problem: problem
            }
        )
        .then(function () {

            setProblem("");
            setShowSuccess(true);
            setSuccessMessage("Ticket created successfully!");

            setTimeout(function () {
                setShowSuccess(false);
            }, 5000);

            loadTickets();
        })
        .catch(function (error) {
            console.log(error);
        });
    }

    return (
        <div className="dashboard hero-orchestrated">

            {showSuccess && (
                <div className="login-success-notification chat-message-animated" role="status">
                    ✓ Ticket Created Successfully!
                </div>
            )}

            <div className="dashboard-header card-lift">

                <div>

                    <p className="small-title hero-pill">
                        STUDENT SUPPORT
                    </p>

                    <h1 className="hero-headline">
                        Support Tickets 🎫
                    </h1>

                    <p className="hero-subtext">
                        Get help from your teacher whenever you encounter challenges.
                    </p>

                </div>

                <div className="header-icon floating-element hero-card-enter">
                    🤖
                </div>

            </div>


            <div className="modern-card card-lift featured-card-glow hero-card-enter">

                <p className="small-title">
                    CREATE TICKET
                </p>

                <h2>
                    Need Help?
                </h2>

                <textarea
                    className="support-ticket-textarea"
                    placeholder="Describe your problem in detail..."
                    value={problem}
                    onChange={(e) => setProblem(e.target.value)}
                    rows="5"
                />

                <button
                    className="primary-button btn-shine"
                    onClick={createTicket}
                >
                    Create Ticket →
                </button>

                {validationMessage && (
                    <p className="validation-message chat-message-animated">
                        {validationMessage}
                    </p>
                )}

                {successMessage && (
                    <p className="success-message chat-message-animated">
                        {successMessage}
                    </p>
                )}

            </div>


            <div className="modern-card card-lift" style={{ marginTop: "24px" }}>

                <div className="card-title">

                    <div>

                        <p className="small-title">
                            MY SUPPORT
                        </p>

                        <h2>
                            My Tickets
                        </h2>

                    </div>

                    <span className="round-icon">
                        💬
                    </span>

                </div>


                {loading ? (
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "16px" }}>
                        <Skeleton height="80px" borderRadius="16px" />
                        <Skeleton height="80px" borderRadius="16px" />
                    </div>
                ) : tickets.length === 0 ? (

                    <p>
                        No support tickets yet.
                    </p>

                ) : (

                    tickets.map(function (ticket) {

                        return (
                            <div
                                className="settings card-lift chat-message-animated"
                                key={ticket.id}
                            >

                                <h3>
                                    🎫 Ticket #{ticket.id}
                                </h3>

                                <p>
                                    <strong>Problem:</strong>{" "}
                                    {ticket.problem}
                                </p>

                                <p>
                                    <strong>Status:</strong>{" "}
                                    <span style={{
                                        color: ticket.status === "Open" ? "var(--accent)" : "var(--success)",
                                        fontWeight: "700"
                                    }}>
                                        {ticket.status}
                                    </span>
                                </p>

                                <p>
                                    <strong>Teacher Response:</strong>{" "}
                                    {ticket.response ||
                                        "Waiting for teacher response"}
                                </p>

                            </div>
                        );

                    })

                )}

            </div>

        </div>
    );
}

export default SupportTickets;
