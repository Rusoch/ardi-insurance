import { useMemo, useState, type FormEvent } from "react";
import type { DriverFormErrors } from "@/features/auto-insurance/components/forms/DriverForm";
import type { VehicleFormErrors } from "@/features/auto-insurance/components/forms/VehicleForm";
import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import { STEP_NEXT_DELAY_MS } from "@/features/auto-insurance/constants/timing";
import { delay } from "@/shared/utils/delay";
import {
	initialStepOneErrors,
	isStepOneValid,
	validateStepOne,
	type StepOneErrors,
} from "@/features/auto-insurance/utils/validation";

export const useDriverVehicleStep = () => {
	const { state, nextStep } = useAutoInsuranceContext();
	const [submitAttempted, setSubmitAttempted] = useState(false);
	const [touched, setTouched] = useState<
		Partial<Record<keyof StepOneErrors, true>>
	>({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const { driverErrors, vehicleErrors, stepValid } = useMemo(() => {
		const raw = validateStepOne(state.driver, state.vehicle);
		const stepValid = Object.values(raw).every((msg) => msg === "");
		const next = { ...initialStepOneErrors };
		for (const key of Object.keys(next) as (keyof StepOneErrors)[]) {
			next[key] = touched[key] || submitAttempted ? raw[key] : "";
		}
		const driverErrors: DriverFormErrors = {
			firstName: next.firstName,
			lastName: next.lastName,
			personalNumber: next.personalNumber,
			birthDate: next.birthDate,
			phoneNumber: next.phoneNumber,
		};
		const vehicleErrors: VehicleFormErrors = {
			plateNumber: next.plateNumber,
			brand: next.brand,
			model: next.model,
			year: next.year,
			price: next.price,
		};
		return { driverErrors, vehicleErrors, stepValid };
	}, [state.driver, state.vehicle, touched, submitAttempted]);

	const markFieldTouched = (field: keyof StepOneErrors) => {
		setTouched((prev) => (prev[field] ? prev : { ...prev, [field]: true }));
	};

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setSubmitAttempted(true);
		if (!isStepOneValid(state.driver, state.vehicle) || isSubmitting) return;

		setIsSubmitting(true);
		try {
			await delay(STEP_NEXT_DELAY_MS);
			nextStep();
		} finally {
			setIsSubmitting(false);
		}
	};

	return {
		driverErrors,
		vehicleErrors,
		stepValid,
		isSubmitting,
		markFieldTouched,
		handleSubmit,
	};
};
