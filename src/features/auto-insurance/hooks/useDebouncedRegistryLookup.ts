import { useEffect, useRef, useState } from "react";

export const REGISTRY_LOOKUP_DEBOUNCE_MS = 500;

type UseDebouncedRegistryLookupOptions = {
	watch: string;
	readyToFetch: boolean;
	debounceMs?: number;
	onBlocked: () => void;
	fetch: () => Promise<void>;
};

export function useDebouncedRegistryLookup({
	watch,
	readyToFetch,
	debounceMs = REGISTRY_LOOKUP_DEBOUNCE_MS,
	onBlocked,
	fetch,
}: UseDebouncedRegistryLookupOptions): boolean {
	const [isLoading, setIsLoading] = useState(false);
	const onBlockedRef = useRef(onBlocked);
	const fetchRef = useRef(fetch);
	onBlockedRef.current = onBlocked;
	fetchRef.current = fetch;

	useEffect(() => {
		if (!readyToFetch) {
			onBlockedRef.current();
			return;
		}

		let isActive = true;
		const timerId = window.setTimeout(() => {
			void (async () => {
				try {
					if (isActive) setIsLoading(true);
					await fetchRef.current();
				} finally {
					if (isActive) setIsLoading(false);
				}
			})();
		}, debounceMs);

		return () => {
			isActive = false;
			window.clearTimeout(timerId);
		};
	}, [watch, readyToFetch, debounceMs]);

	return isLoading;
}
