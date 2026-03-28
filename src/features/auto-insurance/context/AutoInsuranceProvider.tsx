import {
	createContext,
	useState,
	useMemo,
	useCallback,
	type ReactNode,
} from "react";
import { formatDateForLocalInput } from "../utils/policyPeriod";
import type {
	AddonKey,
	AutoInsuranceContextType,
	AutoInsuranceState,
	DriverInfo,
	InsurancePackage,
	PricingInfo,
	PriceDisplayMode,
	PurchaseFlowStep,
	VehicleInfo,
} from "../types/autoInsurance.types";

const PURCHASE_FLOW_STEPS: PurchaseFlowStep[] = [1, 2, 3];

function createInitialState(): AutoInsuranceState {
	return {
		step: 1,
		driver: {
			firstName: "",
			lastName: "",
			personalNumber: "",
			birthDate: "",
			phoneNumber: "",
		},
		vehicle: {
			plateNumber: "",
			brand: "",
			model: "",
		},
		packageType: "basic",
		addons: [],
		policyStartDate: formatDateForLocalInput(new Date()),
		pricing: {
			annualPrice: 0,
			monthlyPrice: 0,
		},
		priceDisplayMode: "annual",
	};
}

export const AutoInsuranceContext =
	createContext<AutoInsuranceContextType | null>(null);

type Props = {
	children: ReactNode;
};

export function AutoInsuranceProvider({ children }: Props) {
	const [state, setState] = useState<AutoInsuranceState>(createInitialState);

	const setStep = useCallback((step: PurchaseFlowStep) => {
		setState((prevState) => ({ ...prevState, step }));
	}, []);

	const nextStep = useCallback(() => {
		setState((prevState) => {
			const currentIndex = PURCHASE_FLOW_STEPS.indexOf(prevState.step);
			const nextIndex = Math.min(
				currentIndex + 1,
				PURCHASE_FLOW_STEPS.length - 1,
			);

			return { ...prevState, step: PURCHASE_FLOW_STEPS[nextIndex] };
		});
	}, []);

	const prevStep = useCallback(() => {
		setState((prevState) => {
			const currentIndex = PURCHASE_FLOW_STEPS.indexOf(prevState.step);
			const prevIndex = Math.max(currentIndex - 1, 0);

			return { ...prevState, step: PURCHASE_FLOW_STEPS[prevIndex] };
		});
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
				? prevState.addons.filter((item) => item !== addon)
				: [...prevState.addons, addon];

			return { ...prevState, addons };
		});
	}, []);

	const setPricing = useCallback((pricing: PricingInfo) => {
		setState((prevState) => ({ ...prevState, pricing }));
	}, []);

	const setPriceDisplayMode = useCallback(
		(priceDisplayMode: PriceDisplayMode) => {
			setState((prevState) => ({ ...prevState, priceDisplayMode }));
		},
		[],
	);

	const setPolicyStartDate = useCallback((policyStartDate: string) => {
		setState((prevState) => ({ ...prevState, policyStartDate }));
	}, []);

	const resetForm = useCallback(() => {
		setState(createInitialState());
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
			setPriceDisplayMode,
			setPolicyStartDate,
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
			setPriceDisplayMode,
			setPolicyStartDate,
			resetForm,
		],
	);

	return (
		<AutoInsuranceContext.Provider value={value}>
			{children}
		</AutoInsuranceContext.Provider>
	);
}
