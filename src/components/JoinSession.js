import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users } from "lucide-react";

export default function JoinSession() {

    const navigate = useNavigate();

    const [sessionId, setSessionId] = useState("");
    const [error, setError] = useState("");

    const joinSession = () => {

        // 🔥 VALIDATION
        if (!sessionId.trim()) {
            setError("Enter session link or ID");
            return;
        }

        try {

            let cleanId = sessionId.trim();

            // ✅ HANDLE FULL LINK
            if (cleanId.includes("session/")) {
                cleanId = cleanId.split("session/")[1];
            }

            // ✅ REMOVE QUERY PARAMS
            if (cleanId.includes("?")) {
                cleanId = cleanId.split("?")[0];
            }

            console.log("Joining session:", cleanId);

            // ✅ STORE ROLE
            sessionStorage.setItem("role", "STUDENT");

            // ✅ NAVIGATE
            navigate(`/session/${cleanId}?role=STUDENT`);

        } catch (err) {
            console.error(err);
            setError("Invalid session");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <h2 className="title-icon">
                    <Users size={20}/> Join Session
                </h2>

                <input
                    placeholder="Paste meeting link or ID"
                    className="auth-input"
                    value={sessionId}
                    onChange={(e) => {
                        setSessionId(e.target.value);
                        setError("");
                    }}
                />

                {error && (
                    <p style={{ color: "red", fontSize: "13px" }}>
                        {error}
                    </p>
                )}

                <button className="primary-btn" onClick={joinSession}>
                    Join Meeting
                </button>

            </div>
        </div>
    );
}