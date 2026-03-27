type SpinnerProps = {
	className?: string;
	"aria-label"?: string;
};

const base =
	"inline-block size-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent";

export function Spinner({
	className,
	"aria-label": ariaLabel = "Loading",
}: SpinnerProps) {
	return (
		<span
			role="status"
			aria-label={ariaLabel}
			className={[base, className].filter(Boolean).join(" ")}
		/>
	);
}
