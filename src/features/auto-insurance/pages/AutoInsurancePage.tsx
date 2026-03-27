import { AutoInsuranceProvider } from "@/context/AutoInsuranceContext";
import { useAutoInsuranceContext } from "@/context/useAutoInsuranceContext";
import { StepOneForm } from "../components/forms/StepOneForm";

const AutoInsuranceContent = () => {
	const { state } = useAutoInsuranceContext();

	return (
		<div className="max-w-3xl mx-auto p-6">
			<h1 className="text-2xl font-bold mb-6 text-center">
				Purchase Auto Insurance
			</h1>
			{state.step === 1 && <StepOneForm />}
			{state.step === 2 && <div>Step 2: Coverage Selection (Coming Soon)</div>}
			{state.step === 3 && <div>Step 3: Review & Confirm (Coming Soon)</div>}
		</div>
	);
};

const AutoInsurancePage = () => {
	return (
		<AutoInsuranceProvider>
			<AutoInsuranceContent />
		</AutoInsuranceProvider>
	);
};
export default AutoInsurancePage;
