import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

let stompClient = null;

export const connectSocket = (sessionId, onMessage) => {

    const socket = new SockJS("http://localhost:8080/ws");

    stompClient = new Client({
        webSocketFactory: () => socket,
        reconnectDelay: 5000,
        debug: (str) => console.log(str),

        onConnect: () => {
            console.log("✅ Connected to WebSocket");

            // 🔥 CHAT SUBSCRIBE
            stompClient.subscribe(`/topic/chat/${sessionId}`, (msg) => {
                console.log("📩 CHAT RECEIVED:", msg.body);
                onMessage(JSON.parse(msg.body));
            });

            // 🔥 CODE SUBSCRIBE
            stompClient.subscribe(`/topic/code/${sessionId}`, (msg) => {
                console.log("📩 CODE RECEIVED:", msg.body);
                onMessage(JSON.parse(msg.body));
            });
        },

        onStompError: (frame) => {
            console.error("❌ STOMP ERROR:", frame);
        }
    });

    stompClient.activate();
};


// 🔥 SEND CHAT
export const sendChat = (sessionId, message) => {
    if (!stompClient || !stompClient.connected) {
        console.log("❌ Not connected yet");
        return;
    }

    console.log("📤 SENDING CHAT:", message);

    stompClient.publish({
        destination: `/app/chat/${sessionId}`,
        body: JSON.stringify(message),
    });
};


// 🔥 SEND CODE
export const sendCode = (sessionId, code) => {
    if (!stompClient || !stompClient.connected) return;

    stompClient.publish({
        destination: `/app/code/${sessionId}`,
        body: JSON.stringify(code),
    });
};