import {
	addonLabels,
	packageLabels,
} from "@/features/auto-insurance/constants/packageSelectionOptions";
import { PurchaseStepActions } from "./PurchaseStepActions";
import { useSummaryStep } from "./hooks/useSummaryStep";

const summaryValue = "font-medium text-green-800 dark:text-green-300";

export const SummaryStep = () => {
	const {
		state,
		prevStep,
		canConfirm,
		isPurchasing,
		handleConfirmPurchase,
		policyStart,
		policyEnd,
		primaryPremiumLabel,
		primaryPremiumAmount,
		primaryPremiumSuffix,
		secondaryPremiumLine,
	} = useSummaryStep();


	return (
		<div className="mx-auto max-w-5xl space-y-8 rounded-2xl border border-transparent bg-white p-6 shadow-md md:p-8 dark:border-stone-500 dark:bg-stone-600">
			<div>
				<h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Review & Confirm</h1>
				<p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
					Check your information before confirming the insurance purchase.
				</p>
			</div>

			<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
				<section className="rounded-2xl border border-gray-200 p-5 dark:border-stone-500">
					<h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
						Driver Information
					</h2>

					<div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
						<div>
							<p className="text-gray-500 dark:text-gray-400">First Name</p>
							<p className={summaryValue}>{state.driver.firstName}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Last Name</p>
							<p className={summaryValue}>{state.driver.lastName}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Personal Number</p>
							<p className={summaryValue}>{state.driver.personalNumber}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Birth Date</p>
							<p className={summaryValue}>{state.driver.birthDate}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Phone Number</p>
							<p className={summaryValue}>{state.driver.phoneNumber}</p>
						</div>
					</div>
				</section>

				<section className="rounded-2xl border border-gray-200 p-5 dark:border-stone-500">
					<h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
						Vehicle Information
					</h2>

					<div className="space-y-3 text-sm text-gray-700 dark:text-gray-300">
						<div>
							<p className="text-gray-500 dark:text-gray-400">Plate Number</p>
							<p className={summaryValue}>{state.vehicle.plateNumber}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Brand</p>
							<p className={summaryValue}>{state.vehicle.brand}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Model</p>
							<p className={summaryValue}>{state.vehicle.model}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Year</p>
							<p className={summaryValue}>{state.vehicle.year}</p>
						</div>

						<div>
							<p className="text-gray-500 dark:text-gray-400">Vehicle Price</p>
							<p className={summaryValue}>{state.vehicle.price} GEL</p>
						</div>
					</div>
				</section>
			</div>

			<section className="rounded-2xl border border-gray-200 p-5 dark:border-stone-500">
				<h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
					Insurance Details
				</h2>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
					<div>
						<p className="text-sm text-gray-500 dark:text-gray-400">Selected Package</p>
						<p className={`mt-1 ${summaryValue}`}>
							{packageLabels[state.packageType]}
						</p>
					</div>

					<div>
						<p className="text-sm text-gray-500 dark:text-gray-400">Additional Options</p>
						{state.addons.length > 0 ? (
							<ul className="mt-1 space-y-1 text-sm font-medium text-green-800 dark:text-green-300">
								{state.addons.map((addon) => (
									<li key={addon}>{addonLabels[addon]}</li>
								))}
							</ul>
						) : (
							<p className="mt-1 text-sm font-medium text-green-800 dark:text-green-300">
								No add-ons selected
							</p>
						)}
					</div>

					<div className="md:col-span-2 grid grid-cols-1 gap-6 border-t border-gray-100 pt-6 dark:border-stone-500 md:grid-cols-2">
						<div>
							<p className="text-sm text-gray-500 dark:text-gray-400">Policy Start Date</p>
							<p className={`mt-1 ${summaryValue}`}>{policyStart}</p>
						</div>
						<div>
							<p className="text-sm text-gray-500 dark:text-gray-400">Policy End Date</p>
							<p className={`mt-1 ${summaryValue}`}>{policyEnd}</p>
						</div>
					</div>

					<div className="md:col-span-2 border-t border-gray-100 pt-6 dark:border-stone-500">
						<p className="text-sm text-gray-500 dark:text-gray-400">{primaryPremiumLabel}</p>
						<p className="mt-1 text-xl font-bold text-green-800 dark:text-green-300">
							{primaryPremiumAmount.toFixed(2)} GEL{" "}
							<span className="text-base font-semibold text-green-700 dark:text-green-400">
								{primaryPremiumSuffix}
							</span>
						</p>
						<p className="mt-2 text-sm font-medium text-green-700 dark:text-green-400">
							{secondaryPremiumLine}
						</p>
					</div>
				</div>
			</section>

			<PurchaseStepActions
				back={{ onClick: prevStep, disabled: isPurchasing }}
				primary={{
					label: "Purchase",
					onClick: handleConfirmPurchase,
					disabled: !canConfirm || isPurchasing,
					loading: isPurchasing,
					spinnerLabel: "Processing purchase",
				}}
			/>
		</div>
	);
};
