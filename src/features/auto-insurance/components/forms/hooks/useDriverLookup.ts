import { fetchDriverByPersonalNumber } from "@/features/auto-insurance/api/fetchDriverByPersonalNumber.api";
import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import { useDebouncedRegistryLookup } from "@/features/auto-insurance/hooks/useDebouncedRegistryLookup";
import { PHONE_DIGIT_LENGTH } from "@/features/auto-insurance/utils/validation";

function normalizePhoneDigitsFromApi(raw: string, maxLen: number): string {
	let digits = raw.replace(/\D/g, "");
	if (digits.startsWith("995")) {
		digits = digits.slice(3);
	}
	return digits.slice(0, maxLen);
}

export function useDriverLookup() {
	const { state, updateDriver } = useAutoInsuranceContext();
	const personalNumber = state.driver.personalNumber;

	const isCheckingPersonalNumber = useDebouncedRegistryLookup({
		watch: personalNumber,
		readyToFetch: personalNumber.length === 11,
		onBlocked: () => {
			if (personalNumber === "") {
				updateDriver({
					firstName: "",
					lastName: "",
					birthDate: "",
					phoneNumber: "",
				});
			}
		},
		fetch: async () => {
			const data = await fetchDriverByPersonalNumber(personalNumber);
			updateDriver({
				firstName: data.firstName,
				lastName: data.lastName,
				birthDate: data.birthDate,
				phoneNumber: normalizePhoneDigitsFromApi(
					data.phoneNumber,
					PHONE_DIGIT_LENGTH,
				),
			});
		},
	});

	return { isCheckingPersonalNumber };
}
