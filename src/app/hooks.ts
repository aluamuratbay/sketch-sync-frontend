import { useContext } from "react";
import { AppContext } from "./AppState";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "./store";

export function useAppContext() {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error("App context is not provided.");
    }
    return context;
};

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();