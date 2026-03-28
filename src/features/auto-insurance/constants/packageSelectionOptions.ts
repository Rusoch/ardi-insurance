import type {
	AddonKey,
	AddonOption,
	InsurancePackage,
	PackageOption,
} from "../types/autoInsurance.types";

export const packageOptions = [
	{
		id: "basic",
		title: "Basic",
		description: ["Third-party damage coverage", "Minimal price"],
	},
	{
		id: "standard",
		title: "Standard",
		description: [
			"Third-party damage coverage",
			"Theft coverage",
			"Glass damage coverage",
		],
	},
	{
		id: "premium",
		title: "Premium",
		description: [
			"Everything in Standard",
			"Natural events coverage",
			"Own vehicle damage coverage",
		],
	},
] satisfies PackageOption[];

export const addonOptions = [
	{
		id: "roadsideAssistance",
		label: "Roadside Assistance",
		description: "+40 GEL",
	},
	{
		id: "replacementCar",
		label: "Replacement Car",
		description: "+90 GEL",
	},
	{
		id: "zeroDeductible",
		label: "0% Deductible",
		description: "+15% of total price",
	},
] satisfies AddonOption[];

export const packageLabels = Object.fromEntries(
	packageOptions.map((item) => [item.id, item.title]),
) as Record<InsurancePackage, string>;

export const addonLabels = Object.fromEntries(
	addonOptions.map((item) => [item.id, item.label]),
) as Record<AddonKey, string>;
