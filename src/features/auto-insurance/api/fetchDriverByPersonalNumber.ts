import type { DriverInfo } from "@/features/auto-insurance/types/autoInsurance.types";
import { delay } from "@/shared/utils/delay";

export const fetchDriverByPersonalNumber = async (
	personalNumber: string
): Promise<
	Pick<DriverInfo, "firstName" | "lastName" | "birthDate" | "phoneNumber">
> => {
	await delay(1000);

	switch (personalNumber) {
		case "12345678901":
			return {
				firstName: "Ruso",
				lastName: "Chlaidze",
				birthDate: "1995-04-12",
				phoneNumber: "599123456",
			};

		case "10987654321":
			return {
				firstName: "Nino",
				lastName: "Beridze",
				birthDate: "1998-09-20",
				phoneNumber: "577111222",
			};

		default:
			return {
				firstName: "Ana",
				lastName: "Gelashvili",
				birthDate: "1993-01-15",
				phoneNumber: "555000999",
			};
	}
};
