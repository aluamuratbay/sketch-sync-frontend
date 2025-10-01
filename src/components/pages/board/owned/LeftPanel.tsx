import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { Button, IconButton, MenuItem, Select, Skeleton } from '@mui/material';
import { useNavigate } from 'react-router';
import AddIcon from '@mui/icons-material/Add';
import AddMember from './AddMember';
import { Dispatch, SetStateAction, useState } from 'react';
import { OwnedBoard } from '../../../../types/OwnedBoard';
import { useAppContext } from '../../../../app/hooks';
import { WhiteboardElement } from '../whiteboard/Whiteboard';
import { BoardRepository, UpdateBoardMember } from '../../../../services/api/BoardRepository';
import { RequestStatusEnum } from '../../../../enums/RequestStatusEnum';
import { toast } from 'react-toastify';
import { LoadingButton } from '@mui/lab';
import { RoleEnum } from '../../../../enums/RoleEnum';
import ConfirmationDialog from '../../../shared/ConfirmationDialog';

function downloadURI(uri: string, name: string) {
  var link = document.createElement('a');
  link.download = name;
  link.href = uri;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function LeftPanel({ loading, board, stageRef, elements, setRefresh } : { 
    loading: boolean,
    board: OwnedBoard | null, 
    stageRef: React.RefObject<any>,
    elements: WhiteboardElement[],
    setRefresh: Dispatch<SetStateAction<boolean>>
}) {
    const { user } = useAppContext();
    const [addMemberModalOpen, setAddMemberModalOpen] = useState(false);
    const navigate = useNavigate();
    const [ saving, setSaving ] = useState(false);

    const [ editMemberModalOpen, setEditMemberModalOpen ] = useState(false);
    const [ updateMemberRequest, setUpdateMemberRequest ] = useState<UpdateBoardMember | null>(null);

    const handleExport = () => {
        if(!stageRef.current) return;
		const uri = stageRef.current.toDataURL();
        
		downloadURI(uri, 'Products.png');
	};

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

    const handleMemberRoleChange = async () => {
        if(!updateMemberRequest) return;
        const requestStatus = await BoardRepository.updateMember(updateMemberRequest);
        if(requestStatus === RequestStatusEnum.Success) {
            toast.success("Successfully edited the member role");
        } else {
            toast.error("Failed to edit the member role");
        }
    }

    return (
        <div className="leftBarContainer">
            <div className="boardTitleWrapper">
                <IconButton onClick={() => { navigate("/") }} className="iconButton" >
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
                { user &&
                    <div style={{
                        display: "flex",
                        alignItems: "center",
                        fontSize: 14
                        }}>
                        <span className="memberIcon">
                            { user.firstName.slice(0, 1) }
                        </span>
                        <div style={{ marginRight: "auto" }}>{ user.firstName } { user.lastName }</div>
                        <span style={{ width: 70, fontSize: 13, color: "#cdcdcd" }}>Owner</span>
                    </div>
                }

                { loading && 
                    <>
                        <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "24px", width: "100%" }} />
                        <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "24px", width: "100%" }} />
                        <Skeleton variant="text" sx={{ bgcolor: "#374151", fontSize: "24px", width: "100%" }} />
                    </>
                }
                
                { board !== null &&
                    board.members.map(member => 
                        <div key={member.userId} className="memberWrapper">
                            <span className="memberIcon">
                                { member.firstName.slice(0, 1) }
                            </span>
                            <div style={{ marginRight: "auto" }}>{ member.firstName } { member.lastName }</div>
                            <Select
                                value={member.role}
                                onChange={(e) => {
                                    setUpdateMemberRequest({
                                        boardId: board.id,
                                        userId: member.userId,
                                        role: e.target.value
                                    });
                                    setEditMemberModalOpen(true);
                                }}
                                className="memberRoleSelect"
                            >
                                { Object.values(RoleEnum).map(role => 
                                    <MenuItem key={role} value={role}>{ role }</MenuItem>
                                )}
                            </Select>
                        </div>
                    )
                }
            </div>

            <div className="divider" />

            <div className="leftBarButtonWrapper">
                <Button className="leftBarButton" onClick={() => setAddMemberModalOpen(true)}>
                    <AddIcon />
                    Add Participant
                </Button>
              
                <Button className="leftBarButton" onClick={handleExport}>
                    <FileDownloadIcon />
                   Export
                </Button>

                <LoadingButton 
                    loading={saving}
                    loadingPosition="end"
                    className="buttonPrimary" 
                    onClick={handleSave}
                    disabled={loading}
                    style={{ marginTop: 10 }}
                >
                    Save
                </LoadingButton>
            </div>

            <AddMember modalOpen={addMemberModalOpen} setModalOpen={setAddMemberModalOpen} setRefresh={setRefresh} />
             <ConfirmationDialog 
                open={ editMemberModalOpen }
                setOpen={ setEditMemberModalOpen }
                dialogTitle="Edit Member Role"
                dialogContent={`Do you want to change the member status to "${ updateMemberRequest?.role }"?`}
                handleConfirm={handleMemberRoleChange}
                handleOnClose={() => setUpdateMemberRequest(null)}
                setRefresh={setRefresh}
            />
        </div>
    )
}