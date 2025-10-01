import { RequestStatusEnum } from "../../enums/RequestStatusEnum";
import { RoleEnum } from "../../enums/RoleEnum";
import { SharedBoard } from "../../types/SharedBoard";
import { OwnedBoard } from "../../types/OwnedBoard";
import apiClient from "./ApiClient";
import { AxiosError } from "axios";

const endpoint = "/boards";

export interface CreateBoard {
    title: string;
}

export interface UpdateBoard {
    title?: string;
	content: string;
	preview: string;
}

export interface AddBoardMember {
    boardId: string;
    email: string;
    role: RoleEnum;
}

export interface UpdateBoardMember {
    boardId: string;
    userId: string;
    role: RoleEnum;
}

export const BoardRepository = {
	create: async (board: CreateBoard) : Promise<RequestStatusEnum> => {
		try {
			await apiClient.post(endpoint, board);
			return RequestStatusEnum.Success;
		} catch(error) {
			console.error(error);
			return RequestStatusEnum.Fail
		}
	},
	getOwned: async(onAuthError: () => void = () => {}) : Promise<OwnedBoard[]> => {
		try {
			const response = await apiClient.get(`${endpoint}/owned`);
			const boards = response.data;
			return boards;
		} catch(error) {
			console.error(error);
			if(error instanceof AxiosError && error?.response?.status) 
				onAuthError();
			return [];
		}
	},
	getOwnedBoard: async(boardId: string) : Promise<OwnedBoard | null> => {
		try {
			const response = await apiClient.get(`${endpoint}/owned/${boardId}`);
			const board = response.data;
			return board;
		} catch(error) {
			console.error(error);
			return null;
		}
	},
    getShared: async(onAuthError: () => void = () => {}) : Promise<SharedBoard[]> => {
		try {
			const response = await apiClient.get(`${endpoint}/shared`);
			const boards = response.data;
			return boards;
		} catch(error) {
			console.error(error);
			if(error instanceof AxiosError && error?.response?.status) 
				onAuthError();
			return [];
		}
	},
	 getSharedBoard: async(boardId: string) : Promise<SharedBoard | null> => {
		try {
			const response = await apiClient.get(`${endpoint}/shared/${boardId}`);
			const board = response.data;
			return board;
		} catch(error) {
			console.error(error);
			return null;
		}
	},
    addMember: async(addMember: AddBoardMember) : Promise<RequestStatusEnum> => {
        try {
			await apiClient.post(`${endpoint}/member`, addMember);
			return RequestStatusEnum.Success;
		} catch(error) {
			console.error(error);
			return RequestStatusEnum.Fail
		}
    },
	updateMember: async(updateMember: UpdateBoardMember) : Promise<RequestStatusEnum> => {
        try {
			await apiClient.put(`${endpoint}/member`, updateMember);
			return RequestStatusEnum.Success;
		} catch(error) {
			console.error(error);
			return RequestStatusEnum.Fail
		}
    },
	updateBoard: async(boardId: string, updateBoard: UpdateBoard) : Promise<RequestStatusEnum> => {
		 try {
			await apiClient.put(`${endpoint}/${boardId}`, updateBoard);
			return RequestStatusEnum.Success;
		} catch(error) { 
			console.error(error);
			return RequestStatusEnum.Fail
		}
	},
    deleteBoard: async(boardId: string) : Promise<RequestStatusEnum> => {
        try {
			await apiClient.delete(`${endpoint}/${boardId}`);
			return RequestStatusEnum.Success;
		} catch(error) {
			console.error(error);
			return RequestStatusEnum.Fail
		}
    }
};