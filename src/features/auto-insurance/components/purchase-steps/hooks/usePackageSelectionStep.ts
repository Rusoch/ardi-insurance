import { useEffect, useMemo, useState } from "react";
import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import {
	formatDateForLocalInput,
	getAnnualPolicyPeriodFromStartInput,
	formatPolicyDate,
} from "@/features/auto-insurance/utils/policyPeriod";
import {
	isStepOneValid,
	isStepTwoValid,
} from "@/features/auto-insurance/utils/validation";
import { STEP_NEXT_DELAY_MS } from "@/features/auto-insurance/constants/timing";
import { delay } from "@/shared/utils/delay";
import { calculatePrice } from "@/features/auto-insurance/utils/calculatePrice";

export function usePackageSelectionStep() {
	const {
		state,
		setPackageType,
		toggleAddon,
		setPricing,
		setPolicyStartDate,
		prevStep,
		nextStep,
	} = useAutoInsuranceContext();

	const [isAdvancing, setIsAdvancing] = useState(false);
	const minPolicyStart = formatDateForLocalInput(new Date());

	const { stepTwoComplete, policyEndPreview } = useMemo(() => {
		const period = getAnnualPolicyPeriodFromStartInput(state.policyStartDate);
		return {
			stepTwoComplete:
				isStepOneValid(state.driver, state.vehicle) &&
				isStepTwoValid(state.policyStartDate),
			policyEndPreview: period ? formatPolicyDate(period.end) : "—",
		};
	}, [state.driver, state.vehicle, state.policyStartDate]);

	useEffect(() => {
		if (state.policyStartDate < minPolicyStart) {
			setPolicyStartDate(minPolicyStart);
		}
	}, [state.policyStartDate, minPolicyStart, setPolicyStartDate]);

	useEffect(() => {
		setPricing(
			calculatePrice({
				driver: state.driver,
				vehicle: state.vehicle,
				packageType: state.packageType,
				addons: state.addons,
			}),
		);
	}, [
		state.driver,
		state.vehicle,
		state.packageType,
		state.addons,
		setPricing,
	]);

	const handleNext = async () => {
		if (!stepTwoComplete || isAdvancing) return;
		setIsAdvancing(true);
		try {
			await delay(STEP_NEXT_DELAY_MS);
			nextStep();
		} finally {
			setIsAdvancing(false);
		}
	};

	return {
		state,
		setPackageType,
		toggleAddon,
		setPolicyStartDate,
		prevStep,
		minPolicyStart,
		policyEndPreview,
		stepTwoComplete,
		isAdvancing,
		handleNext,
	};
}
