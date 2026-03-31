import { useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import "../App.css";

export default function Register() {

    const navigate = useNavigate();

    const handleRegister = () => {
        alert("Registered successfully (demo)");
        navigate("/");
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                {/* ✅ TITLE WITH ICON */}
                <h2 className="title-icon">
                    <UserPlus size={20}/> Register
                </h2>

                <input placeholder="Name" className="auth-input"/>
                <input placeholder="Email" className="auth-input"/>
                <input placeholder="Password" type="password" className="auth-input"/>

                <select className="auth-input">
                    <option>Mentor</option>
                    <option>Student</option>
                </select>

                <button className="primary-btn" onClick={handleRegister}>
                    Register
                </button>

                <p>
                    Already have an account?{" "}
                    <span className="link" onClick={()=>navigate("/")}>
                        Login
                    </span>
                </p>

            </div>

        </div>
    );
}