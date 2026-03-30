import type {
	PurchaseStepBackAction,
	PurchaseStepPrimaryAction,
} from "@/features/auto-insurance/types/autoInsurance.types";
import { Spinner } from "@/shared/components/Spinner";

const backClass =
	"rounded-lg border border-green-600 px-6 py-3 text-sm font-semibold text-green-800 transition hover:bg-green-50 disabled:opacity-50 dark:border-green-500 dark:text-green-200 dark:hover:bg-stone-500/50";

const primaryClass =
	"inline-flex items-center justify-center gap-2 rounded-lg bg-green-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-800 disabled:opacity-50";

type Props = {
	back?: PurchaseStepBackAction;
	primary: PurchaseStepPrimaryAction;
};

export const PurchaseStepActions = ({ back, primary }: Props) => {
	const {
		label,
		type = "button",
		onClick,
		disabled = false,
		loading = false,
		spinnerLabel = "Loading",
	} = primary;

	const isPrimaryDisabled = disabled || loading;
	const primaryButtonOnClick = type === "submit" ? undefined : onClick;

	return (
		<div
			className={`flex items-center ${back ? "justify-between" : "justify-end"}`}
		>
			{back && (
				<button
					type="button"
					onClick={back.onClick}
					disabled={back.disabled}
					className={backClass}
				>
					{back.label ?? "Back"}
				</button>
			)}

			<button
				type={type}
				onClick={primaryButtonOnClick}
				disabled={isPrimaryDisabled}
				aria-busy={loading}
				className={primaryClass}
			>
				{label}
				{loading && (
					<Spinner className="text-white" aria-label={spinnerLabel} />
				)}
			</button>
		</div>
	);
};
