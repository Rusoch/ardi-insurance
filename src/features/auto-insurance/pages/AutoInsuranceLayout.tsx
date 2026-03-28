import { Outlet } from "react-router-dom";
import { AutoInsuranceProvider } from "../context/AutoInsuranceProvider";

export function AutoInsuranceLayout() {
	return (
		<AutoInsuranceProvider>
			<Outlet />
		</AutoInsuranceProvider>
	);
}
