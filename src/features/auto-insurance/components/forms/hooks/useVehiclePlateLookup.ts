import { fetchVehicleByPlate } from "@/features/auto-insurance/api/fetchVehicleByPlate.api";
import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import { useDebouncedRegistryLookup } from "@/features/auto-insurance/hooks/useDebouncedRegistryLookup";
import { VEHICLE_PLATE_REGEX } from "@/features/auto-insurance/utils/validation";

export function useVehiclePlateLookup() {
	const { state, updateVehicle } = useAutoInsuranceContext();
	const plate = state.vehicle.plateNumber;

	const isCheckingPlate = useDebouncedRegistryLookup({
		watch: plate,
		readyToFetch: plate.length > 0 && VEHICLE_PLATE_REGEX.test(plate),
		onBlocked: () => {
			if (!plate || !VEHICLE_PLATE_REGEX.test(plate)) {
				updateVehicle({
					brand: "",
					model: "",
					year: undefined,
					price: undefined,
				});
			}
		},
		fetch: async () => {
			const data = await fetchVehicleByPlate(plate);
			updateVehicle({
				brand: data.brand,
				model: data.model,
				year: data.year,
				price: data.price,
			});
		},
	});

	return { isCheckingPlate };
}
