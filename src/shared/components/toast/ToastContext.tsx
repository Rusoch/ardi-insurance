import {
	createContext,
	useCallback,
	useEffect,
	useRef,
	useState,
	type ReactNode,
} from "react";

export type ToastType = "success" | "error";

type ToastContextType = {
	showToast: (message: string, type?: ToastType) => void;
};

export const ToastContext = createContext<ToastContextType | null>(null);

type Props = {
	children: ReactNode;
};

export function ToastProvider({ children }: Props) {
	const [message, setMessage] = useState("");
	const [toastType, setToastType] = useState<ToastType>("success");
	const [isVisible, setIsVisible] = useState(false);
	const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

	const hideToast = useCallback(() => {
		setIsVisible(false);

		if (timeoutRef.current !== null) {
			clearTimeout(timeoutRef.current);
			timeoutRef.current = null;
		}
	}, []);

	const showToast = useCallback(
		(nextMessage: string, type: ToastType = "success") => {
			setMessage(nextMessage);
			setToastType(type);
			setIsVisible(true);

			if (timeoutRef.current !== null) {
				clearTimeout(timeoutRef.current);
			}

			timeoutRef.current = setTimeout(() => {
				hideToast();
			}, 4000);
		},
		[hideToast],
	);

	useEffect(() => {
		return () => {
			if (timeoutRef.current !== null) {
				clearTimeout(timeoutRef.current);
			}
		};
	}, []);

	return (
		<ToastContext.Provider value={{ showToast }}>
			{children}

			{isVisible ? (
				<div
					className="pointer-events-none fixed right-4 top-16 z-50 w-[min(24rem,calc(100vw-2rem))] sm:right-6 sm:top-20"
					role="status"
					aria-live="polite"
				>
					<div
						className={`pointer-events-auto flex items-start gap-3 rounded-lg border px-4 py-3 shadow-md ${
							toastType === "success"
								? "border-green-600 bg-white text-green-800 dark:border-green-500 dark:bg-stone-600 dark:text-green-300"
								: "border-red-600 bg-white text-red-800 dark:border-red-500 dark:bg-stone-600 dark:text-red-300"
						}`}
					>
						<p className="min-w-0 flex-1 text-sm font-medium">{message}</p>
						<button
							type="button"
							onClick={hideToast}
							className={`shrink-0 rounded-md p-0.5 text-lg leading-none transition hover:bg-black/5 ${
								toastType === "success"
									? "text-green-700 hover:text-green-900"
									: "text-red-700 hover:text-red-900"
							}`}
							aria-label="Dismiss notification"
						>
							<span aria-hidden>X</span>
						</button>
					</div>
				</div>
			) : null}
		</ToastContext.Provider>
	);
}
