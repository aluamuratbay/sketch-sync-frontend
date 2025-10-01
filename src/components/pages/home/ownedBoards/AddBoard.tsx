import { IconButton, Modal, TextField } from "@mui/material";
import { Dispatch, SetStateAction, useState } from "react";
import { BoardRepository } from "../../../../services/api/BoardRepository";
import { RequestStatusEnum } from "../../../../enums/RequestStatusEnum";
import { toast } from "react-toastify";
import { LoadingButton } from "@mui/lab";
import CloseIcon from '@mui/icons-material/Close';
import { OwnedBoard } from "../../../../types/OwnedBoard";

export default function AddBoard({ modalOpen, setModalOpen, setBoards } : { 
    modalOpen: boolean; 
    setModalOpen: Dispatch<SetStateAction<boolean>>,
    setBoards: Dispatch<SetStateAction<OwnedBoard[]>>
}) {
    const [ title, setTitle ] = useState("");
    const [ loading, setLoading ] = useState(false);
    const handleAddBoard = async () => {
        setLoading(true);
        var board = { title };
        var requestStatus = await BoardRepository.create(board);
        if(requestStatus === RequestStatusEnum.Success) {
            toast.success("Board successfully created");
            var ownedBoards = await BoardRepository.getOwned();
            setBoards(ownedBoards);
        } else {
            toast.error("Failed to create a board");
        }
        setLoading(false);
        setModalOpen(false);
    };

    return (
        <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
            <div className="modalContainer">
                <span className="modalTitle">Add Board</span>
                <span style={{ marginBottom: 5 }}>Title</span>
                <div style={{ display: "flex", gap: 10 }}>
                    <TextField 
                        placeholder="Enter title"
                        className="textInput"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                    <LoadingButton 
                        loading={loading}
                        loadingPosition="end"
                        className="buttonPrimary" 
                        disabled={ title.length === 0 }
                        onClick={handleAddBoard}
                        style={{ width: 70 }}
                    >
                        Add
                    </LoadingButton>
                </div>
                <IconButton
                    style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        color: "#000"
                    }}
                    onClick={() => setModalOpen(false)}
                >
                   <CloseIcon />
                </IconButton>
            </div>
        </Modal>
    )
}