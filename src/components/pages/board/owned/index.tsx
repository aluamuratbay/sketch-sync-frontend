import { useEffect, useRef, useState } from "react";
import Whiteboard, { WhiteboardElement } from "../whiteboard/Whiteboard";
import LeftPanel from "./LeftPanel";
import { useNavigate, useParams } from "react-router";
import { OwnedBoard } from "../../../../types/OwnedBoard";
import { BoardRepository } from "../../../../services/api/BoardRepository";
import { BoardHub } from "../../../../services/signarR/BoardHub";

export default function Owned() {   
    const stageRef = useRef(null);
    const [ board, setBoard ] = useState<OwnedBoard | null>(null);
    const [ elements, setElements ] = useState<WhiteboardElement[]>([]);
    const [ refresh, setRefresh ] = useState(false);
    const [ loading, setLoading ] = useState(false);
    const { boardId } = useParams();
    const naviagate = useNavigate();

    useEffect(() => {
        if(!boardId) {
            naviagate("/");
            return;
        }

        (async () => {
            setLoading(true);
            const ownedBoard = await BoardRepository.getOwnedBoard(boardId);
            if(!ownedBoard) {
                naviagate("/");
                return;
            }
            try {
			    if(ownedBoard.content) setElements(JSON.parse(ownedBoard.content));
            } catch (err) {
                console.error(err);
            } 
            setBoard(ownedBoard);
            setLoading(false);
            setRefresh(false);
        })()
    }, [boardId, naviagate, refresh]);

    useEffect(() => {
        if(!boardId) return;
        let cleanup: (() => void) | undefined;

        (async () => {
            const conn = await BoardHub.init();
            await BoardHub.joinBoard(boardId);

            BoardHub.onShapeUpdate((state) => {
                console.log("Shape updated:", state);
                try {
                    setElements(JSON.parse(state));
                } catch (err) {
                    console.error(err);
                } 
            });

            cleanup = async () => {
                await BoardHub.leaveBoard(boardId);
                conn.stop();
            };
        })()

        return () => cleanup?.();;
    }, [boardId]);

    const updateElements = async (state: WhiteboardElement[]) => {
        if(!boardId) return;
        setElements(state);
        await BoardHub.sendShapeUpdate(boardId, JSON.stringify(state));
    };

    return (
        <div style={{
            display: "flex",
            backgroundColor: "#fff",
        }}>
            <LeftPanel loading={loading} board={board} stageRef={stageRef} elements={elements} setRefresh={setRefresh} />
            <Whiteboard 
                stageRef={stageRef} 
                elements={elements} 
                setElements={updateElements} 
                editable={ board === null ? false : true } 
            />
        </div>
    )
}