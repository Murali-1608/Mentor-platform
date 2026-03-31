import Editor from "@monaco-editor/react";
import * as Y from "yjs";
import { WebsocketProvider } from "y-websocket";
import { MonacoBinding } from "y-monaco";
import { useRef, useState, useEffect } from "react";

export default function CodeEditor() {

    const editorRef = useRef(null);
    const providerRef = useRef(null);
    const ydocRef = useRef(null);

    const [output, setOutput] = useState("");

    const sessionId = window.location.pathname.split("/").pop();

    function handleEditorDidMount(editor) {
        editorRef.current = editor;

        const ydoc = new Y.Doc();
        ydocRef.current = ydoc;

        const provider = new WebsocketProvider(
            "ws://localhost:1234",
            "room-" + sessionId,
            ydoc
        );

        providerRef.current = provider;

        const role =
            sessionStorage.getItem("role") ||
            (window.location.search.includes("MENTOR") ? "MENTOR" : "STUDENT");

        provider.awareness.setLocalStateField("user", {
            name: role,
            color: "#" + Math.floor(Math.random() * 16777215).toString(16)
        });

        const yText = ydoc.getText("monaco");

        new MonacoBinding(
            yText,
            editor.getModel(),
            new Set([editor]),
            provider.awareness
        );
    }

    useEffect(() => {
        return () => {
            providerRef.current?.destroy();
            ydocRef.current?.destroy();
        };
    }, []);

    // 🔥 FIXED RUN CODE
    const runCode = () => {

        try {
            const code = editorRef.current.getValue();

            let outputText = "";

            // 🔥 Capture console.log
            const originalLog = console.log;

            console.log = (...args) => {
                outputText += args.join(" ") + "\n";
            };

            // 🔥 Execute JS
            const result = eval(code);

            // restore console
            console.log = originalLog;

            if (result !== undefined) {
                outputText += result;
            }

            setOutput(outputText || "Code executed successfully");

        } catch (error) {
            setOutput("Error: " + error.message);
        }
    };

    return (
        <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>

            {/* HEADER */}
            <div style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px",
                background: "#1e293b",
                color: "white"
            }}>
                <span>⚡ Live Code Editor (JavaScript)</span>

                <button
                    onClick={runCode}
                    style={{
                        background: "#22c55e",
                        color: "white",
                        padding: "6px 12px",
                        borderRadius: "6px",
                        border: "none",
                        cursor: "pointer"
                    }}
                >
                    ▶ Run
                </button>
            </div>

            {/* EDITOR */}
            <Editor
                height="60vh"
                defaultLanguage="javascript"
                defaultValue={`// JavaScript only\nconsole.log("Hello World");`}
                theme="vs-dark"
                onMount={handleEditorDidMount}
                options={{
                    fontSize: 14,
                    minimap: { enabled: true },
                    automaticLayout: true,
                    wordWrap: "on"
                }}
            />

            {/* OUTPUT */}
            <div style={{
                background: "#000",
                color: "#22c55e",
                padding: "10px",
                height: "20vh",
                overflowY: "auto",
                borderTop: "1px solid #333"
            }}>
                <b>Output:</b>
                <pre style={{ margin: 0 }}>{output}</pre>
            </div>

        </div>
    );
}