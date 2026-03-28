import { BrowserRouter, Routes, Route } from "react-router-dom";
import AutoInsurancePurchasePage from "./features/auto-insurance/pages/AutoInsurancePurchasePage";
import AutoInsuranceLandingPage from "./features/auto-insurance/pages/AutoInsuranceLandingPage";
import { AutoInsuranceLayout } from "./features/auto-insurance/pages/AutoInsuranceLayout";
import { ToastProvider } from "@/shared/components/toast/ToastContext";

function App() {
	return (
		<BrowserRouter>
			<ToastProvider>
				<Routes>
					<Route path="/" element={<AutoInsuranceLandingPage />} />
					<Route element={<AutoInsuranceLayout />}>
						<Route path="/auto-insurance" element={<AutoInsurancePurchasePage />} />
					</Route>
				</Routes>
			</ToastProvider>
		</BrowserRouter>
	);
}

export default App;
