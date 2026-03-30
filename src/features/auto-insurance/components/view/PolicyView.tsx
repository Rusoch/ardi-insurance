import type {
	DriverInfo,
	VehicleInfo,
	PricingInfo,
	InsurancePackage,
} from "../../types/autoInsurance.types";

type PolicyViewProps = {
	driver: DriverInfo;
	vehicle: VehicleInfo;
	packageType: InsurancePackage;
	pricing: PricingInfo;
	packageLabel: string;
	addonLabels?: string[];
};

export const PolicyView = ({
	driver,
	vehicle,
	pricing,
	packageLabel,
	addonLabels: addonLabelList,
}: PolicyViewProps) => {
	const fullName = `${driver.firstName} ${driver.lastName}`;
	const policyNumber = `POL-${new Date().getFullYear()}-${vehicle.plateNumber || "0000"}`;
	const vehicleLabel = `${vehicle.brand} ${vehicle.model}${
		vehicle.year ? ` (${vehicle.year})` : ""
	}`;

	return (
		<section className="rounded-2xl border border-gray-200 bg-gray-50 p-5 shadow-sm dark:border-stone-500 dark:bg-stone-600">
			<div className="mb-4 flex items-center justify-between">
				<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Policy Preview</h2>
				<span className="rounded-full bg-gray-200 px-3 py-1 text-xs font-medium text-gray-700 dark:bg-stone-500 dark:text-stone-100">
					Preview Only
				</span>
			</div>

			<div className="mx-auto max-w-[720px] rounded-md border border-gray-300 bg-white p-8 shadow dark:border-stone-400 dark:bg-stone-500">
				<div className="mb-6 border-b border-gray-200 pb-4 text-center dark:border-stone-500">
					<h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
						Auto Insurance Policy
					</h3>
					<p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
						Policy No: {policyNumber}
					</p>
				</div>

				<div className="grid gap-3 text-sm text-gray-800 dark:text-gray-200 sm:grid-cols-2">
					<p>
						<span className="font-semibold">Policy Holder:</span> {fullName}
					</p>

					<p>
						<span className="font-semibold">Personal Number:</span>{" "}
						{driver.personalNumber}
					</p>

					<p>
						<span className="font-semibold">Vehicle:</span> {vehicleLabel}
					</p>

					<p>
						<span className="font-semibold">Plate Number:</span>{" "}
						{vehicle.plateNumber}
					</p>

					<p>
						<span className="font-semibold">Selected Package:</span>{" "}
						{packageLabel}
					</p>

					{addonLabelList && addonLabelList.length > 0 && (
						<p className="sm:col-span-2">
							<span className="font-semibold">Additional coverage:</span>{" "}
							{addonLabelList.join(", ")}
						</p>
					)}

					<p>
						<span className="font-semibold">Monthly Premium:</span> ₾
						{pricing.monthlyPrice.toFixed(2)}
					</p>

					<p>
						<span className="font-semibold">Annual Premium:</span> ₾
						{pricing.annualPrice.toFixed(2)}
					</p>
				</div>

				<div className="mt-8 border-t border-gray-200 pt-4 text-xs text-gray-500 dark:border-stone-500 dark:text-gray-400">
					Thanks for choosing our auto insurance!
				</div>
			</div>
		</section>
	);
};
