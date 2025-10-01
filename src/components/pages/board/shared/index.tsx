import { useEffect, useRef, useState } from "react";
import Whiteboard, { WhiteboardElement } from "../whiteboard/Whiteboard";
import LeftPanel from "./LeftPanel";
import { SharedBoard } from "../../../../types/SharedBoard";
import { useNavigate, useParams } from "react-router";
import { BoardRepository } from "../../../../services/api/BoardRepository";
import { RoleEnum } from "../../../../enums/RoleEnum";
import { BoardHub } from "../../../../services/signarR/BoardHub";

export default function Shared() {   
    const stageRef = useRef(null);
    const [board, setBoard] = useState<SharedBoard | null>(null);
    const [ elements, setElements ] = useState<WhiteboardElement[]>([]);
    const [ loading, setLoading ] = useState(false);
    const { boardId } = useParams();
    const naviagate = useNavigate();

    useEffect(() => {
        if(!boardId) {
            naviagate("/shared");
            return;
        }

        (async () => {
            setLoading(true);
            const sharedBoard = await BoardRepository.getSharedBoard(boardId);
            if(!sharedBoard) {
                naviagate("/shared");
                return;
            }
            try {
			    if(sharedBoard.content) setElements(JSON.parse(sharedBoard.content));
            } catch (err) {
                console.error(err);
            } 
            setBoard(sharedBoard);
            setLoading(false);
        })()
    }, [boardId, naviagate]);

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
            <LeftPanel loading={loading} board={board} stageRef={stageRef} elements={elements} />
            <Whiteboard 
                stageRef={stageRef} 
                elements={elements} 
                setElements={updateElements} 
                editable={ board === null ? false : board.role === RoleEnum.Editor } 
            />
        </div>
    )
}