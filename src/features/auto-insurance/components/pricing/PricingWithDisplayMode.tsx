import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";

type Props = {
	title: string;
};

const tabClass = (on: boolean) =>
	on
		? "rounded-md bg-green-700 px-3 py-1.5 text-sm font-semibold text-white shadow-sm"
		: "rounded-md px-3 py-1.5 text-sm font-semibold text-green-900 hover:bg-green-100/80";

export const PricingWithDisplayMode = ({ title }: Props) => {
	const { state, setPriceDisplayMode } = useAutoInsuranceContext();
	const { annualPrice, monthlyPrice } = state.pricing;
	const annual = state.priceDisplayMode === "annual";

	return (
		<section className="rounded-2xl bg-gray-50 p-5">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
				<h2 className="text-lg font-semibold text-gray-900">{title}</h2>
				<div className="inline-flex rounded-lg bg-green-100 p-1">
					<button
						type="button"
						onClick={() => setPriceDisplayMode("monthly")}
						className={tabClass(!annual)}
					>
						Monthly
					</button>
					<button
						type="button"
						onClick={() => setPriceDisplayMode("annual")}
						className={tabClass(annual)}
					>
						Annual
					</button>
				</div>
			</div>

			<div className="mt-4 rounded-xl bg-white p-4">
				<p className="text-sm text-gray-500">
					{annual ? "Annual premium" : "Monthly premium"}
				</p>
				<p className="mt-1 text-2xl font-bold text-gray-900">
					{(annual ? annualPrice : monthlyPrice).toFixed(2)} GEL{" "}
					<span className="text-base font-normal text-gray-500">
						{annual ? "per year" : "per month"}
					</span>
				</p>
				<p className="mt-3 text-sm text-gray-600">
					{annual ? "Monthly equivalent" : "Annual total"}:{" "}
					<span className="font-medium text-gray-900">
						{(annual ? monthlyPrice : annualPrice).toFixed(2)} GEL{" "}
						{annual ? "per month" : "per year"}
					</span>
				</p>
			</div>
		</section>
	);
};
