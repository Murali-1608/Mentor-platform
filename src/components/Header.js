import { Rocket } from "lucide-react";
import "../App.css";

export default function Header({ sessionId }) {

    return (
        <div className="header">

            {/* ✅ LEFT SIDE (LOGO + TITLE) */}
            <h2 className="title-icon">
                <Rocket size={22}/> Mentor Platform
            </h2>

            {/* ✅ RIGHT SIDE (OPTIONAL INFO) */}
            {sessionId && (
                <span style={{ fontSize: "14px", color: "#64748b" }}>
          Session: {sessionId}
        </span>
            )}

        </div>
    );
}