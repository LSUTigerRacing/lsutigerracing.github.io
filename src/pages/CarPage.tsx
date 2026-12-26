import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { Link, Navigate, useParams } from "react-router-dom"
import { carsData } from "./carData"

gsap.registerPlugin(useGSAP);

// Every car year, newest first. Sorted by number instead of trusting the object's key
// order: JS puts keys like "2023" before keys like "2025-2026", whatever order they're written in.
const YEARS = Object.keys(carsData).sort((a, b) => parseInt(b) - parseInt(a));

// carData stores facts as "Label: value" strings; split them so label and value can be styled apart.
const splitFact = (fact: string) => {
	const i = fact.indexOf(":");
	return i < 0 ? ["", fact.trim()] : [fact.slice(0, i).trim(), fact.slice(i + 1).trim()];
};

// "7th/89" -> ["7th", "of 89"]; anything else is shown as written.
const splitPlace = (overall: string) => {
	const m = overall.match(/^(\S+?)\/(\d+)\s*(.*)$/);
	return m ? [m[1], `of ${m[2]} ${m[3]}`.trim()] : [overall, ""];
};

// Pre-club cars have a blank placeholder name ("⠀"), so treat those as unnamed.
const carName = (year: string) => carsData[year].name.replace(/⠀/g, "").trim();

