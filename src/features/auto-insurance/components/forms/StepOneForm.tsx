import { useCallback, useMemo, useState } from "react";
import { DriverForm } from "./DriverForm";
import { VehicleForm } from "./VehicleForm";
import { useAutoInsuranceContext } from "@/context/useAutoInsuranceContext";
import {
	initialStepOneErrors,
	validateStepOne,
	type StepOneErrors,
} from "@/features/auto-insurance/utils/validation";

type TouchedFields = Partial<Record<keyof StepOneErrors, true>>;

export const StepOneForm = () => {
	const { state, nextStep } = useAutoInsuranceContext();
	const [submitAttempted, setSubmitAttempted] = useState(false);
	const [touched, setTouched] = useState<TouchedFields>({});

	const markFieldTouched = useCallback((field: keyof StepOneErrors) => {
		setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
	}, []);

	const rawErrors = useMemo(
		() => validateStepOne(state.driver, state.vehicle),
		[state.driver, state.vehicle],
	);

	const errors = useMemo<StepOneErrors>(() => {
		const next = { ...initialStepOneErrors };
		(Object.keys(next) as (keyof StepOneErrors)[]).forEach((key) => {
			next[key] =
				touched[key] || submitAttempted ? rawErrors[key] : "";
		});
		return next;
	}, [rawErrors, touched, submitAttempted]);

	const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSubmitAttempted(true);

		const validationErrors = validateStepOne(state.driver, state.vehicle);
		const hasErrors = Object.values(validationErrors).some(
			(errorMessage) => errorMessage !== "",
		);

		if (!hasErrors) {
			nextStep();
		}
	};

	return (
		<form
			onSubmit={handleSubmit}
			className="mx-auto max-w-4xl space-y-8 rounded-2xl bg-white p-6 shadow-md md:p-8"
		>
			<div>
				<h1 className="text-2xl font-bold text-gray-900">
					Driver & Vehicle Information
				</h1>
				<p className="mt-2 text-sm text-gray-600">
					Enter the required details to continue.
				</p>
			</div>

			<DriverForm
				onFieldBlur={markFieldTouched}
				errors={{
					firstName: errors.firstName,
					lastName: errors.lastName,
					personalNumber: errors.personalNumber,
					birthDate: errors.birthDate,
					phoneNumber: errors.phoneNumber,
				}}
			/>

			<VehicleForm
				onFieldBlur={markFieldTouched}
				errors={{
					plateNumber: errors.plateNumber,
					brand: errors.brand,
					model: errors.model,
					year: errors.year,
					price: errors.price,
				}}
			/>

			<div className="flex justify-end">
				<button
					type="submit"
					className="cursor-pointer rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
				>
					Next
				</button>
			</div>
		</form>
	);
};
