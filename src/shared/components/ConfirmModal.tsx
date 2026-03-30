import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";

export type ConfirmModalProps = {
	isOpen: boolean;
	title: string;
	description?: ReactNode;
	confirmLabel?: string;
	cancelLabel?: string;
	onConfirm: () => void;
	onClose: () => void;
	variant?: "danger" | "neutral";
};

export function ConfirmModal({
	isOpen,
	title,
	description,
	confirmLabel = "Confirm",
	cancelLabel = "Cancel",
	onConfirm,
	onClose,
	variant = "neutral",
}: ConfirmModalProps) {
	useEffect(() => {
		if (!isOpen) return;
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [isOpen, onClose]);

	useEffect(() => {
		if (!isOpen) return;
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.body.style.overflow = previousOverflow;
		};
	}, [isOpen]);

	if (!isOpen) return null;

	const confirmClassName =
		variant === "danger"
			? "bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-500"
			: "bg-gray-900 text-white hover:bg-gray-800 focus-visible:ring-gray-500";

	const modal = (
		<div
			className="fixed inset-0 z-50 flex items-center justify-center p-4"
			role="presentation"
		>
			<button
				type="button"
				className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
				aria-label="Close dialog"
				onClick={onClose}
			/>
			<div
				className="relative z-10 w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-xl dark:border-stone-500 dark:bg-stone-600"
				role="dialog"
				aria-modal="true"
				aria-labelledby="confirm-modal-title"
				aria-describedby={description ? "confirm-modal-desc" : undefined}
			>
				<h2
					id="confirm-modal-title"
					className="text-lg font-semibold text-gray-900 dark:text-gray-100"
				>
					{title}
				</h2>
				{description != null && description !== "" && (
					<div
						id="confirm-modal-desc"
						className="mt-2 text-sm text-gray-600 dark:text-gray-400"
					>
						{description}
					</div>
				)}
				<div className="mt-6 flex flex-wrap justify-end gap-3">
					<button
						type="button"
						onClick={onClose}
						className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 focus-visible:ring-offset-2 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:hover:bg-stone-400"
					>
						{cancelLabel}
					</button>
					<button
						type="button"
						onClick={() => {
							onConfirm();
							onClose();
						}}
						className={`rounded-lg px-4 py-2 text-sm font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${confirmClassName}`}
					>
						{confirmLabel}
					</button>
				</div>
			</div>
		</div>
	);

	return createPortal(modal, document.body);
}
