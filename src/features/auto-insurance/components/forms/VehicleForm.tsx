import { useAutoInsuranceContext } from "@/features/auto-insurance/context/useAutoInsuranceContext";
import { Spinner } from "@/shared/components/Spinner";
import {
	normalizeVehiclePlateInput,
	type StepOneErrors,
} from "@/features/auto-insurance/utils/validation";
import { useVehiclePlateLookup } from "./hooks/useVehiclePlateLookup";

export type VehicleFormErrors = Pick<
	StepOneErrors,
	"plateNumber" | "brand" | "model" | "year" | "price"
>;
type Props = {
	errors: VehicleFormErrors;
	onFieldBlur?: (field: keyof VehicleFormErrors) => void;
};

export const VehicleForm = ({ errors, onFieldBlur }: Props) => {
	const { state, updateVehicle } = useAutoInsuranceContext();
	const { isCheckingPlate } = useVehiclePlateLookup();
	const yearNow = new Date().getFullYear();

	return (
		<section className="space-y-4">
			<div>
				<h2 className="text-lg font-semibold text-gray-900 dark:text-stone-100">
					Vehicle Information
				</h2>
				<p className="text-sm text-gray-600 dark:text-gray-400">
					Enter the{" "}
					<span className="font-medium text-gray-800 dark:text-gray-200">plate number</span> in the
					standard format. Brand, model, year, and market value (GEL) may load
					automatically from the state registration system. Confirm or adjust if
					needed.
				</p>
			</div>

			<div className="grid grid-cols-1 gap-4 md:grid-cols-2">
				<div>
					<label
						className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
						htmlFor="vehicle-plate-number"
					>
						Vehicle plate number
					</label>
					<div className="relative">
						<input
							id="vehicle-plate-number"
							type="text"
							inputMode="text"
							autoCapitalize="characters"
							maxLength={7}
							placeholder="e.g. AA123BB"
							value={state.vehicle.plateNumber}
							onChange={(e) =>
								updateVehicle({
									plateNumber: normalizeVehiclePlateInput(e.target.value),
								})
							}
							onBlur={() => onFieldBlur?.("plateNumber")}
							aria-invalid={errors.plateNumber !== ""}
							aria-describedby={
								errors.plateNumber ? "vehicle-plate-error" : undefined
							}
							className={`w-full rounded-lg border border-gray-300 bg-white py-2 pl-3 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400 ${
								isCheckingPlate ? "pr-10" : "pr-3"
							}`}
						/>
						{isCheckingPlate && (
							<span className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
								<Spinner
									className="text-gray-500 dark:text-gray-400"
									aria-label="Checking plate number"
								/>
							</span>
						)}
					</div>
					{errors.plateNumber && (
						<p
							id="vehicle-plate-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.plateNumber}
						</p>
					)}
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
						Vehicle brand
					</label>
					<input
						type="text"
						placeholder="e.g. Toyota"
						value={state.vehicle.brand}
						onChange={(e) => updateVehicle({ brand: e.target.value })}
						onBlur={() => onFieldBlur?.("brand")}
						className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400"
					/>
					{errors.brand && (
						<p className="mt-1 text-sm text-red-600">{errors.brand}</p>
					)}
				</div>

				<div>
					<label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
						Vehicle model
					</label>
					<input
						type="text"
						placeholder="e.g. Camry"
						value={state.vehicle.model}
						onChange={(e) => updateVehicle({ model: e.target.value })}
						onBlur={() => onFieldBlur?.("model")}
						className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400"
					/>
					{errors.model && (
						<p className="mt-1 text-sm text-red-600">{errors.model}</p>
					)}
				</div>

				<div>
					<label
						className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
						htmlFor="vehicle-year"
					>
						Vehicle production year
					</label>
					<input
						id="vehicle-year"
						type="text"
						inputMode="numeric"
						maxLength={4}
						placeholder={`e.g. ${yearNow - 3}`}
						value={state.vehicle.year ?? ""}
						onChange={(e) => {
							const raw = e.target.value.replace(/\D/g, "").slice(0, 4);
							if (raw === "") {
								updateVehicle({ year: undefined });
								return;
							}
							const n = parseInt(raw, 10);
							if (Number.isNaN(n)) return;
							const capped = Math.min(n, yearNow);
							updateVehicle({ year: capped });
						}}
						onBlur={() => onFieldBlur?.("year")}
						aria-invalid={errors.year !== ""}
						aria-describedby={errors.year ? "vehicle-year-error" : undefined}
						className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400"
					/>
					{errors.year && (
						<p
							id="vehicle-year-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.year}
						</p>
					)}
				</div>

				<div>
					<label
						className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300"
						htmlFor="vehicle-price"
					>
						Vehicle Price (GEL)
					</label>
					<input
						id="vehicle-price"
						type="text"
						inputMode="numeric"
						placeholder="e.g. 45000"
						value={
							state.vehicle.price !== undefined
								? String(state.vehicle.price)
								: ""
						}
						onChange={(e) => {
							const raw = e.target.value.replace(/\D/g, "");
							if (raw === "") {
								updateVehicle({ price: undefined });
								return;
							}
							const n = parseInt(raw, 10);
							if (Number.isNaN(n)) return;
							updateVehicle({ price: n });
						}}
						onBlur={() => onFieldBlur?.("price")}
						aria-invalid={errors.price !== ""}
						aria-describedby={errors.price ? "vehicle-price-error" : undefined}
						className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 outline-none focus:border-blue-500 dark:border-stone-400 dark:bg-stone-500 dark:text-stone-100 dark:focus:border-blue-400"
					/>
					{errors.price && (
						<p
							id="vehicle-price-error"
							className="mt-1 text-sm text-red-600"
							role="alert"
						>
							{errors.price}
						</p>
					)}
				</div>
			</div>
		</section>
	);
};
