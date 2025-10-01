import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { Button, IconButton, Skeleton } from '@mui/material';
import { useNavigate } from 'react-router';
import { SharedBoard } from '../../../../types/SharedBoard';
import { useAppContext } from '../../../../app/hooks';
import { LoadingButton } from '@mui/lab';
import { useState } from 'react';
import { WhiteboardElement } from '../whiteboard/Whiteboard';
import { BoardRepository } from '../../../../services/api/BoardRepository';
import { RequestStatusEnum } from '../../../../enums/RequestStatusEnum';
import { toast } from 'react-toastify';
import { RoleEnum } from '../../../../enums/RoleEnum';

function downloadURI(uri: string, name: string) {
  var link = document.createElement('a');
  link.download = name;
  link.href = uri;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function LeftPanel({ board, stageRef, loading, elements } : { 
    loading: boolean,
    board: SharedBoard | null, 
    stageRef: React.RefObject<any>,
    elements: WhiteboardElement[]
})  {
    const { user } = useAppContext();
    const navigate = useNavigate();
    const [ saving, setSaving ] = useState(false);

    const handleSave = async () => {
        if(board === null) return;
        setSaving(true);
        const content = JSON.stringify(elements);
        const preview = stageRef.current.toDataURL();

        const updateBoard = {
            content,
            preview
        };

        const requestStatus = await BoardRepository.updateBoard(board.id, updateBoard);
        if(requestStatus === RequestStatusEnum.Success) {
            toast.success("Successfully saved changes");
        } else {
            toast.error("Failed to save changes");
        }
        setSaving(false);
    };

    const handleExport = () => {
        if(!stageRef.current) return;
		const uri = stageRef.current.toDataURL();
        
		downloadURI(uri, 'Products.png');
	};

    return (
        <div className="leftBarContainer">
            <div className="boardTitleWrapper">
                <IconButton onClick={() => { navigate("/shared") }} className="iconButton" >
                    <ArrowBackIcon style={{ fontSize: 22, color: "#fff" }} /> 
                </IconButton>
                
                { board === null || loading ?
                    <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "40px", width: 120 }} /> :
                    <span className="boardTitle">
                        { board.title }
                    </span> 
                }
            </div>
            <div className="divider" />
            <div style={{ marginBottom: 10, fontSize: 12, color: "gray" }}>
                { board === null || loading ? 
                    <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "18px", width: "100%" }} /> :
                    <>Created Date: { new Date(board.createdAt).toLocaleString() }</>
                }
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 10 }}>
                { loading && 
                    <>
                        <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "24px", width: "100%" }} />
                        <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "24px", width: "100%" }} />
                        <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "24px", width: "100%" }} />
                    </>
                }

                { board !== null &&
                    <div className="memberWrapper">
                       <span className="memberIcon">
                            { board.owner.firstName.slice(0, 1) }
                        </span>
                        <div style={{ marginRight: "auto" }}>{ board.owner.firstName } { board.owner.lastName }</div>
                        <span style={{ fontSize: 13, color: "#cdcdcd" }}>Owner</span>
                    </div>
                }

                { user !== null && board !== null &&
                    <div className="memberWrapper">
                        <span className="memberIcon">
                            { user.firstName.slice(0, 1) }
                        </span>
                        <div style={{ marginRight: "auto" }}>{ user.firstName } { user.lastName }</div>
                        <span style={{ fontSize: 13, color: "#cdcdcd" }}>{ board.role }</span>
                    </div>
                }

                {   board !== null &&
                    board.members.map(member => 
                        <div key={member.userId} className="memberWrapper">
                            <span className="memberIcon">
                                { member.firstName.slice(0, 1) }
                            </span>
                            <div style={{ marginRight: "auto" }}>{ member.firstName } { member.lastName }</div>
                            <span style={{ fontSize: 13, color: "#cdcdcd" }}>{ member.role }</span>
                        </div>
                    )
                }
            </div>

            <div className="divider" />

            <div className="leftBarButtonWrapper">
                <Button className="leftBarButton" onClick={handleExport}>
                    <FileDownloadIcon />
                    Export
                </Button>

                 <LoadingButton 
                    loading={saving}
                    loadingPosition="end"
                    className="buttonPrimary" 
                    onClick={handleSave}
                    disabled={loading || board?.role === RoleEnum.Viewer}
                    style={{ marginTop: 10 }}
                >
                    Save
                </LoadingButton>
            </div>
        </div>
    )
}