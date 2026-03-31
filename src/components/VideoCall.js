import { useEffect, useRef, useState } from "react";

export default function VideoCall() {

    const videoRef = useRef(null);
    const streamRef = useRef(null);

    const [mic,setMic]=useState(true);
    const [cam,setCam]=useState(true);
    const [dark,setDark]=useState(false);

    useEffect(()=>{
        navigator.mediaDevices.getUserMedia({video:true,audio:true})
            .then(stream=>{
                streamRef.current=stream;
                videoRef.current.srcObject=stream;
            });
    },[]);

    useEffect(()=>{
        document.body.setAttribute("data-theme",dark?"dark":"light");
    },[dark]);

    const toggleMic=()=>{
        streamRef.current.getAudioTracks().forEach(t=>t.enabled=!t.enabled);
        setMic(!mic);
    };

    const toggleCam=()=>{
        streamRef.current.getVideoTracks().forEach(t=>t.enabled=!t.enabled);
        setCam(!cam);
    };

    return(
        <div className="video-container">

            <video ref={videoRef} autoPlay muted width="280"/>

            <div style={{marginTop:10,display:"flex",gap:10,justifyContent:"center"}}>
                <button onClick={toggleMic}>{mic?"🎤":"🔇"}</button>
                <button onClick={toggleCam}>{cam?"📷":"🚫"}</button>
                <button onClick={()=>setDark(!dark)}>
                    {dark?"🌙":"☀️"}
                </button>
            </div>

        </div>
    );
}