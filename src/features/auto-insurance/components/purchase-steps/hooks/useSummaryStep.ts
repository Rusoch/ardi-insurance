import { useMemo, useState } from "react";
import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import {
	formatPolicyDate,
	getAnnualPolicyPeriodFromStartInput,
	getDefaultAnnualPolicyPeriod,
} from "@/features/auto-insurance/utils/policyPeriod";
import {
	isStepOneValid,
	isStepTwoValid,
} from "@/features/auto-insurance/utils/validation";
import { useToast } from "@/shared/components/toast/useToast";
import { PURCHASE_CONFIRM_DELAY_MS } from "@/features/auto-insurance/constants/timing";
import { delay } from "@/shared/utils/delay";

export const useSummaryStep = () => {
	const { state, prevStep, resetForm } = useAutoInsuranceContext();
	const { showToast } = useToast();
	const [isPurchasing, setIsPurchasing] = useState(false);

	const canConfirm = useMemo(
		() =>
			isStepOneValid(state.driver, state.vehicle) &&
			isStepTwoValid(state.policyStartDate) &&
			state.pricing.annualPrice > 0,
		[
			state.driver,
			state.vehicle,
			state.policyStartDate,
			state.pricing.annualPrice,
		],
	);

	const { policyStart, policyEnd } = useMemo(() => {
		const period =
			getAnnualPolicyPeriodFromStartInput(state.policyStartDate) ??
			getDefaultAnnualPolicyPeriod();
		return {
			policyStart: formatPolicyDate(period.start),
			policyEnd: formatPolicyDate(period.end),
		};
	}, [state.policyStartDate]);

	const { annualPrice, monthlyPrice } = state.pricing;
	const mode = state.priceDisplayMode;
	const primaryPremiumLabel =
		mode === "annual" ? "Annual premium" : "Monthly premium";
	const primaryPremiumAmount = mode === "annual" ? annualPrice : monthlyPrice;
	const primaryPremiumSuffix = mode === "annual" ? "per year" : "per month";
	const secondaryPremiumLine =
		mode === "annual"
			? `Monthly equivalent: ${monthlyPrice.toFixed(2)} GEL per month`
			: `Annual total: ${annualPrice.toFixed(2)} GEL per year`;

	const handleConfirm = async () => {
		if (!canConfirm || isPurchasing) return;
		setIsPurchasing(true);
		try {
			await delay(PURCHASE_CONFIRM_DELAY_MS);
			showToast("Safe journey! You successfully purchased auto insurance.");
			resetForm();
		} finally {
			setIsPurchasing(false);
		}
	};

	return {
		state,
		prevStep,
		canConfirm,
		isPurchasing,
		handleConfirm,
		policyStart,
		policyEnd,
		primaryPremiumLabel,
		primaryPremiumAmount,
		primaryPremiumSuffix,
		secondaryPremiumLine,
	};
};
