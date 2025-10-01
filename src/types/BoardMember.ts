import { RoleEnum } from "../enums/RoleEnum";

export type BoardMember = {
    userId: string;
    firstName: string;
    lastName: string;
    email: string;
    role: RoleEnum;
}