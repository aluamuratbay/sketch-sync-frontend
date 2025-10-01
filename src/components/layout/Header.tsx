import { InputAdornment, Modal, TextField } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import LogoutIcon from '@mui/icons-material/Logout';
import { useState } from "react";
import { useNavigate } from "react-router";
import { UserRepository } from "../../services/api/UserRepository";
import { useAppContext, useAppDispatch, useAppSelector } from "../../app/hooks";
import { clearData, setSearchValue } from "../../app/dataSlice";


export default function Header() {
    const { user, setJwtToken, setUser } = useAppContext();
    const searchValue = useAppSelector((state => state.data.searchValue));
    const dispatch = useAppDispatch();
    const [ modalOpen, setModalOpen ] = useState(false);
    const navigate = useNavigate();
    const handleLogout = async () => {
        await UserRepository.logout();
        setJwtToken("");
        setUser(null);
        dispatch(clearData());
        localStorage.clear();
        navigate("/login");
    };

    return (
        <div style={{ display: "flex", alignItems: "center", borderBottom: "1px solid #e5e7eb", padding: "0px 20px", height: 70, 
            justifyContent: "flex-end",
            width: "100%"
        }}>
              <TextField
                placeholder={"Search"}
                id="outlined-basic"
                value={searchValue}
                onChange={(event) =>
                    dispatch(setSearchValue(event.target.value.replace(/[^a-zA-Z\d-]/gi, "")))
                }
                sx={{
                    width: 250,
                    marginRight: "30px",
                    "& .MuiInputBase-root": {
                        height: 35,
                        fontSize: 13,
                    },
                     "& .MuiBackdrop-root": {
                        backgroundColor: "rgba(0, 0, 0, 0.3)",
                    },
                    "& .MuiInputBase-input": {
                        paddingLeft: "5px"
                    },
                    "& .MuiOutlinedInput-notchedOutline": {
                        borderRadius: 100,
                    }
                }}
               slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <SearchIcon />
                            </InputAdornment>
                        ),
                    }
                }}
            />

            <div style={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer"
            }} onClick={() => setModalOpen(true)}>

                <span style={{ display: "flex", alignItems: "center", justifyContent: "center", marginRight: 5,
                    width: 25, height: 25, borderRadius: 100, backgroundColor: "#6366f1", fontSize: 15, color: "#fff" }}>
                    { user?.firstName.slice(0, 1) }
                </span>
                { user?.firstName } { user?.lastName }
                <KeyboardArrowDownIcon style={{ fontSize: "17px" }} />
            </div>


            <Modal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                sx={{
                    "& .MuiBackdrop-root": {
                        backgroundColor: "transparent",
                    },
                }}
                disableAutoFocus
            >   
                <div
                    style={{
                        position: "absolute",
                        borderRadius: 8,
                        backgroundColor: "#000",
                        top: 65,
                        right: 20,
                        color: "#fff",
                        fontSize: 14,
                        padding: 25,
                    }}
                >
                    <span style={{ display: "flex", margin: "0px auto 10px auto", alignItems: "center", justifyContent: "center",
                        width: 30, height: 30, borderRadius: 100, backgroundColor: "#6366f1", fontSize: 15, color: "#fff" }}>
                        { user?.firstName.slice(0, 1) }
                    </span>
                    <div style={{ textAlign: "center" }}> { user?.firstName } { user?.lastName } </div>
                    <div style={{ marginBottom: 10, textAlign: "center", color: "gray"}}>{ user?.email }</div>
                    <div style={{ marginTop: 10, marginBottom: 10, height: 1, width: "100%", backgroundColor: "gray" }} />
                    <div style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer" }} onClick={handleLogout}>
                        <LogoutIcon style={{ fontSize: 22 }} />
                        Log out
                    </div>
                </div>
            </Modal>
        
        </div>  
    )
}