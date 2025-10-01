import { Route, Routes, useNavigate } from "react-router";
import { Sidebar } from "../../layout/Sidebar";
import OwnedBoards from "./ownedBoards";
import SharedBoards from "./sharedBoards";
import Header from "../../layout/Header";
import { useEffect } from "react";
import "./index.css";
import { useAppContext } from "../../../app/hooks";

export default function HomePage() {
	const { jwtToken } = useAppContext();
	const navigate = useNavigate();

	useEffect(() => {
		if(!jwtToken) navigate("/login");
	}, [jwtToken, navigate]);
	
	return (
		<div style={{ width: "100%" }}>
			<div style={{ display: "flex"  }}>
				<Sidebar />

				<div style={{ width: "100%" }}>
					<Header />
					<Routes>
						<Route path="/" element={<OwnedBoards />} />
                        <Route path="/shared" element={<SharedBoards />} />
					</Routes>
				</div>
			</div>
		</div>
	);
}