import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { OwnedBoard } from "../types/OwnedBoard";
import { SharedBoard } from "../types/SharedBoard";

interface DataState {
    ownedBoards: OwnedBoard[];
    sharedBoards: SharedBoard[];
    searchValue: string;
};

const initialState : DataState = {
    ownedBoards: [],
    sharedBoards: [],
    searchValue: ""
};

export const dataSlice = createSlice({
    name: 'data',
    initialState,
    reducers: {
        setOwnedBoards: (state, action: PayloadAction<OwnedBoard[]>) => {
            state.ownedBoards = action.payload;
        },
        setSharedBoards: (state, action: PayloadAction<SharedBoard[]>) => {
            state.sharedBoards = action.payload 
        },
        setSearchValue: (state, action: PayloadAction<string>) => {
            state.searchValue = action.payload 
        },
        clearOwnedBoards: (state) => {
            state.ownedBoards = [];
        },
        clearSharedBoards: (state) => {
            state.sharedBoards = [];
        },
        clearData: (state) => {
            state = initialState;
        }
    },
})

export const { setOwnedBoards, setSharedBoards, setSearchValue, clearOwnedBoards, clearSharedBoards, clearData } = dataSlice.actions;
export default dataSlice.reducer;