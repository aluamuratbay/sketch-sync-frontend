import { Button, MenuItem, Modal, Select, TextField } from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { RoleEnum } from "../../../../enums/RoleEnum";
import { BoardRepository } from "../../../../services/api/BoardRepository";
import { useParams } from "react-router";
import { RequestStatusEnum } from "../../../../enums/RequestStatusEnum";
import { toast } from "react-toastify";
import { LoadingButton } from "@mui/lab";

export default function AddMember({ modalOpen, setModalOpen, setRefresh } : { 
    modalOpen: boolean; 
    setModalOpen: Dispatch<SetStateAction<boolean>>,
    setRefresh: Dispatch<SetStateAction<boolean>>,
}) {
    const [email, setEmail] = useState(""); 
    const [role, setRole] = useState<RoleEnum>(RoleEnum.Editor);
    const [emailValid, setEmailValid] = useState(false);
    const [ loading, setLoading ] = useState(false);
    const { boardId } = useParams();

    useEffect(() => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const isValid = emailRegex.test(email);
        setEmailValid(email.length > 0 && isValid);
    }, [email]);

    const handleAddMember = async () => {
        if(!boardId) return;
        setLoading(true);
        const request = {
            boardId,
            email,
            role
        }
        const requestStatus = await BoardRepository.addMember(request);
        if(requestStatus === RequestStatusEnum.Success) {
            toast.success("The member was successfully added.");
            setRefresh(true);
            setEmail("");
        } else {
            toast.error("Failed to add the member");
        }
        setLoading(false);
    }

    return (
        <Modal
            open={modalOpen}
            onClose={() => setModalOpen(false)}
        >
            <div style={{ width: 500 }} className="modalContainer">
                <span style={{ marginBottom: 10, fontSize: 18 }}>Add Member</span>
                <div style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                    <TextField 
                        placeholder="Enter email address"
                        className="textInput"
                        style={{ width: "100%" }}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        style={{ fontSize: 14, height: 40, width: 150 }}
                    >
                        { Object.values(RoleEnum).map(role => 
                            <MenuItem key={role} value={role}>{ role }</MenuItem>
                        )}
                    </Select>
                </div>
              
                <div style={{ display: "flex", gap: 10, alignItems: "center", marginTop: "auto", marginLeft: "auto" }}>
                    <Button 
                        variant="outlined" 
                        className="buttonSecondary"
                        onClick={() => setModalOpen(false)}
                    >
                        Cancel
                    </Button>
                    <LoadingButton 
                        loading={loading}
                        loadingPosition="end"
                        className="buttonPrimary" 
                        disabled={ !emailValid }
                        onClick={handleAddMember}
                    >
                        Add
                    </LoadingButton>
                </div>
            </div>
        </Modal>
    )
}