import OwnedBoard from "./owned";
import SharedBoard from "./shared";
import { Route, Routes } from "react-router";
import "./index.css";

export default function BoardPage() {  
    return (
        <Routes>
            <Route path="/owned/:boardId" element={<OwnedBoard />} />
            <Route path="/shared/:boardId" element={<SharedBoard />} />
        </Routes>
    )
}