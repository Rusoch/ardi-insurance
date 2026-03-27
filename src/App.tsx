import { AutoInsuranceProvider } from "./context/AutoInsuranceContext";
import AutoInsurancePage from "./features/auto-insurance/pages/AutoInsurancePage";

function App() {
	return (
		<>
			<AutoInsuranceProvider>
				<AutoInsurancePage />
			</AutoInsuranceProvider>
		</>
	);
}

export default App;
