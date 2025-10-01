import "./index.css";
import { useEffect, useState } from "react";
import { SignUp } from "./signUp/SignUp";
import { SignIn } from "./signIn/SignIn";
import collaborationSvg from "../../../assets/images/collaboration.svg";
import { useNavigate } from "react-router";
import { useAppContext } from "../../../app/hooks";

export function LoginPage() {
    const [tab, setTab] = useState<"SignIn" | "SignUp">("SignIn");
    const { jwtToken } = useAppContext();
	const navigate = useNavigate();

	useEffect(() => {
		if(jwtToken) navigate("/");
	}, [jwtToken, navigate]);

    return (
        <div className="loginContainer">
            <div className="leftPanelContainer">
                <h1 className="app-title">SketchSync</h1>
                    <p className="tagline">Collaborate visually in real-time.</p>
                    <p className="description">
                        Draw, brainstorm, and create — together on a shared whiteboard.
                    </p>
                <img src={collaborationSvg} alt="Collaboration" className="illustration" />
            </div>
            
            <div className="rightPanelContainer">
                <div style={{ fontSize: 24, fontWeight: 600, marginBottom: 60 }}>SketchSync</div>
                { tab === "SignIn" && <SignIn tab={tab} setTab={setTab} /> }   
                { tab === "SignUp" && <SignUp tab={tab} setTab={setTab} /> }   
            </div>
        </div>
    )
}