import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { Video, Clock, Copy, CheckCircle, ArrowRight } from "lucide-react";

export default function CreateSession({ setSession }) {

    const navigate = useNavigate();

    const [mentorId, setMentorId] = useState("");
    const [duration, setDuration] = useState("");
    const [endTime, setEndTime] = useState("");
    const [generatedLink, setGeneratedLink] = useState("");
    const [sessionId, setSessionId] = useState("");
    const [copied, setCopied] = useState(false);
    const [error, setError] = useState("");

    const createSession = async () => {

        // 🔥 VALIDATION
        if (!mentorId.trim()) {
            setError("Mentor ID is required");
            return;
        }

        try {

            const start = new Date();
            let finalEnd;

            if (duration) {
                finalEnd = new Date(start.getTime() + Number(duration) * 60000);
            } else if (endTime) {
                finalEnd = new Date(endTime);
            } else {
                finalEnd = new Date(start.getTime() + 30 * 60000);
            }

            const res = await API.post("/session/create", {
                mentorId,
                durationMinutes: duration || 30
            });

            const id = res.data.id || res.data.sessionId;

            // ✅ ROLE SET (VERY IMPORTANT)
            sessionStorage.setItem("role", "MENTOR");

            // ✅ TIME STORE
            sessionStorage.setItem("startTime", start.toISOString());
            sessionStorage.setItem("endTime", finalEnd.toISOString());

            // ✅ STUDENT LINK (CORRECT)
            const link = `http://localhost:3000/session/${id}?role=STUDENT`;

            setGeneratedLink(link);
            setSessionId(id);
            setSession(res.data);
            setError("");

        } catch (err) {
            console.error(err);
            setError("Failed to create session");
        }
    };

    const copyLink = () => {
        navigator.clipboard.writeText(generatedLink);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // 🔥 MENTOR DIRECT JOIN
    const joinNow = () => {
        navigate(`/session/${sessionId}?role=MENTOR`);
    };

    return (
        <div className="auth-container">

            <div className="auth-card meet-card">

                {/* HEADER */}
                <h2 className="title-icon">
                    <Video size={22}/> Create Meeting
                </h2>

                {/* INPUT */}
                <input
                    placeholder="Enter Mentor ID"
                    className="auth-input"
                    value={mentorId}
                    onChange={(e) => {
                        setMentorId(e.target.value);
                        setError("");
                    }}
                />

                {/* DURATION */}
                <div className="field-group">
                    <label><Clock size={14}/> Duration (minutes)</label>
                    <input
                        type="number"
                        placeholder="e.g. 30"
                        className="auth-input"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    />
                </div>

                <div className="divider">OR</div>

                {/* END TIME */}
                <div className="field-group">
                    <label>End Time</label>
                    <input
                        type="datetime-local"
                        className="auth-input"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                    />
                </div>

                {/* ERROR */}
                {error && (
                    <p style={{ color: "red", fontSize: "13px" }}>{error}</p>
                )}

                {/* CREATE BUTTON */}
                <button className="primary-btn" onClick={createSession}>
                    Generate Meeting Link
                </button>

                {/* LINK BOX */}
                {generatedLink && (
                    <div className="link-box">

                        <div className="link-text">
                            {generatedLink}
                        </div>

                        <button className="copy-btn" onClick={copyLink}>
                            {copied ? <CheckCircle size={16}/> : <Copy size={16}/>}
                        </button>

                    </div>
                )}

                {/* 🔥 JOIN NOW (MENTOR) */}
                {sessionId && (
                    <button className="secondary-btn" onClick={joinNow}>
                        Join as Mentor <ArrowRight size={16}/>
                    </button>
                )}

            </div>

        </div>
    );
}