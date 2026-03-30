import { DriverForm } from "../forms/DriverForm";
import { VehicleForm } from "../forms/VehicleForm";
import { PurchaseStepActions } from "./PurchaseStepActions";
import { useDriverVehicleStep } from "./hooks/useDriverVehicleStep";

export const DriverAndVehicleInfoStep = () => {
	const {
		driverErrors,
		vehicleErrors,
		stepValid,
		isSubmitting,
		markFieldTouched,
		handleSubmit,
	} = useDriverVehicleStep();

	return (
		<form
			onSubmit={handleSubmit}
			className="mx-auto max-w-4xl space-y-8 rounded-2xl border border-transparent bg-white p-6 shadow-md md:p-8 dark:border-stone-500 dark:bg-stone-600"
		>
			<div>
				<h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
					Driver & Vehicle Information
				</h1>
				<p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
					Enter the required details to continue.
				</p>
			</div>

			<DriverForm onFieldBlur={markFieldTouched} errors={driverErrors} />

			<VehicleForm onFieldBlur={markFieldTouched} errors={vehicleErrors} />

			<PurchaseStepActions
				primary={{
					label: "Next",
					type: "submit",
					disabled: !stepValid || isSubmitting,
					loading: isSubmitting,
				}}
			/>
		</form>
	);
};
