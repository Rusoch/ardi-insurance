import type { VehicleInfo } from "@/features/auto-insurance/types/autoInsurance.types";
import { delay } from "@/shared/utils/delay";

export const fetchVehicleByPlate = async (
	plateNumber: string,
): Promise<Pick<VehicleInfo, "brand" | "model" | "year">> => {
	await delay(1000);

	switch (plateNumber) {
		case "AA123BB":
			return {
				brand: "Toyota",
				model: "Camry",
				year: 2020,
			};

		case "BB456CC":
			return {
				brand: "BMW",
				model: "X5",
				year: 2019,
			};

		default:
			return {
				brand: "Mercedes",
				model: "C300",
				year: 2021,
			};
	}
};
