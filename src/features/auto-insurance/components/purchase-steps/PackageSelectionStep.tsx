import { PricingWithDisplayMode } from "@/features/auto-insurance/components/pricing/PricingWithDisplayMode";
import { addonOptions, packageOptions } from "@/features/auto-insurance/constants/packageSelectionOptions";
import { PurchaseStepActions } from "./PurchaseStepActions";
import { usePackageSelectionStep } from "./hooks/usePackageSelectionStep";

export const PackageSelectionStep = () => {
	const {
		state,
		setPackageType,
		toggleAddon,
		setPolicyStartDate,
		prevStep,
		minPolicyStart,
		policyEndPreview,
		stepTwoComplete,
		isAdvancing,
		handleNext,
	} = usePackageSelectionStep();

	return (
		<div className="mx-auto max-w-5xl space-y-8 rounded-2xl border border-transparent bg-white p-6 shadow-md md:p-8 dark:border-stone-500 dark:bg-stone-600">
			<div>
				<h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
					Choose Insurance Package
				</h1>
				<p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
					Select a package, when coverage should start, and any additional options.
				</p>
			</div>

			<section className="space-y-3 rounded-2xl border border-gray-200 p-5 dark:border-stone-500">
				<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Policy start</h2>
				<p className="text-sm text-gray-600 dark:text-gray-400">
					Choose the first day of your annual policy. The end date is set automatically
					for a one-year term.
				</p>
				<div className="flex flex-col gap-2 sm:max-w-xs">
					<label htmlFor="policy-start-date" className="text-sm font-medium text-gray-800 dark:text-gray-200">
						Start date
					</label>
					<input
						id="policy-start-date"
						type="date"
						min={minPolicyStart}
						value={state.policyStartDate}
						onChange={(e) => setPolicyStartDate(e.target.value)}
						className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100"
					/>
					<p className="text-sm text-gray-600 dark:text-gray-400">
						Policy ends on{" "}
						<span className="font-medium text-gray-900 dark:text-gray-100">{policyEndPreview}</span>
					</p>
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Packages</h2>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-stretch">
					{packageOptions.map((option) => {
						const isSelected = state.packageType === option.id;

						return (
							<button
								key={option.id}
								type="button"
								onClick={() => setPackageType(option.id)}
								className={`flex h-full min-h-0 w-full flex-col rounded-2xl border p-5 text-left transition ${
									isSelected
										? "border-green-600 bg-green-50 dark:border-green-500 dark:bg-stone-500"
										: "border-gray-200 bg-white hover:border-green-400 dark:border-stone-500 dark:bg-stone-600 dark:hover:border-green-500"
								}`}
							>
								<div className="mb-3 flex shrink-0 items-start justify-between gap-3">
									<h3 className="m-0 text-lg font-semibold leading-snug text-gray-900 dark:text-gray-100">
										{option.title}
									</h3>
									<div
										className={`mt-0.5 h-4 w-4 shrink-0 rounded-full border ${
											isSelected
												? "border-green-600 bg-green-600"
												: "border-gray-400 dark:border-stone-400"
										}`}
										aria-hidden
									/>
								</div>

								<ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
									{option.description.map((item, index) => (
										<li key={`${option.id}-${index}`}>• {item}</li>
									))}
								</ul>
							</button>
						);
					})}
				</div>
			</section>

			<section className="space-y-4">
				<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
					Additional Options
				</h2>

				<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
					{addonOptions.map((addon) => {
						const checked = state.addons.includes(addon.id);

						return (
							<label
								key={addon.id}
								className="flex cursor-pointer items-start gap-3 rounded-2xl border border-gray-200 p-4 dark:border-stone-500"
							>
								<input
									type="checkbox"
									checked={checked}
									onChange={() => toggleAddon(addon.id)}
									className="mt-1 h-4 w-4 shrink-0 accent-green-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-600"
								/>
								<div>
									<p className="font-medium text-gray-900 dark:text-gray-100">{addon.label}</p>
									<p className="text-sm text-gray-600 dark:text-gray-400">
										{addon.description}
									</p>
								</div>
							</label>
						);
					})}
				</div>
			</section>

			<PricingWithDisplayMode title="Price summary" />

			<PurchaseStepActions
				back={{ onClick: prevStep }}
				primary={{
					label: "Next",
					onClick: handleNext,
					disabled: !stepTwoComplete || isAdvancing,
					loading: isAdvancing,
				}}
			/>
		</div>
	);
};
