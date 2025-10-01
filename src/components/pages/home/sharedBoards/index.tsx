import { useNavigate } from "react-router";
import { SharedBoard } from "../../../../types/SharedBoard";
import { useEffect, useState } from "react";
import { BoardRepository } from "../../../../services/api/BoardRepository";
import { useAppContext, useAppDispatch, useAppSelector } from "../../../../app/hooks";
import { clearData, setSharedBoards } from "../../../../app/dataSlice";
import { Skeleton } from "@mui/material";
import { formatDistanceToNow } from "date-fns";

export default function SharedBoards() {
    const [ boards, setBoards ] = useState<SharedBoard[]>([]);
    const [ loading, setLoading ] = useState(false);

    const { setJwtToken, setUser } = useAppContext();
    const sharedBoards = useAppSelector((state) => state.data.sharedBoards);
    const searchValue = useAppSelector((state => state.data.searchValue));

    const navigate = useNavigate();
    const dispatch = useAppDispatch()
    
    useEffect(() => {
        if(sharedBoards.length > 0) return;
        const onAuthError = async () => {
            setJwtToken("");
            setUser(null);
            dispatch(clearData());
            localStorage.clear();
            navigate("/login");
        };
        
        (async () => {
            setLoading(true);
            var data = await BoardRepository.getShared(onAuthError);
            dispatch(setSharedBoards(data));
            setLoading(false);
        })()
    }, [dispatch, sharedBoards.length, navigate, setJwtToken, setUser]);

    useEffect(() => {
        if(searchValue.length > 0) {
            setBoards(sharedBoards.filter(b => b.title.toLocaleLowerCase().includes(searchValue.toLocaleLowerCase())))
        } else {
            setBoards(sharedBoards);
        }
    }, [sharedBoards, searchValue]);

    return (
        <div style={{ position: "relative", padding: 20 }}> 
            <div className="pageTitle">Shared Boards</div>
            <div className="cardContainer">
                { loading && new Array(7).fill(0).map((row, index) => 
                    <Skeleton key={index} sx={{ borderRadius: "8px" }}  variant="rectangular" width={250} height={214} />
                )} 

                { !loading && boards.map(board => {
                    return (
                        <div key={ board.id } className="card" onClick={() => navigate("/boards/shared/" + board.id)}>
                            <div className="previewWrapper">
                                { board.preview && 
                                    <img src={board.preview} className="preview" alt="Board preview" />
                                }
                            </div>

                            <div style={{ padding: 10 }}>
                                <div>{ board.title  } </div>
                               <div style={{ fontSize: 12, color: "gray" }}>Created: { new Date(board.createdAt).toLocaleString() }</div>
                                <div style={{ fontSize: 12, color: "gray" }}>Updated {formatDistanceToNow(new Date(board.updatedAt), { addSuffix: true })}</div>
                            </div>

                            <div className="boardRole">{ board.role }</div>
                        </div>
                    );
                })}
            </div>
        </div>
    )
}