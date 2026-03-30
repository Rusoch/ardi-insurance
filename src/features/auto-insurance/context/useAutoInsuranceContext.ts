import { createContext, useContext } from "react";
import type { AutoInsuranceContextType } from "../types/autoInsurance.types";

export const AutoInsuranceContext = createContext<AutoInsuranceContextType | null>(null);

export const useAutoInsuranceContext = () => {
	const context = useContext(AutoInsuranceContext);
	if (!context) {
		throw new Error(
			"useAutoInsuranceContext must be used within AutoInsuranceProvider",
		);
	}
	return context;
};