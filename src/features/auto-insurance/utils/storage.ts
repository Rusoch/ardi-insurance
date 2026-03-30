import type { SavedQuote } from "../types/autoInsurance.types";

export const QUOTE_HISTORY_UPDATED_EVENT = "autoInsuranceQuoteHistoryUpdated";

function notifyQuoteHistoryUpdated(): void {
	window.dispatchEvent(new CustomEvent(QUOTE_HISTORY_UPDATED_EVENT));
}

const DRAFT_KEY = "autoInsuranceDraft";
const QUOTE_HISTORY_KEY = "autoInsuranceQuote";
const DEDUP_WINDOW_MS = 120_000;

function readFromStorage<T>(key: string): T | null {
	try {
		const raw = localStorage.getItem(key);
		if (!raw) return null;

		return JSON.parse(raw) as T;
	} catch (error) {
		console.error(`Failed to read "${key}" from localStorage:`, error);
		localStorage.removeItem(key);
		return null;
	}
}

function writeToStorage<T>(key: string, value: T): void {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch (error) {
		console.error(`Failed to write "${key}" to localStorage:`, error);
	}
}

function removeFromStorage(key: string): void {
	try {
		localStorage.removeItem(key);
	} catch (error) {
		console.error(`Failed to remove "${key}" from localStorage:`, error);
	}
}

function createQuoteFingerprint(item: SavedQuote): string {
	const sortedAddons = [...item.addons].sort().join(",");

	return [
		item.driver.personalNumber,
		item.vehicle.plateNumber,
		item.packageType,
		sortedAddons,
		item.policyStartDate,
		item.pricing.annualPrice.toFixed(2),
		item.pricing.monthlyPrice.toFixed(2),
	].join("|");
}

export const saveDraft = <T>(data: T): void => {
	writeToStorage(DRAFT_KEY, data);
};

export const loadDraft = <T>(): T | null => {
	return readFromStorage<T>(DRAFT_KEY);
};

export const clearDraft = (): void => {
	removeFromStorage(DRAFT_KEY);
};

export const loadQuoteHistory = (): SavedQuote[] => {
	const parsed = readFromStorage<unknown>(QUOTE_HISTORY_KEY);

	if (!Array.isArray(parsed)) {
		return [];
	}

	return parsed as SavedQuote[];
};

export const saveQuoteHistory = (items: SavedQuote[]): void => {
	writeToStorage(QUOTE_HISTORY_KEY, items);
	notifyQuoteHistoryUpdated();
};

export const addQuoteToHistory = (item: SavedQuote): void => {
	const currentItems = loadQuoteHistory();
	const latestItem = currentItems[0];

	if (latestItem) {
		const latestItemAgeMs = Date.now() - new Date(latestItem.createdAt).getTime();
		const isWithinDedupWindow =
			latestItemAgeMs >= 0 && latestItemAgeMs < DEDUP_WINDOW_MS;

		const isSameQuote =
			createQuoteFingerprint(latestItem) === createQuoteFingerprint(item);

		if (isWithinDedupWindow && isSameQuote) {
			return;
		}
	}

	saveQuoteHistory([item, ...currentItems]);
};

export const deleteQuoteFromHistory = (id: string): void => {
	const currentItems = loadQuoteHistory();
	const updatedItems = currentItems.filter((item) => item.id !== id);
	saveQuoteHistory(updatedItems);
};

export const getQuoteById = (id: string): SavedQuote | null => {
	const currentItems = loadQuoteHistory();
	return currentItems.find((item) => item.id === id) ?? null;
};

export const clearQuoteHistory = (): void => {
	removeFromStorage(QUOTE_HISTORY_KEY);
	notifyQuoteHistoryUpdated();
};