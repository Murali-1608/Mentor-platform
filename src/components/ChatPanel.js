import { useState, useEffect, useRef } from "react";
import { connectSocket, sendChat } from "../services/socket";

export default function ChatPanel(){

    const [msgs,setMsgs] = useState([]);
    const [input,setInput] = useState("");
    const bottomRef = useRef(null);

    const sessionId = window.location.pathname.split("/").pop();

    const params = new URLSearchParams(window.location.search);
    const role =
        sessionStorage.getItem("role") ||
        params.get("role") ||
        "STUDENT";

    // 🔥 CONNECT SOCKET
    useEffect(() => {

        connectSocket(sessionId, (message) => {
            setMsgs(prev => [...prev, message]);
        });

    }, [sessionId]);

    // 🔥 AUTO SCROLL
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [msgs]);

    // 🔥 SEND MESSAGE
    const send = () => {

        if (!input.trim()) return;

        const message = {
            sender: role,
            text: input,
            time: new Date().toLocaleTimeString()
        };

        // 🔥 SEND TO SERVER
        sendChat(sessionId, message);

        // 🔥 OPTIONAL: instant UI update
        setMsgs(prev => [...prev, message]);

        setInput("");
    };

    return(
        <div style={{padding:10,display:"flex",flexDirection:"column",height:"100%"}}>

            <h3>💬 Live Chat</h3>

            <div style={{flex:1,overflow:"auto"}}>

                {msgs.map((m,i)=>(
                    <div
                        key={i}
                        style={{
                            display:"flex",
                            flexDirection:"column",
                            alignItems:m.sender===role?"flex-end":"flex-start"
                        }}
                    >

                        <div style={{ fontSize:"11px", color:"#64748b" }}>
                            {m.sender}
                        </div>

                        <div className={`chat-message ${m.sender===role?"self":""}`}>
                            {m.text}
                        </div>

                        <div style={{ fontSize:"10px", color:"#94a3b8" }}>
                            {m.time}
                        </div>

                    </div>
                ))}

                <div ref={bottomRef}></div>

            </div>

            <div style={{display:"flex",gap:5,marginTop:10}}>

                <input
                    value={input}
                    onChange={e=>setInput(e.target.value)}
                    className="auth-input"
                    placeholder="Type message..."
                />

                <button onClick={send} className="primary-btn">
                    Send
                </button>

            </div>

        </div>
    );
}