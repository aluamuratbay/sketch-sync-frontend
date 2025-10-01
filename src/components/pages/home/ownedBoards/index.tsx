import { Button, IconButton, Skeleton } from "@mui/material"
import AddIcon from '@mui/icons-material/Add';
import { useEffect, useState } from "react";
import AddBoard from "./AddBoard";
import { useNavigate } from "react-router";
import { BoardRepository } from "../../../../services/api/BoardRepository";
import { useAppContext, useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { clearData, setOwnedBoards } from "../../../../app/dataSlice";
import { OwnedBoard } from "../../../../types/OwnedBoard";
import DeleteIcon from '@mui/icons-material/Delete';
import ConfirmationDialog from "../../../shared/ConfirmationDialog";
import { RequestStatusEnum } from "../../../../enums/RequestStatusEnum";
import { toast } from "react-toastify";
import { formatDistanceToNow } from "date-fns";

export default function OwnedBoards() {
    const [ addBoardModalOpen, setAddBoardModalOpen ] = useState(false);
    const [ deleteModalOpen, setDeleteModalOpen ] = useState(false);
    const [ loading, setLoading ] = useState(false);
    const [ refresh, setRefresh ] = useState(false);

    const [ boards, setBoards ] = useState<OwnedBoard[]>([]);
    const [ selectedBoard, setSelectedBoard ] = useState<OwnedBoard | null>(null);

    const { setJwtToken, setUser } = useAppContext();
    const ownedBoards = useAppSelector((state) => state.data.ownedBoards);
    const searchValue = useAppSelector((state => state.data.searchValue));
    
    const dispatch = useAppDispatch()
    const navigate = useNavigate();
    
    const handleDelete = async () => {
        if(!selectedBoard) return;
        const requestStatus = await BoardRepository.deleteBoard(selectedBoard.id);
        if(requestStatus === RequestStatusEnum.Success) {
            toast.success("Successfully deleted the board");
        } else {
            toast.error("Failed to delete the board");
        }
    };

    useEffect(() => {
        if(!refresh && ownedBoards.length > 0) return;
        const onAuthError = async () => {
            setJwtToken("");
            setUser(null);
            dispatch(clearData());
            localStorage.clear();
            navigate("/login");
        };

        (async () => {
            setLoading(true);
            var data = await BoardRepository.getOwned(onAuthError);
            dispatch(setOwnedBoards(data));
            setLoading(false);
            setRefresh(false);
        })();
    }, [refresh, dispatch, ownedBoards.length, navigate, setJwtToken, setUser]);

    useEffect(() => {
        if(searchValue.length > 0) {
            setBoards(ownedBoards.filter(b => b.title.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())))
        } else {
            setBoards(ownedBoards);
        }
    }, [ownedBoards, searchValue]);

    return (
        <div style={{ position: "relative", padding: 20 }}> 
            <Button
                className="addBoardButton"
                onClick={() => setAddBoardModalOpen(true)}
            >
                <AddIcon />
                Add Board
            </Button>

   
            <div className="pageTitle">My Boards</div>
            
            <div className="cardContainer">
                { loading && new Array(7).fill(0).map((row, index) => 
                    <Skeleton key={index} sx={{ borderRadius: "8px" }}  variant="rectangular" width={250} height={214} />
                )} 
          
                { !loading && boards.map(board => {
                    return (
                        <div key={ board.id } className="card" onClick={() => navigate("/boards/owned/" + board.id)}>
                            <div className="previewWrapper">
                                { board.preview && 
                                    <img src={board.preview} className="preview" alt="Board preview" />
                                }
                            </div>

                            <div style={{ padding: 10 }}>
                                <div style={{ display: "flex", justifyContent: "space-between" }}>
                                    <div>{ board.title  } </div>
                                    <IconButton className="iconButton" 
                                    onClick={(e) => {  
                                        e.stopPropagation(); 
                                        setSelectedBoard(board);
                                        setDeleteModalOpen(true);
                                    }}
                                    >
                                        <DeleteIcon style={{ fontSize: 20, color: "#333" }} />
                                    </IconButton>
                                 </div>
                                <div style={{ fontSize: 12, color: "gray" }}>Created: { new Date(board.createdAt).toLocaleString() }</div>
                                <div style={{ fontSize: 12, color: "gray" }}>Updated {formatDistanceToNow(new Date(board.updatedAt), { addSuffix: true })}</div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <AddBoard modalOpen={addBoardModalOpen} setModalOpen={setAddBoardModalOpen} setBoards={setBoards} />
            <ConfirmationDialog 
                open={ deleteModalOpen }
                setOpen={ setDeleteModalOpen }
                dialogTitle="Delete Board"
                dialogContent={`Do you want to delete the board "${ selectedBoard?.title }"?`}
                handleConfirm={handleDelete}
                setRefresh={setRefresh}
            />
        </div>
    )
}