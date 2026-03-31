import { useNavigate } from "react-router-dom";
import { Lock } from "lucide-react";
import "../App.css";

export default function Login() {

    const navigate = useNavigate();

    const handleLogin = () => {
        navigate("/dashboard");
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                {/* ✅ TITLE WITH ICON */}
                <h2 className="title-icon">
                    <Lock size={20}/> Login
                </h2>

                <input placeholder="Email" className="auth-input"/>
                <input placeholder="Password" type="password" className="auth-input"/>

                <button className="primary-btn" onClick={handleLogin}>
                    Login
                </button>

                <p>
                    Don’t have an account?{" "}
                    <span className="link" onClick={()=>navigate("/register")}>
                        Register
                    </span>
                </p>

            </div>

        </div>
    );
}