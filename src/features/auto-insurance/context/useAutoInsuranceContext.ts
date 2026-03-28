import { useContext } from "react";
import { AutoInsuranceContext } from "./AutoInsuranceProvider";

export const useAutoInsuranceContext = () => {
	const context = useContext(AutoInsuranceContext);

	if (!context) {
		throw new Error(
			"useAutoInsuranceContext must be used within AutoInsuranceProvider",
		);
	}

	return context;
};
