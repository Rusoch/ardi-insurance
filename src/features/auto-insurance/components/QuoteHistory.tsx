import { useCallback, useEffect, useState } from "react";
import type { SavedQuote } from "@/features/auto-insurance/types/autoInsurance.types";
import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import { packageLabels } from "@/features/auto-insurance/constants/packageSelectionOptions";
import { ConfirmModal } from "@/shared/components/ConfirmModal";
import { useToast } from "@/shared/components/toast/useToast";
import {
	clearQuoteHistory,
	deleteQuoteFromHistory,
	loadQuoteHistory,
	QUOTE_HISTORY_UPDATED_EVENT,
} from "../utils/storage";

type PendingConfirm =
	| { kind: "clear" }
	| { kind: "delete"; id: string; label: string };

export const QuoteHistory = () => {
	const { restoreFromSavedQuote } = useAutoInsuranceContext();
	const { showToast } = useToast();
	const [items, setItems] = useState<SavedQuote[]>([]);
	const [isOpen, setIsOpen] = useState(false);
	const [pendingConfirm, setPendingConfirm] = useState<PendingConfirm | null>(
		null,
	);

	const refresh = useCallback(() => {
		setItems(loadQuoteHistory());
	}, []);

	useEffect(() => {
		refresh();
		window.addEventListener(QUOTE_HISTORY_UPDATED_EVENT, refresh);
		return () => window.removeEventListener(QUOTE_HISTORY_UPDATED_EVENT, refresh);
	}, [refresh]);

	const handleConfirmDestructive = () => {
		if (!pendingConfirm) return;
		if (pendingConfirm.kind === "clear") {
			clearQuoteHistory();
			showToast("All quotes have been removed from your history.");
		} else {
			deleteQuoteFromHistory(pendingConfirm.id);
			showToast(
				`Quote for ${pendingConfirm.label} was removed from your history.`,
			);
		}
	};

	const handleEdit = (quote: SavedQuote) => {
		restoreFromSavedQuote(quote);
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const countLabel =
		items.length === 0
			? "No quotes"
			: items.length === 1
				? "1 quote"
				: `${items.length} quotes`;

	return (
		<section className="rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-stone-500 dark:bg-stone-600">
			<ConfirmModal
				isOpen={pendingConfirm !== null}
				title={
					pendingConfirm?.kind === "clear"
						? "Clear all quotes?"
						: "Delete this quote?"
				}
				description={
					pendingConfirm?.kind === "clear"
						? "This removes every saved quote from this browser. You cannot undo this action."
						: pendingConfirm?.kind === "delete"
							? `Remove the quote for ${pendingConfirm.label} from your history?`
							: undefined
				}
				confirmLabel={
					pendingConfirm?.kind === "clear" ? "Clear all" : "Delete"
				}
				cancelLabel="Cancel"
				variant="danger"
				onClose={() => setPendingConfirm(null)}
				onConfirm={handleConfirmDestructive}
			/>

			<button
				type="button"
				onClick={() => setIsOpen((o) => !o)}
				className="flex w-full items-center justify-between gap-3 rounded-2xl px-6 py-4 text-left transition hover:bg-gray-50 dark:hover:bg-stone-500/50"
				aria-expanded={isOpen}
				aria-controls="quote-history-panel"
				id="quote-history-toggle"
			>
				<div>
					<h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
						Quote history
					</h2>
					<p className="mt-0.5 text-sm text-gray-600 dark:text-gray-400">
						{countLabel}
						{!isOpen ? " · Click to expand" : ""}
					</p>
				</div>
				<span
					className="shrink-0 text-gray-500 dark:text-gray-400"
					aria-hidden
				>
					{isOpen ? "▲" : "▼"}
				</span>
			</button>

			{isOpen ? (
				<div
					id="quote-history-panel"
					className="border-t border-gray-200 px-6 pb-6 pt-4 dark:border-stone-500"
					role="region"
					aria-labelledby="quote-history-toggle"
				>
					{items.length === 0 ? (
						<p className="text-sm text-gray-600 dark:text-gray-400">
							No saved quotes yet. Complete the summary step to save a quote here.
						</p>
					) : (
						<>
							<div className="mb-4 flex justify-end">
								<button
									type="button"
									onClick={() => setPendingConfirm({ kind: "clear" })}
									className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-stone-400 dark:text-stone-200 dark:hover:bg-stone-500"
								>
									Clear all
								</button>
							</div>

							<div className="-mx-6 max-w-full overflow-x-auto px-6 sm:mx-0 sm:px-0">
								<table className="w-full min-w-[640px] border-collapse text-left text-sm text-gray-800 dark:text-gray-200">
									<thead>
										<tr className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-600 dark:border-stone-500 dark:bg-stone-500/80 dark:text-stone-300">
											<th className="px-3 py-3">Saved</th>
											<th className="px-3 py-3">Driver</th>
											<th className="px-3 py-3">Vehicle</th>
											<th className="px-3 py-3">Plate</th>
											<th className="px-3 py-3">Package</th>
											<th className="px-3 py-3 text-right">Annual (₾)</th>
											<th className="px-3 py-3 text-right">Actions</th>
										</tr>
									</thead>
									<tbody>
										{items.map((item) => (
											<tr
												key={item.id}
												className="border-b border-gray-100 last:border-0 hover:bg-gray-50/80 dark:border-stone-500 dark:hover:bg-stone-500/50"
											>
												<td className="whitespace-nowrap px-3 py-3 text-gray-600 dark:text-gray-400">
													{new Date(item.createdAt).toLocaleString()}
												</td>
												<td className="px-3 py-3 font-medium text-gray-900 dark:text-gray-100">
													{item.driver.firstName} {item.driver.lastName}
												</td>
												<td className="max-w-[200px] truncate px-3 py-3 text-gray-700 dark:text-gray-300">
													{item.vehicle.brand} {item.vehicle.model}
													{item.vehicle.year != null
														? ` (${item.vehicle.year})`
														: ""}
												</td>
												<td className="whitespace-nowrap px-3 py-3 text-gray-700 dark:text-gray-300">
													{item.vehicle.plateNumber}
												</td>
												<td className="whitespace-nowrap px-3 py-3 text-gray-700 dark:text-gray-300">
													{packageLabels[item.packageType]}
												</td>
												<td className="whitespace-nowrap px-3 py-3 text-right tabular-nums text-gray-900 dark:text-gray-100">
													{item.pricing.annualPrice.toFixed(2)}
												</td>
												<td className="whitespace-nowrap px-3 py-3 text-right">
													<div className="flex flex-wrap justify-end gap-2">
														<button
															type="button"
															onClick={() => handleEdit(item)}
															className="rounded-lg bg-green-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-800"
														>
															Edit
														</button>
														<button
															type="button"
															onClick={() =>
																setPendingConfirm({
																	kind: "delete",
																	id: item.id,
																	label: `${item.driver.firstName} ${item.driver.lastName}`,
																})
															}
															className="rounded-lg border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-700 dark:bg-stone-600 dark:text-red-300 dark:hover:bg-red-900/25"
														>
															Delete
														</button>
													</div>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</>
					)}
				</div>
			) : null}
		</section>
	);
};
