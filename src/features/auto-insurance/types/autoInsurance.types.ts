export type InsurancePackage = "basic" | "standard" | "premium";

export type AddonKey =
	| "roadsideAssistance"
	| "replacementCar"
	| "zeroDeductible";

export type PackageOption = {
	id: InsurancePackage;
	title: string;
	description: string[];
};

export type AddonOption = {
	id: AddonKey;
	label: string;
	description: string;
};

export type DriverInfo = {
	firstName: string;
	lastName: string;
	personalNumber: string;
	birthDate: string;
	phoneNumber: string;
};

export type VehicleInfo = {
	plateNumber: string;
	brand: string;
	model: string;
	year?: number;
	price?: number;
};

export type PricingInfo = {
	annualPrice: number;
	monthlyPrice: number;
};

export type PriceDisplayMode = "monthly" | "annual";

export type PurchaseFlowStep = 1 | 2 | 3;

export type AutoInsuranceState = {
	step: PurchaseFlowStep;
	driver: DriverInfo;
	vehicle: VehicleInfo;
	packageType: InsurancePackage;
	addons: AddonKey[];
	policyStartDate: string;
	pricing: PricingInfo;
	priceDisplayMode: PriceDisplayMode;
};

export type SavedQuote = {
	id: string;
	createdAt: string;
	driver: DriverInfo;
	vehicle: VehicleInfo;
	packageType: InsurancePackage;
	addons: AddonKey[];
	policyStartDate: string;
	pricing: PricingInfo;
};

export type AutoInsuranceContextType = {
	state: AutoInsuranceState;
	setStep: (step: PurchaseFlowStep) => void;
	nextStep: () => void;
	prevStep: () => void;
	updateDriver: (data: Partial<DriverInfo>) => void;
	updateVehicle: (data: Partial<VehicleInfo>) => void;
	setPackageType: (packageType: InsurancePackage) => void;
	toggleAddon: (addon: AddonKey) => void;
	setPricing: (pricing: PricingInfo) => void;
	setPriceDisplayMode: (mode: PriceDisplayMode) => void;
	setPolicyStartDate: (isoDate: string) => void;
	resetForm: () => void;
	restoreFromSavedQuote: (quote: SavedQuote) => void;
};

export type PurchaseStepPrimaryAction = {
	label: string;
	type?: "button" | "submit";
	onClick?: () => void;
	disabled?: boolean;
	loading?: boolean;
	spinnerLabel?: string;
};

export type PurchaseStepBackAction = {
	onClick: () => void;
	disabled?: boolean;
	label?: string;
};

export type AutoInsurancePurchaseNavigationState = {
	driver: DriverInfo;
	vehicle: VehicleInfo;
	packageType: InsurancePackage;
	addons: AddonKey[];
	pricing: PricingInfo;
	policyStartLabel: string;
	policyEndLabel: string;
};
