import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import { Spinner } from "@/shared/components/Spinner";
import {
	PHONE_DIGIT_LENGTH,
	PHONE_PREFIX,
	type StepOneErrors,
} from "@/features/auto-insurance/utils/validation";
import { useDriverLookup } from "./hooks/useDriverLookup";

function maxBirthDateForMinimumAge(
	minYears: number,
	ref: Date = new Date(),
): string {
	const cap = new Date(
		ref.getFullYear() - minYears,
		ref.getMonth(),
		ref.getDate(),
	);
	const yyyy = cap.getFullYear();
	const mm = String(cap.getMonth() + 1).padStart(2, "0");
	const dd = String(cap.getDate()).padStart(2, "0");
	return `${yyyy}-${mm}-${dd}`;
}

export type DriverFormErrors = Pick<
	StepOneErrors,
	"firstName" | "lastName" | "personalNumber" | "birthDate" | "phoneNumber"
>;

type Props = {
	errors: DriverFormErrors;
	onFieldBlur?: (field: keyof DriverFormErrors) => void;
};

export const DriverForm = ({ errors, onFieldBlur }: Props) => {
	const { state, updateDriver } = useAutoInsuranceContext();
	const { isCheckingPersonalNumber } = useDriverLookup();

	return (
		<section className="space-y-4">
			<div>
				<h2 className="text-lg font-semibold text-gray-900 dark:text-stone-100">
					Driver Information
				</h2>
				<p className="text-sm text-gray-600 dark:text-gray-400">
					Enter your{" "}
					<span className="font-medium text-gray-800 dark:text-gray-200">personal number</span> (11
					digits). Your name, birth date, and phone may load automatically from
					the state registration system. Confirm or adjust if needed.
				</p>
			</div>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				<div>
					<label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
						First Name
					</label>
					<input
						id="driver-first-name"
						type="text"
						placeholder="e.g. Nino"
						value={state.driver.firstName}
						onChange={(e) => updateDriver({ firstName: e.target.value })}
						onBlur={() => onFieldBlur?.("firstName")}
						aria-invalid={errors.firstName !== ""}
						aria-describedby={
							errors.firstName ? "driver-first-name-error" : undefined
						}
						className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400"
					/>
					{errors.firstName && (
						<p
							id="driver-first-name-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.firstName}
						</p>
					)}
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
						Last Name
					</label>
					<input
						id="driver-last-name"
						type="text"
						placeholder="e.g. Beridze"
						value={state.driver.lastName}
						onChange={(e) => updateDriver({ lastName: e.target.value })}
						onBlur={() => onFieldBlur?.("lastName")}
						aria-invalid={errors.lastName !== ""}
						aria-describedby={
							errors.lastName ? "driver-last-name-error" : undefined
						}
						className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400"
					/>
					{errors.lastName && (
						<p
							id="driver-last-name-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.lastName}
						</p>
					)}
				</div>

				<div>
					<label
						className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
						htmlFor="driver-personal-number"
					>
						Personal Number
					</label>
					<div className="relative">
						<input
							id="driver-personal-number"
							type="text"
							inputMode="numeric"
							autoComplete="off"
							maxLength={11}
							placeholder="11 digits, e.g. 12345678901"
							value={state.driver.personalNumber}
							onChange={(e) => {
								const personalNumber = e.target.value
									.replace(/\D/g, "")
									.slice(0, 11);
								updateDriver({ personalNumber });
							}}
							onBlur={() => onFieldBlur?.("personalNumber")}
							aria-invalid={errors.personalNumber !== ""}
							aria-describedby={
								errors.personalNumber
									? "driver-personal-number-error"
									: undefined
							}
							className={`w-full rounded-lg border border-gray-300 bg-white py-2 pl-3 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400 ${
								isCheckingPersonalNumber ? "pr-10" : "pr-3"
							}`}
						/>
						{isCheckingPersonalNumber && (
							<span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
								<Spinner
									className="text-gray-500 dark:text-gray-400"
									aria-label="Checking personal number"
								/>
							</span>
						)}
					</div>

					{errors.personalNumber && (
						<p
							id="driver-personal-number-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.personalNumber}
						</p>
					)}
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
						Birth Date
					</label>
					<input
						id="driver-birth-date"
						type="date"
						value={state.driver.birthDate}
						max={maxBirthDateForMinimumAge(18)}
						onChange={(e) => updateDriver({ birthDate: e.target.value })}
						onBlur={() => onFieldBlur?.("birthDate")}
						aria-invalid={errors.birthDate !== ""}
						aria-describedby={
							errors.birthDate ? "driver-birth-date-error" : undefined
						}
						className="w-full cursor-pointer rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400 [&::-webkit-calendar-picker-indicator]:cursor-pointer"
					/>
					{errors.birthDate && (
						<p
							id="driver-birth-date-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.birthDate}
						</p>
					)}
				</div>

				<div>
					<label
						className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
						htmlFor="driver-phone-local"
					>
						Phone Number
					</label>
					<div className="flex w-full rounded-lg border border-gray-300 bg-white focus-within:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:focus-within:border-blue-400">
						<span
							className="flex shrink-0 items-center border-r border-gray-300 bg-gray-50 px-3 py-2 text-sm text-gray-700 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100"
							aria-hidden
						>
							{PHONE_PREFIX}
						</span>
						<input
							id="driver-phone-local"
							type="text"
							inputMode="numeric"
							autoComplete="tel-national"
							maxLength={PHONE_DIGIT_LENGTH}
							placeholder="e.g. 599123456"
							value={state.driver.phoneNumber}
							onChange={(e) => {
								const phoneNumber = e.target.value
									.replace(/\D/g, "")
									.slice(0, PHONE_DIGIT_LENGTH);
								updateDriver({ phoneNumber });
							}}
							onBlur={() => onFieldBlur?.("phoneNumber")}
							aria-invalid={errors.phoneNumber !== ""}
							aria-describedby={
								errors.phoneNumber ? "driver-phone-error" : undefined
							}
							className="min-w-0 flex-1 rounded-r-lg bg-transparent py-2 pr-3 pl-3 text-gray-900 outline-none dark:text-stone-100"
						/>
					</div>
					{errors.phoneNumber && (
						<p
							id="driver-phone-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.phoneNumber}
						</p>
					)}
				</div>
			</div>
		</section>
	);
};