const CarPage = () => {
    const { year = "" } = useParams<{ year: string }>();
	const carData = carsData[year];

	// Hooks run before the early return below: React needs the same hooks on every render.
	useGSAP(() => {
		gsap.from(".car-hero-text > *", { opacity: 0, y: 24, stagger: 0.08, ease: "power2.out", duration: 0.5, delay: 0.15 });
	}, [year]); // replay when the arrows switch years: the page stays mounted, only the URL changes

	if (!carData) {
		return <Navigate to="/cars" replace />;
	}

	const i = YEARS.indexOf(year);
	const newer = YEARS[i - 1];
	const older = YEARS[i + 1];
	const name = carName(year);
	const leads = carData.teamLeads ?? [];
	const leadsHavePhotos = leads.some((lead) => lead.image);

	// A few headline numbers for the right side of the hero. Missing ones are skipped.
	const spec = (label: string) => carData.specs?.map(splitFact).find(([l]) => l === label)?.[1];
	const firstResult = carData.performance?.[0];
	const thirdFact = ["Weight", "Motor", "Engine"].find(spec); // EVs list a motor, not a weight
	const heroFacts = [
		firstResult && [`${splitFact(firstResult[0])[1]} overall`, splitPlace(splitFact(firstResult[1])[1]).join(" ")],
		spec("Power") && ["Power", spec("Power")],
		thirdFact && [thirdFact, spec(thirdFact)],
	].filter(Boolean) as string[][];

	return (
		<div className="w-full background">
			{/* Full-screen photo. Same size and spot as the card-grow copy in Cars.tsx, so that transition lands seamlessly. */}
			<section className="car-hero">
				<img src={carData.landingPhoto || carData.carPhoto} alt={`${name || year} car`} fetchPriority="high" />
				<div className="car-hero-text">
					<div>
						<h1>{name || year}</h1>
						{name && <p className="car-hero-year">{year}</p>}
					</div>
					{heroFacts.length > 0 && (
						<dl className="car-hero-facts">
							{heroFacts.map(([label, value]) => (
								<div key={label}>
									<dt>{label}</dt>
									<dd>{value}</dd>
								</div>
							))}
						</dl>
					)}
				</div>

				{/* Step through the years: newer on the left, older on the right */}
				{newer && (
					<Link to={`/cars/${newer}`} className="car-step left-6 max-[600px]:left-3" aria-label={`Newer car: ${newer}`}>
						<span aria-hidden="true">←</span> {newer}
					</Link>
				)}
				{older && (
					<Link to={`/cars/${older}`} className="car-step right-6 max-[600px]:right-3" aria-label={`Older car: ${older}`}>
						{older} <span aria-hidden="true">→</span>
					</Link>
				)}
			</section>

			{carData.specs && (
				<section className="car-section">
					<h2 className="car-section-title">Specs</h2>
					<dl className="car-specs">
						{carData.specs.map((spec) => {
							const [label, value] = splitFact(spec);
							return (
								<div key={spec} className="car-spec">
									<dt>{label}</dt>
									<dd>{value}</dd>
								</div>
							);
						})}
					</dl>
				</section>
			)}

			{carData.performance && (
				<section className="car-section">
					<h2 className="car-section-title">Results</h2>
					<div className="car-results">
						{carData.performance.map(([competition, overall, ...events]) => {
							const [place, field] = splitPlace(splitFact(overall)[1]);
							return (
								<article key={competition} className="car-result">
									<header>
										<div>
											<p className="car-label">Competition</p>
											<h3>{splitFact(competition)[1]}</h3>
										</div>
										<div className="text-right">
											<p className="car-label">Overall</p>
											<p className="car-place">{place} <span>{field}</span></p>
										</div>
									</header>
									<dl>
										{events.map((event) => {
											const [label, value] = splitFact(event);
											return (
												<div key={event} className={/^DN/.test(value) ? "car-event car-event-dn" : "car-event"}>
													<dt>{label}</dt>
													<dd>{value}</dd>
												</div>
											);
										})}
									</dl>
								</article>
							);
						})}
					</div>
				</section>
			)}

			{/* TODO: photo album. Add `gallery?: string[]` to CarData in carData.ts and show a grid of
			    that car's photos here (click to open full screen). Waiting on photos for each car. */}

			{carData.teamPhoto && (
				// Edge to edge, so it also works as a break between the car and the team
				<figure className="car-team-photo">
					<img src={carData.teamPhoto} alt={`The ${year} TigerRacing team`} loading="lazy" />
					<figcaption>The {year} team</figcaption>
				</figure>
			)}

			{leads.length > 0 && (
				<section className="car-section">
					<h2 className="car-section-title">{leadsHavePhotos ? "The Team" : "Team Leads"}</h2>
					{leadsHavePhotos ? (
						// 2014 and 2015: the original portrait grids, photos at their own size
						<div className={year === "2014" ? "car-page-2014-team" : "car-page-2015-team"}>
							{leads.map((lead) => (
								<div key={`${lead.role}-${lead.name}`} className="w-full h-fit">
									<img src={lead.image ?? undefined} alt={`${lead.name}'s Portrait`} className="w-full h-full object-cover" loading="lazy" />
									<h3 className="text-[1.3rem] text-center">{lead.name}{lead.role ? "," : ""} {lead.role}</h3>
								</div>
							))}
						</div>
					) : (
						<div className="car-leads">
							{leads.map((lead) => (
								<div key={`${lead.role}-${lead.name}`} className="car-lead">
									<p className="car-label">{lead.role}</p>
									<p className="car-person">{lead.name}</p>
								</div>
							))}
						</div>
					)}
				</section>
			)}

			{carData.teamMembers && (
				<section className="car-section">
					<h2 className="car-section-title">Team Members</h2>
					<ul className="car-members">
						{carData.teamMembers.map((member) => <li key={member}>{member}</li>)}
					</ul>
				</section>
			)}

			{/* Bigger next/previous cards at the end, so you don't have to scroll back up */}
			<nav className="car-section car-neighbours" aria-label="Other cars">
				{[newer, older].map((y, idx) => y ? (
					<Link key={y} to={`/cars/${y}`} className={idx ? "car-neighbour text-right" : "car-neighbour"}>
						<img src={carsData[y].carPhoto} alt="" loading="lazy" />
						<div>
							<p className="car-label">{idx ? "Older →" : "← Newer"}</p>
							<p className="car-person">{carName(y) || y}</p>
							<p className="car-neighbour-year">{y}</p>
						</div>
					</Link>
				) : <div key={idx} />)}
			</nav>
		</div>
    )
}

export default CarPage
