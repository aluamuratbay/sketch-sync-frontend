export interface IConfirmationDialog {
	open: boolean;
	setOpen: React.Dispatch<React.SetStateAction<boolean>>;
	dialogTitle: string;
	dialogContent: string;
	handleConfirm: Function;
	handleOnClose?: Function;
	setRefresh?: React.Dispatch<React.SetStateAction<boolean>>;
}
