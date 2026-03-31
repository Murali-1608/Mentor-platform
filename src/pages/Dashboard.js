import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Rocket, Plus, Users, BarChart3, Copy } from "lucide-react";
import "../App.css";

export default function Dashboard() {

    const navigate = useNavigate();

    const [showModal, setShowModal] = useState(false);
    const [duration, setDuration] = useState("");
    const [endTime, setEndTime] = useState("");
    const [toast, setToast] = useState("");

    const [studentLink, setStudentLink] = useState("");
    const [sessionCode, setSessionCode] = useState("");

    const showToast = (msg) => {
        setToast(msg);
        setTimeout(() => setToast(""), 2000);
    };

    const handleCreate = () => setShowModal(true);

    const generateSession = () => {

        const id = Math.random().toString(36).substring(2, 8);

        const now = new Date();
        let finalEnd;

        if (duration) {
            finalEnd = new Date(now.getTime() + Number(duration) * 60000);
        } else if (endTime) {
            finalEnd = new Date(endTime);
        } else {
            finalEnd = new Date(now.getTime() + 30 * 60000);
        }

        sessionStorage.setItem("endTime", finalEnd);

        // ✅ CORRECT LINKS
        const studentLinkGenerated = `http://localhost:3000/session/${id}?role=STUDENT`;

        setStudentLink(studentLinkGenerated);
        setSessionCode(id);

        navigator.clipboard.writeText(studentLinkGenerated);

        showToast("Student link copied!");
    };

    const handleJoin = () => {
        navigate("/join-session");
    };

    return (
        <div className="dashboard">

            <div className="dashboard-header">
                <h2 className="title-icon">
                    <Rocket size={22}/> Mentor Platform
                </h2>

                <button className="logout-btn" onClick={() => navigate("/")}>
                    Logout
                </button>
            </div>

            <div className="dashboard-grid">

                <div className="dashboard-card">
                    <div className="card-icon blue"><Plus size={18}/></div>
                    <h3>Create Session</h3>
                    <p>Generate meeting link for students</p>
                    <button className="primary-btn" onClick={handleCreate}>
                        Create Session
                    </button>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon green"><Users size={18}/></div>
                    <h3>Join Session</h3>
                    <p>Join using link or session code</p>
                    <button className="primary-btn" onClick={handleJoin}>
                        Join Session
                    </button>
                </div>

                <div className="dashboard-card">
                    <div className="card-icon purple"><BarChart3 size={18}/></div>
                    <h3>Overview</h3>
                    <p>Real-time collaboration platform</p>
                </div>

            </div>

            {/* MODAL */}
            {showModal && (
                <div className="modal">
                    <div className="modal-box">

                        <h3>Create Session</h3>

                        <label>Duration (minutes)</label>
                        <input type="number" onChange={(e)=>setDuration(e.target.value)}/>

                        <p style={{textAlign:"center"}}>OR</p>

                        <label>End Time</label>
                        <input type="datetime-local" onChange={(e)=>setEndTime(e.target.value)}/>

                        <button className="primary-btn" onClick={generateSession}>
                            Generate Link
                        </button>

                        {studentLink && (
                            <div className="link-preview" style={{flexDirection:"column",alignItems:"flex-start"}}>

                                <div>
                                    <b>Student Link:</b>
                                    <div>{studentLink}</div>
                                </div>

                                <div>
                                    <b>Session Code:</b>
                                    <div>{sessionCode}</div>
                                </div>

                                <button onClick={()=>navigator.clipboard.writeText(studentLink)}>
                                    <Copy size={14}/>
                                </button>
                            </div>
                        )}

                        <button onClick={()=>setShowModal(false)}>Close</button>

                    </div>
                </div>
            )}

            {toast && <div className="toast">{toast}</div>}

        </div>
    );
}