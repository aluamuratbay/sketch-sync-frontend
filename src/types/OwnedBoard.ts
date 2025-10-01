import { BoardMember } from "./BoardMember";

export type OwnedBoard = {
    id: string;
    title: string;
    createdAt: string;
    updatedAt: string;
    content: string;
    members: BoardMember[];
    preview: string;
}