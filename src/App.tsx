import { BrowserRouter, Routes, Route } from "react-router-dom";
import AutoInsurancePurchasePage from "./features/auto-insurance/pages/AutoInsurancePurchasePage";
import AutoInsuranceLandingPage from "./features/auto-insurance/pages/AutoInsuranceLandingPage";
import AutoInsurancePage from "./features/auto-insurance/pages/AutoInsurancePage";
import { AutoInsuranceLayout } from "./features/auto-insurance/pages/AutoInsuranceLayout";
import { ToastProvider } from "@/shared/components/toast/ToastContext";
import { ThemeToggle } from "@/shared/components/ThemeToggle";

function App() {
	return (
		<div className="min-h-dvh bg-gray-50 text-gray-900 dark:bg-stone-700 dark:text-stone-100">
			<ThemeToggle />
			<BrowserRouter>
				<ToastProvider>
					<Routes>
						<Route path="/" element={<AutoInsuranceLandingPage />} />
						<Route path="/auto-insurance" element={<AutoInsuranceLayout />}>
							<Route index element={<AutoInsurancePage />} />
							<Route path="purchase" element={<AutoInsurancePurchasePage />} />
						</Route>
					</Routes>
				</ToastProvider>
			</BrowserRouter>
		</div>
	);
}

export default App;
