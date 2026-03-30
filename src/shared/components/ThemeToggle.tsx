import { useLayoutEffect, useState } from "react";

const KEY = "ardi-theme";

function readIsDark(): boolean {
	try {
		return localStorage.getItem(KEY) === "dark";
	} catch {
		return false;
	}
}

function persist(isDark: boolean) {
	document.documentElement.classList.toggle("dark", isDark);
	try {
		localStorage.setItem(KEY, isDark ? "dark" : "light");
	} catch {
		void 0;
	}
}

function IconSun({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<circle cx="12" cy="12" r="4" />
			<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
		</svg>
	);
}

function IconMoon({ className }: { className?: string }) {
	return (
		<svg
			className={className}
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			aria-hidden
		>
			<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
		</svg>
	);
}

export function ThemeToggle() {
	const [dark, setDark] = useState(readIsDark);

	useLayoutEffect(() => {
		persist(dark);
	}, [dark]);

	return (
		<button
			type="button"
			onClick={() => setDark((d) => !d)}
			className="fixed right-4 top-4 z-40 flex h-10 w-10 items-center justify-center rounded-lg border border-stone-300 bg-stone-100 text-stone-800 shadow-sm hover:bg-stone-200 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:hover:bg-stone-400"
			aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
		>
			{dark ? (
				<IconSun className="h-5 w-5" />
			) : (
				<IconMoon className="h-5 w-5" />
			)}
		</button>
	);
}
