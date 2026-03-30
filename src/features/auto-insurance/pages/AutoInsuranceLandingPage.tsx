import { Link } from "react-router-dom";

const AutoInsuranceLandingPage = () => {
	return (
		<section
			className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-slate-900 px-6 py-16 text-center"
			aria-labelledby="hero-title"
		>
			<div className="absolute inset-0" aria-hidden>
				<div
					className="absolute inset-0 scale-110 bg-cover bg-center bg-no-repeat"
					style={{
						backgroundImage: "url(/hero-auto-insurance.png)",
					}}
				/>
			</div>
			<div
				className="absolute inset-0 bg-slate-950/55"
				aria-hidden
			/>
			<div className="relative z-10 mx-auto max-w-2xl">
				<h1
					id="hero-title"
					className="text-4xl font-bold tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl"
				>
					Auto Insurance
				</h1>
				<p className="mt-5 text-lg text-white/95 sm:text-xl md:text-2xl">
					Purchase Auto Insurance Online
				</p>
				<Link
					to="/auto-insurance/purchase"
					className="mt-10 inline-flex min-h-12 items-center justify-center rounded-lg bg-green-700 px-8 text-base font-semibold text-white shadow-lg transition hover:bg-green-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
				>
					Purchase Auto Insurance
				</Link>
			</div>
		</section>
	);
};

export default AutoInsuranceLandingPage;