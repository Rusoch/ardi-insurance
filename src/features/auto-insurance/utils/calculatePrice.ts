import type {
	AddonKey,
	DriverInfo,
	InsurancePackage,
	VehicleInfo,
} from "@/features/auto-insurance/types/autoInsurance.types";
import { calculateAge } from "./age";

type CalculatePriceParams = {
	driver: DriverInfo;
	vehicle: VehicleInfo;
	packageType: InsurancePackage;
	addons: AddonKey[];
};

type PriceResult = {
	annualPrice: number;
	monthlyPrice: number;
};

const packageRates: Record<InsurancePackage, number> = {
	basic: 0.012,
	standard: 0.018,
	premium: 0.025,
};

export const calculatePrice = ({
	driver,
	vehicle,
	packageType,
	addons,
}: CalculatePriceParams): PriceResult => {
	const vehiclePrice = Number(vehicle.price);
	const vehicleYear = Number(vehicle.year);
	const currentYear = new Date().getFullYear();
	const age = calculateAge(driver.birthDate);

	let annualPrice = vehiclePrice * packageRates[packageType];

	if (age >= 18 && age <= 25) {
		annualPrice *= 1.2;
	} else if (age >= 61) {
		annualPrice *= 1.15;
	}

	if (currentYear - vehicleYear > 10) {
		annualPrice *= 1.1;
	}

	if (addons.includes("roadsideAssistance")) {
		annualPrice += 40;
	}

	if (addons.includes("replacementCar")) {
		annualPrice += 90;
	}

	if (addons.includes("zeroDeductible")) {
		annualPrice *= 1.15;
	}

	const roundedAnnualPrice = Number(annualPrice.toFixed(2));
	const monthlyPrice = Number((roundedAnnualPrice / 12).toFixed(2));

	return {
		annualPrice: roundedAnnualPrice,
		monthlyPrice,
	};
};
