import {
	createContext,
	useState,
	useMemo,
	useCallback,
	type ReactNode,
} from "react";
import type {
	AddonKey,
	AutoInsuranceContextType,
	AutoInsuranceState,
	DriverInfo,
	PricingInfo,
	VehicleInfo,
	InsurancePackage,
} from "../features/auto-insurance/types/autoInsurance.types";

const initialDriver: DriverInfo = {
	firstName: "",
	lastName: "",
	personalNumber: "",
	birthDate: "",
	phoneNumber: "",
};

const initialVehicle: VehicleInfo = {
	plateNumber: "",
	brand: "",
	model: "",
};

const initialPricing: PricingInfo = {
	annualPrice: 0,
	monthlyPrice: 0,
};

const initialState: AutoInsuranceState = {
	step: 1,
	driver: initialDriver,
	vehicle: initialVehicle,
	packageType: "basic",
	addons: [],
	pricing: initialPricing,
};

const AutoInsuranceContext = createContext<AutoInsuranceContextType | null>(
	null,
);

function AutoInsuranceProvider({ children }: { children: ReactNode }) {
	const [state, setState] = useState<AutoInsuranceState>(initialState);
	const setStep = useCallback((step: number) => {
		setState((prevState) => ({ ...prevState, step }));
	}, []);
	const nextStep = useCallback(() => {
		setState((prevState) => ({
			...prevState,
			step: Math.min(3, prevState.step + 1),
		}));
	}, []);

	const prevStep = useCallback(() => {
		setState((prevState) => ({
			...prevState,
			step: Math.max(1, prevState.step - 1),
		}));
	}, []);
	const updateDriver = useCallback((data: Partial<DriverInfo>) => {
		setState((prevState) => ({
			...prevState,
			driver: { ...prevState.driver, ...data },
		}));
	}, []);

	const updateVehicle = useCallback((data: Partial<VehicleInfo>) => {
		setState((prevState) => ({
			...prevState,
			vehicle: { ...prevState.vehicle, ...data },
		}));
	}, []);
	const setPackageType = useCallback((packageType: InsurancePackage) => {
		setState((prevState) => ({ ...prevState, packageType }));
	}, []);
	const toggleAddon = useCallback((addon: AddonKey) => {
		setState((prevState) => {
			const addons = prevState.addons.includes(addon)
				? prevState.addons.filter((a) => a !== addon)
				: [...prevState.addons, addon];
			return { ...prevState, addons };
		});
	}, []);
	const setPricing = useCallback((pricing: PricingInfo) => {
		setState((prevState) => ({ ...prevState, pricing }));
	}, []);
	const resetForm = useCallback(() => {
		setState(initialState);
	}, []);

	const value = useMemo(
		() => ({
			state,
			setStep,
			nextStep,
			prevStep,
			updateDriver,
			updateVehicle,
			setPackageType,
			toggleAddon,
			setPricing,
			resetForm,
		}),
		[
			state,
			setStep,
			nextStep,
			prevStep,
			updateDriver,
			updateVehicle,
			setPackageType,
			toggleAddon,
			setPricing,
			resetForm,
		],
	);
	return (
		<AutoInsuranceContext.Provider value={value}>
			{children}
		</AutoInsuranceContext.Provider>
	);
}

export { AutoInsuranceProvider, AutoInsuranceContext };
