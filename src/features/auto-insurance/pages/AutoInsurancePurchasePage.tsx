import { Link } from "react-router-dom";
import { QuoteHistory } from "@/features/auto-insurance/components/QuoteHistory";
import {
	DriverAndVehicleInfoStep,
	PackageSelectionStep,
	SummaryStep,
} from "@/features/auto-insurance/components/purchase-steps";
import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import type { PurchaseFlowStep } from "@/features/auto-insurance/types/autoInsurance.types";

const checkpointClass = (
	stepIndex: PurchaseFlowStep,
	currentStep: PurchaseFlowStep,
) => {
	if (currentStep === stepIndex) {
		return "bg-green-700 text-white";
	}
	if (currentStep > stepIndex) {
		return "bg-green-600 text-white";
	}
	return "bg-green-200 text-green-900 dark:bg-green-900/40 dark:text-green-100";
};

const purchaseSteps = [
	{ step: 1 as const, label: "Driver & Vehicle Info", icon: "🪪" },
	{ step: 2 as const, label: "Packages", icon: "🛡️" },
	{ step: 3 as const, label: "Summary", icon: "📋" },
];

const AutoInsurancePurchasePage = () => {
	const { state, resetForm } = useAutoInsuranceContext();

	const stepContent = {
		1: <DriverAndVehicleInfoStep />,
		2: <PackageSelectionStep />,
		3: <SummaryStep />,
	}[state.step];

	return (
		<div className="mx-auto max-w-6xl p-6">
			<div className="mb-6 space-y-4">
				<div className="flex justify-start">
					<Link
						to="/"
						onClick={resetForm}
						className="text-sm font-semibold text-green-800 transition hover:text-green-900 hover:underline dark:text-green-400 dark:hover:text-green-300"
					>
						← Back to home
					</Link>
				</div>
				<h1 className="text-center text-2xl font-bold text-gray-900 dark:text-gray-100">
					Purchase Auto Insurance
				</h1>
			</div>

			<div className="mb-8 flex flex-wrap items-center justify-center gap-3 text-sm font-medium">
				{purchaseSteps.map(({ step, label, icon }) => (
					<div
						key={step}
						className={`rounded-full px-4 py-2 ${checkpointClass(step, state.step)}`}
					>
						{icon} {label}
					</div>
				))}
			</div>

			<div className="mb-8">
				<QuoteHistory />
			</div>

			{stepContent}
		</div>
	);
};

export default AutoInsurancePurchasePage;
