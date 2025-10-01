import { BrowserRouter, Route, Routes } from 'react-router';
import { LoginPage } from './components/pages/login';
import HomePage from './components/pages/home';
import BoardPage from './components/pages/board';
import { ToastContainer } from 'react-toastify';

function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/*" element={<HomePage />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/boards/*" element={<BoardPage />} />
			</Routes>
			<ToastContainer 
				autoClose={2000}
				hideProgressBar={true}
			/>
		</BrowserRouter>
	);
}

export default App;
