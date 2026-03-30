import { Link, useLocation } from "react-router-dom";
import { PolicyView } from "@/features/auto-insurance/components/view/PolicyView";
import {
	addonLabels,
	packageLabels,
} from "@/features/auto-insurance/constants/packageSelectionOptions";
import type { AutoInsurancePurchaseNavigationState } from "@/features/auto-insurance/types/autoInsurance.types";

function isValidPurchaseState(
	state: unknown,
): state is AutoInsurancePurchaseNavigationState {
	if (!state || typeof state !== "object") return false;
	const s = state as Partial<AutoInsurancePurchaseNavigationState>;
	return (
		typeof s.policyStartLabel === "string" &&
		typeof s.policyEndLabel === "string" &&
		s.driver != null &&
		typeof s.driver === "object" &&
		typeof s.driver.firstName === "string" &&
		s.vehicle != null &&
		typeof s.vehicle === "object" &&
		typeof s.vehicle.plateNumber === "string" &&
		s.pricing != null &&
		typeof s.pricing === "object" &&
		typeof s.pricing.annualPrice === "number" &&
		typeof s.pricing.monthlyPrice === "number" &&
		typeof s.packageType === "string" &&
		Array.isArray(s.addons)
	);
}

const AutoInsurancePage = () => {
	const { state } = useLocation();

	if (!isValidPurchaseState(state)) {
		return (
			<div className="mx-auto max-w-lg p-8 text-center">
				<h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">No policy to show</h1>
				<p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
					Complete a purchase from the quote flow to see your policy here.
				</p>
				<Link
					to="/auto-insurance/purchase"
					className="mt-6 inline-block rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
				>
					Start auto insurance
				</Link>
			</div>
		);
	}

	const addonSummary =
		state.addons.length > 0
			? state.addons.map((k) => addonLabels[k]).join(", ")
			: "None";

	return (
		<div className="mx-auto max-w-5xl space-y-8 p-6 md:p-8">
			<div className="rounded-2xl border border-green-200 bg-green-50 p-6 text-center dark:border-stone-500 dark:bg-stone-500 md:p-8">
				<p className="text-sm font-semibold uppercase tracking-wide text-green-800 dark:text-green-300">
					Purchase complete
				</p>
				<h1 className="mt-2 text-2xl font-bold text-gray-900 dark:text-gray-100 md:text-3xl">
					Thank you, {state.driver.firstName}!
				</h1>
				<p className="mt-2 text-gray-700 dark:text-gray-300">
					Your auto insurance is confirmed. Policy period:{" "}
					<span className="font-semibold text-gray-900 dark:text-gray-100">
						{state.policyStartLabel} – {state.policyEndLabel}
					</span>
				</p>
				<p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
					Add-ons: {addonSummary}
				</p>
			</div>

			<PolicyView
				driver={state.driver}
				vehicle={state.vehicle}
				packageType={state.packageType}
				pricing={state.pricing}
				packageLabel={packageLabels[state.packageType]}
				addonLabels={state.addons.map((k) => addonLabels[k])}
			/>

			<div className="flex flex-wrap justify-center gap-4">
				<Link
					to="/auto-insurance/purchase"
					className="inline-flex rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
				>
					Buy another policy
				</Link>
				<Link
					to="/"
					className="inline-flex rounded-lg border border-gray-300 bg-white px-5 py-2.5 text-sm font-semibold text-gray-800 hover:bg-gray-50 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:hover:bg-stone-400"
				>
					Back to home
				</Link>
			</div>
		</div>
	);
};

export default AutoInsurancePage;
