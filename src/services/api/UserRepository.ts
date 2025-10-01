import { AxiosError } from "axios";
import { RequestStatusEnum } from "../../enums/RequestStatusEnum";
import { User } from "../../types/User";
import apiClient from "./ApiClient";

const endpoint = "/users";

export interface CreateUser {
	firstName: string;
    lastName: string;
    email: string;
	password: string;
}

export const UserRepository = {
	login: async (email: string, password: string) : Promise<string | null | number> => {
		try {
			const response = await apiClient.post(`${endpoint}/login`, { email, password });
			const token = response.data;
			return token;
		} catch(error) {
			console.error(error);
			if(error instanceof AxiosError && error.response)
				return error.response.status;
			return null;
		}
	},
	logout: async () : Promise<RequestStatusEnum> => {
		try {
			await apiClient.post(`${endpoint}/logout`);
			return RequestStatusEnum.Success;
		} catch(error) {
			console.error(error);
			return RequestStatusEnum.Fail
		}
	},
	create: async (user: CreateUser) : Promise<RequestStatusEnum> => {
		try {
			await apiClient.post(`${endpoint}`, user);
			return RequestStatusEnum.Success;
		} catch(error) {
			console.error(error);
			return RequestStatusEnum.Fail
		}
	},
	getCurrent: async() : Promise<User | null> => {
		try {
			const response = await apiClient.get(`${endpoint}/current`);
			const user = response.data;
			return user;
		} catch(error) {
			console.error(error);
			return null;
		}
	}
};
