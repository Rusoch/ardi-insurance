export type InsurancePackage = "basic" | "standard" | "premium";

export type AddonKey =
	| "roadsideAssistance"
	| "replacementCar"
	| "zeroDeductible";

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

export type AutoInsuranceState = {
	step: number;
	driver: DriverInfo;
	vehicle: VehicleInfo;
	packageType: InsurancePackage;
	addons: AddonKey[];
	pricing: PricingInfo;
};

export type AutoInsuranceContextType = {
	state: AutoInsuranceState;
	setStep: (step: number) => void;
	nextStep: () => void;
	prevStep: () => void;
	updateDriver: (data: Partial<DriverInfo>) => void;
	updateVehicle: (data: Partial<VehicleInfo>) => void;
	setPackageType: (packageType: InsurancePackage) => void;
	toggleAddon: (addon: AddonKey) => void;
	setPricing: (pricing: PricingInfo) => void;
	resetForm: () => void;
};
