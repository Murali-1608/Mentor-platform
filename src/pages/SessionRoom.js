import { useParams, useNavigate } from "react-router-dom";
import VideoCall from "../components/VideoCall";
import ChatPanel from "../components/ChatPanel";
import CodeEditor from "../components/CodeEditor";
import Header from "../components/Header";
import { useState, useEffect } from "react";

export default function SessionRoom(){

    const { id } = useParams();
    const navigate = useNavigate();

    const [ended, setEnded] = useState(false);
    const [timeLeft, setTimeLeft] = useState("");
    const [showEndModal, setShowEndModal] = useState(false);

    useEffect(() => {

        const storedEnd = sessionStorage.getItem("endTime");

        if (!storedEnd) {
            setTimeLeft("No Timer");
            return;
        }

        const endTime = storedEnd ? new Date(storedEnd) : null;

        if (!endTime || isNaN(endTime)) {
            setTimeLeft("No Timer");
            return;
        }

        const interval = setInterval(() => {

            const now = new Date();

            if (now >= endTime) {
                setEnded(true);
                setTimeLeft("Session Ended");
                clearInterval(interval);

                handleEndSession();
            } else {
                const diff = endTime - now;
                const min = Math.floor(diff / 60000);
                const sec = Math.floor((diff % 60000) / 1000);

                setTimeLeft(`${min}:${sec < 10 ? "0" : ""}${sec}`);
            }

        }, 1000);

        return () => clearInterval(interval);

    }, []);

    // 🔥 END SESSION HANDLER
    const handleEndSession = () => {

        setEnded(true);
        setShowEndModal(true);

        setTimeout(() => {
            navigate("/dashboard");
        }, 2000);
    };

    return (
        <div className="session-root">

            {/* HEADER */}
            <Header sessionId={id} />

            {/* TOP BAR */}
            <div className="zoom-bar">

                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ color: "red", fontWeight: "600" }}>●</span>
                    <span>Live Session</span>
                </div>

                <div style={{ fontWeight: "600" }}>
                    ⏳ {timeLeft}
                </div>

                {!ended && (
                    <button className="end-btn" onClick={handleEndSession}>
                        End Session
                    </button>
                )}

            </div>

            {/* VIDEO */}
            <div className="video-container">
                <VideoCall />
            </div>

            {/* MAIN WORKSPACE */}
            <div className="workspace">

                <div className="card" style={{ flex: 3 }}>
                    <CodeEditor />
                </div>

                <div className="card" style={{ flex: 1 }}>
                    <ChatPanel />
                </div>

            </div>

            {/* 🔥 END MODAL */}
            {showEndModal && (
                <div className="modal">
                    <div className="modal-box" style={{ textAlign: "center" }}>
                        <h3>✅ Session Ended</h3>
                        <p>Thank you for attending!</p>
                    </div>
                </div>
            )}

        </div>
    );
}