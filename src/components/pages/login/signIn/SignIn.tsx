import { InputAdornment, TextField } from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { UserRepository } from "../../../../services/api/UserRepository";
import { LoadingButton } from "@mui/lab";
import { useAppContext } from "../../../../app/hooks";
import CloseIcon from "@mui/icons-material/Close";

export function SignIn({ tab, setTab } : { tab: "SignIn" | "SignUp", setTab: Dispatch<SetStateAction<"SignIn" | "SignUp">> }) {
    const { setJwtToken, setUser } = useAppContext();
    const [email, setEmail] = useState(""); 
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [formValid, setFormValid] = useState(false);
    const [emailError, setEmailError] = useState("");
    const [loading, setLoading] = useState(false);
    const [requestStatus, setRequestStatus] = useState("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        setLoading(true);
        const response = await UserRepository.login(email, password);

        if(typeof response === "number") {
            switch(response) {
                case 400:
                case 404:
                    setRequestStatus("Email or password is incorrect.")
                    break;
                default:
                    setRequestStatus("Server is unavailable. Please try again later.");   
            }
            setLoading(false);
            return;
        }

        if(!response) {
            setLoading(false);
            return;
        }
        
        setJwtToken(response);
        const user = await UserRepository.getCurrent();
        setUser(user);
        navigate("/");
        setRequestStatus("");
        setLoading(false);
    };

    useEffect(() => {
        if (email.length !== 0) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const isValid = emailRegex.test(email);
            setEmailError(isValid ? "" : "Enter a valid email address");
        } else {
            setEmailError("");
        }
    }, [email]);

    useEffect(() => {
        if (
            email.length === 0 ||
            password.length === 0 ||
            emailError.length !== 0 
        ) {
            setFormValid(false);
        } else {
            setFormValid(true);
        }
    }, [email, password, emailError]);

    return (
        <div className="signInContainer">
            <div className="headerText">Welcome Back!</div>   
            <div className="createAccountText">
                Don't have an account? {" "} 
                <span onClick={() => setTab("SignUp")} className="createAccountLink">
                    Create a new account now. 
                </span>
            </div>

            {requestStatus.length > 0 && (
                <div className="loginErrorContainer">
                    {requestStatus}
                    <CloseIcon
                        onClick={() => setRequestStatus("")}
                        sx={{
                            fontSize: 18,
                            color: "var(--login-error-text)",
                            cursor: "pointer",
                        }}
                    />
                </div>
            )}

            <TextField 
                placeholder="Enter email"
                className="textInput"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                error={emailError.length !== 0}
                helperText={emailError}
            />

            <TextField 
                placeholder="Enter password"
                className="textInput"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPassword ? "text" : "password"}
                slotProps={{
                    input: {
                        endAdornment: (
                            <InputAdornment position="end">
                                <div
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        fontSize: "12px",
                                        cursor: "pointer",
                                        color: "#121212",
                                    }}
                                >
                                    { showPassword ? "Hide" : "Show" }
                                </div>
                            </InputAdornment>
                        ),
                    }
                }}
            />

            <LoadingButton
                loading={loading}
				loadingPosition="end"
                variant="contained"
                className="buttonPrimary"
                disabled={!formValid}
                onClick={handleLogin}
            >
                Sign In
            </LoadingButton>
        </div>
    )
}