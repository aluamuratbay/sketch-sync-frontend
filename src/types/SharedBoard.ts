import { RoleEnum } from "../enums/RoleEnum";
import { BoardMember } from "./BoardMember";
import { User } from "./User";

export type SharedBoard = {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
    content: string;
    owner: User;
    role: RoleEnum;
    members: BoardMember[];
    preview: string;
}
