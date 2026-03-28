import type { DriverInfo, VehicleInfo } from "@/features/auto-insurance/types/autoInsurance.types";
import { calculateAge } from "./age";
import { getAnnualPolicyPeriodFromStartInput } from "@/features/auto-insurance/utils/policyPeriod";

export const PHONE_PREFIX = "+995";
export const PHONE_DIGIT_LENGTH = 9;

export type StepOneErrors = {
	firstName: string;
	lastName: string;
	personalNumber: string;
	birthDate: string;
	phoneNumber: string;
	plateNumber: string;
	brand: string;
	model: string;
	year: string;
	price: string;
};

export const initialStepOneErrors: StepOneErrors = {
	firstName: "",
	lastName: "",
	personalNumber: "",
	birthDate: "",
	phoneNumber: "",
	plateNumber: "",
	brand: "",
	model: "",
	year: "",
	price: "",
};

export const getOnlyDigits = (value: string): string => {
	return value.replace(/\D/g, "");
};

export const VEHICLE_PLATE_REGEX = /^[A-Z]{2}\d{3}[A-Z]{2}$/;

export const normalizeVehiclePlateInput = (raw: string): string => {
	const cleaned = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
	let out = "";
	for (const ch of cleaned) {
		if (out.length < 2) {
			if (/[A-Z]/.test(ch)) out += ch;
		} else if (out.length < 5) {
			if (/\d/.test(ch)) out += ch;
		} else if (out.length < 7) {
			if (/[A-Z]/.test(ch)) out += ch;
		}
	}
	return out;
};

export const validateStepOne = (
	driver: DriverInfo,
	vehicle: VehicleInfo,
): StepOneErrors => {
	const errors: StepOneErrors = { ...initialStepOneErrors };
	const currentYear = new Date().getFullYear();
	const phoneLocalPart = driver.phoneNumber.startsWith(PHONE_PREFIX)
		? driver.phoneNumber.slice(PHONE_PREFIX.length)
		: driver.phoneNumber;
	const phoneRegex = new RegExp(`^\\d{${PHONE_DIGIT_LENGTH}}$`);

	if (!driver.firstName.trim()) {
		errors.firstName = "First name is required";
	}

	if (!driver.lastName.trim()) {
		errors.lastName = "Last name is required";
	}

	if (!driver.personalNumber.trim()) {
		errors.personalNumber = "Personal number is required";
	} else if (!/^\d{11}$/.test(driver.personalNumber)) {
		errors.personalNumber =
			"Personal number must contain exactly 11 digits";
	}

	if (!driver.birthDate) {
		errors.birthDate = "Birth date is required";
	} else if (calculateAge(driver.birthDate) < 18) {
		errors.birthDate = "Driver must be at least 18 years old";
	}

	if (!phoneLocalPart) {
		errors.phoneNumber = "Phone number is required";
	} else if (!phoneRegex.test(phoneLocalPart)) {
		errors.phoneNumber = `Phone number must contain exactly ${PHONE_DIGIT_LENGTH} digits after ${PHONE_PREFIX}`;
	}

	const plate = vehicle.plateNumber.trim().toUpperCase();
	if (!plate) {
		errors.plateNumber = "Vehicle plate number is required";
	} else if (!VEHICLE_PLATE_REGEX.test(plate)) {
		errors.plateNumber =
			"Vehicle plate number must be 7 characters: 2 letters, 3 digits, 2 letters (e.g. AA123BB)";
	}

	if (!vehicle.brand.trim()) {
		errors.brand = "Vehicle brand is required";
	}

	if (!vehicle.model.trim()) {
		errors.model = "Vehicle model is required";
	}

	if (vehicle.year === undefined) {
		errors.year = "Vehicle production year is required";
	} else if (Number(vehicle.year) > currentYear) {
		errors.year = "Vehicle production year cannot be in the future";
	}

	if (vehicle.price === undefined) {
		errors.price = "Vehicle price is required";
	} else if (Number(vehicle.price) <= 0) {
		errors.price = "Vehicle price must be a positive number";
	}

	return errors;
};

export const isStepOneValid = (driver: DriverInfo, vehicle: VehicleInfo): boolean => {
	const errors = validateStepOne(driver, vehicle);
	return !Object.values(errors).some((message) => message !== "");
};

export const isStepTwoValid = (policyStartDate: string): boolean =>
	getAnnualPolicyPeriodFromStartInput(policyStartDate) !== null;