import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SessionRoom from "./pages/SessionRoom";
import CreateSession from "./components/CreateSession";
import JoinSession from "./components/JoinSession";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard" element={<Dashboard />} />

                {/* ✅ FIXED */}
                <Route path="/create-session" element={<CreateSession />} />
                <Route path="/join-session" element={<JoinSession />} />

                <Route path="/session/:id" element={<SessionRoom />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;