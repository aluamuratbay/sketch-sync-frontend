import { Button, InputAdornment, TextField } from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { LoadingButton } from "@mui/lab";
import { RequestStatusEnum } from "../../../../enums/RequestStatusEnum";
import { UserRepository } from "../../../../services/api/UserRepository";

export function SignUp({ tab, setTab } : { tab:  "SignIn" | "SignUp", setTab: Dispatch<SetStateAction< "SignIn" | "SignUp">> }) {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState(""); 
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
   
    const [formValid, setFormValid] = useState(false); 
    const [emailError, setEmailError] = useState("");
    const [passwordError, setPasswordError] = useState("");
    const [confirmPasswordError, setConfirmPasswordError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignUp  = async () => {
        setLoading(true);
        const user = {
            firstName,
            lastName,
            email,
            password
        };
        const requestStatus = await UserRepository.create(user);
        
        if(requestStatus === RequestStatusEnum.Success) {
            toast.success("Signed up successfully.");
            setTab("SignIn");  
        } else {
            toast.error("Failed to sign up. Please try again later");
        }

        setLoading(false);
    }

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
		if (password.length !== 0) {
			const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

			if (password.length < 8) {
				setPasswordError("Password length must be at least 8 characters");
			} else if (!regex.test(password)) {
				setPasswordError(
					"Password must include at least one uppercase letter, one lowercase letter, one digit, and one special character"
				);
			} else {
				setPasswordError("");
			}
		} else {
			setPasswordError("");
		}
	}, [password]);

    useEffect(() => {
        if (confirmPassword.length !== 0) {
            setConfirmPasswordError(confirmPassword !== password ? "Passwords don't match" : "");
        } else {
            setConfirmPasswordError("");
        }
    }, [password, confirmPassword]);

    useEffect(() => {
        if (
        firstName.length === 0 ||
        lastName.length === 0 ||
        email.length === 0 ||
        password.length === 0 ||
        confirmPassword.length === 0 ||
        emailError.length !== 0 ||
        passwordError.length !== 0 ||
        confirmPasswordError.length !== 0
        ) {
            setFormValid(false);
        } else {
            setFormValid(true);
        }
    }, [firstName, lastName, email, password, confirmPassword, passwordError, confirmPasswordError, emailError]);

    return (
        <div className="signUpContainer">
            <div className="headerText">Create Account</div>  

            <div> 
                <div className="inputLabel">First Name</div>
                <TextField 
                    placeholder="Name"
                    className="textInput"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                />
            </div>

            <div>
                <div className="inputLabel">Last Name</div>
                <TextField 
                    placeholder="Surname"
                    className="textInput"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                />
            </div>

            <div>
                <div className="inputLabel">Email</div>
                <TextField 
                    placeholder="your.email@example.com"
                    className="textInput"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={emailError.length !== 0}
                    helperText={emailError}
                />
            </div>

            <div>
                <div className="inputLabel">Password</div>
                <TextField 
                    className="textInput" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    error={passwordError.length !== 0}
                    helperText={passwordError}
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
            </div>


            <div>
                 <div className="inputLabel">Confirm Password</div>
                <TextField 
                    className="textInput" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    error={confirmPasswordError.length !== 0}
                    helperText={confirmPasswordError}
                    type={showConfirmPassword ? "text" : "password"}
                    slotProps={{
                        input: {
                            endAdornment: (
                                <InputAdornment position="end">
                                    <div
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        style={{
                                            fontSize: "12px",
                                            cursor: "pointer",
                                            color: "#121212",
                                        }}
                                    >
                                        { showConfirmPassword ? "Hide" : "Show" }
                                    </div>
                                </InputAdornment>
                            ),
                        }
                    }}
                />
            </div>

            <LoadingButton
                loading={loading}
				loadingPosition="end"
                variant="contained"
                className="buttonPrimary"
                disabled={!formValid}
                onClick={handleSignUp}
            >
                Sign Up
            </LoadingButton>
            <Button
                variant="outlined"
                onClick={() => setTab("SignIn")}
                className="buttonSecondary"
            >
                Have an accout? Sign In
            </Button>
        </div>
    )
}