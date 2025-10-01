import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { IConfirmationDialog } from "../../types/IConfirmationDialog";
import { useState } from "react";
import { LoadingButton } from "@mui/lab";

export default function ConfirmationDialog(props: IConfirmationDialog) {
	const [ loading, setLoading ] = useState(false);
	const handleCancel = () => {
		if (props.handleOnClose) props.handleOnClose();
		props.setOpen(false);
	};

	const handleOk = async () => {
		setLoading(true);
		await props.handleConfirm();
		props.setOpen(false);
		setLoading(false);
		if (props.setRefresh) props.setRefresh(true);
		if (props.handleOnClose) props.handleOnClose();
	};

	return (
		<Dialog
			open={props.open}
			onClose={() => props.setOpen(false)}
			sx={{
				".MuiPaper-root": {
					backgroundColor: "#fff",
					backgroundImage: "none",
				},
			}}
		>
			<DialogTitle>{props.dialogTitle}</DialogTitle>
			<DialogContent>
				<DialogContentText>{props.dialogContent}</DialogContentText>
			</DialogContent>
			<DialogActions>
				<Button className="buttonSecondary" onClick={handleCancel}>
					Cancel
				</Button>
				<LoadingButton 
					loading={loading}
					loadingPosition="end"
					className="buttonPrimary"
					onClick={handleOk} 
				>
					Ok
				</LoadingButton>
			</DialogActions>
		</Dialog>
	);
}
