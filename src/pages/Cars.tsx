import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { revealUp } from '../helpers/revealUp';

import { Link, useNavigate } from "react-router-dom";
import { EVImages, ICImages, PreClubImages, LandingICImages } from "../assets/images/Cars";

import { carsData } from "./carData";

import DownArrow from "../assets/images/General/down-arrow.png"

gsap.registerPlugin(useGSAP);


const Cars = () => {

	useGSAP(() => {
		gsap.from("#landing-title", {
			opacity:0,
			y: -20,
			ease: "power2.out",
			duration: 0.5
		})
		gsap.from("#landing-blurb", {
			opacity:0,
			y: 20,
			ease: "power2.out",
			duration: 0.4,
			delay: 0.2
		})
		return revealUp("#landing-img", 0.35)
	})

  return (
    <div className="w-full background">
		 <section className="white-landing">
			<div className="white-landing-content w-[50%]! max-[800px]:w-full! relative">
				<div id="landing-title">
					<h2>Our legacy on wheels.</h2>
				</div>

				<p id="landing-blurb">
					From concept to competition, every TigerRacing vehicle represents countless hours of student innovation, engineering excellence, and hands-on learning. Our cars showcase our evolution as a team, from our early combustion designs to our venture into electric vehicles that compete on tracks across the country.
					<br/><br/>
					Explore our legacy of racing machines and see how LSU engineering students transform classroom knowledge into championship-caliber race cars.
									<br/><br/>
					<strong>Click on the car images to learn more!</strong>
				</p>

				<div className="absolute bottom-0 w-fit h-fit flex items-center gap-4 default-vis">
					<div className="w-fit">
						<h3 className="whitespace-nowrap text-[1.rem]">Explore Our Past</h3>
					</div>
					<img 
						className="w-[3rem] arrow-icon" 
						src={DownArrow}
						alt="Down Arrow"
					/>
				</div>
			</div>
			<div className="white-landing-img-container">
				<img
					src={LandingICImages.Landing2015}
					id="landing-img"
					alt="Cars Page Landing"
					fetchPriority="high"
				/>
			</div>
			<div className="mobile-flex-vis w-full items-center justify-between gap-6 mt-4 relative">
					<div className="w-fit h-fit py-3 flex items-center gap-4">
						<div className="w-fit">
							<h3 className="whitespace-nowrap text-[1.rem]">Explore Our Past</h3>
						</div>
					<img 
						className="w-[3rem] arrow-icon" 
						src={DownArrow}
						alt='Down Arrow'
					/>
				</div>
			</div>
		</section>

		<div className="flex justify-center items-center py-10 gap-2">
			<div className="purple-line flex-4"/>
			<h3 className="text-[var(--purple-line)]!">Electric Vehicles</h3>
			<div className="purple-line flex-80"/>
		</div>

		<section className="car-grid">
			<CarBox
				name="Vera"
				year="2025-2026"
				type="EV"
				image={EVImages.y2026}
			/>
			<CarBox
				name="Evonne"
				year="2024-2025"
				type="EV"
				image={EVImages.y2025}
			/>
			<CarBox
				name="Eve"
				year="2023"
				type="EV"
				image={EVImages.y2023}
			/>
		</section>

		<div className="flex justify-center items-center py-10 gap-2">
			<div className="purple-line flex-4"/>
			<h3 className="text-[var(--purple-line)]!">Internal Combustion</h3>
			<div className="purple-line flex-80"/>
		</div>

		<section className="car-grid">
			<CarBox
				name="Justin"
				year="2022"
				type="IC"
				image={ICImages.y2022}
			/>
			<CarBox
				name="Chloe"
				year="2020-2021"
				type="IC"
				image={ICImages.y2021}
			/>
			
			<CarBox
				name="Julia"
				year="2019"
				type="IC"
				image={ICImages.y2019}
			/>
			
			<CarBox
				name="Anna"
				year="2018"
				type="IC"
				image={ICImages.y2018}
			/>
			
			<CarBox
				name="Sierra"
				year="2017"
				type="IC"
				image={ICImages.y2017}
			/>
			
			<CarBox
				name="Kyra"
				year="2016"
				type="IC"
				image={ICImages.y2016}
			/>
			<CarBox
				name="Chelsea"
				year="2015"
				type="IC"
				image={ICImages.y2015}
			/>
			<CarBox
				name="Emily"
				year="2014"
				type="IC"
				image={ICImages.y2014}
			/>
			<CarBox
				name="Carly Rae"
				year="2013"
				type="IC"
				image={ICImages.y2013}
			/>
		</section>


		<div className="flex justify-center items-center py-10 gap-2">
			<div className="purple-line flex-4"/>
			<h3 className="text-[var(--purple-line)]!">Pre-Club Cars</h3>
			<div className="purple-line flex-80"/>
		</div>

		<section className="car-grid">
			<CarBox
				name=""
				year="2012"
				type="IC"
				image={PreClubImages.y2012}
			/>
			<CarBox
				name=""
				year="2011"
				type="IC"
				image={PreClubImages.y2011}
			/>
			<CarBox
				name=""
				year="2009"
				type="IC"
				image={PreClubImages.y2009}
			/>
			<CarBox
				name=""
				year="2007-2008"
				type="IC"
				image={PreClubImages.y200708}
			/>
			<CarBox
				name=""
				year="2006"
				type="IC"
				image={PreClubImages.y2006}
			/>
			<CarBox
				name=""
				year="1993"
				type="IC"
				image={PreClubImages.y1993}
			/>
			<CarBox
				name=""
				year="1983"
				type="IC"
				image={PreClubImages.y1983}
			/>
		</section>
    </div>
  );
};

export default Cars;

const CarBox = ( props: { name: string, year: string, type: string, image: string } ) => {
    const { name, year, type, image } = props;
	const navigate = useNavigate();
	const to = `/cars/${year}`;

	// Grow this card's photo into the car page's full-screen photo:
	// lay a copy of the photo over the card, grow it to fill the screen, switch to the
	// car page underneath (its photo is in the same full-screen spot), then fade the copy.
	// The copy is attached to <body>, outside React, so it survives the Cars page unmounting.
	const openCar = (e: React.MouseEvent<HTMLAnchorElement>) => {
		const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		const newTab = e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0;
		if (reduceMotion || newTab) return; // plain link

		e.preventDefault();
		new Image().src = carsData[year].landingPhoto ?? image; // start loading the car page's photo while the card grows
		const box = e.currentTarget.getBoundingClientRect();
		const copy = document.createElement("img");
		copy.src = image;
		copy.className = "car-grow";
		Object.assign(copy.style, { top: `${box.top}px`, left: `${box.left}px`, width: `${box.width}px`, height: `${box.height}px` });
		document.body.appendChild(copy);

		gsap.timeline({ onComplete: () => copy.remove() })
			.to(copy, { top: 0, left: 0, width: "100vw", height: "100vh", borderRadius: 0, duration: 0.6, ease: "power2.inOut" })
			.add(() => { navigate(to); })
			.to(copy, { opacity: 0, duration: 0.3, delay: 0.1 });
	};

    return (
        <Link to={to} onClick={openCar} className="car-box">
			<img src={image} alt={`${year} car`} loading="lazy" />
			<div className="car-info">
				<div>
					{/* pre-club cars have no name, so the year becomes the title */}
					<h3>{name || year}</h3>
					<p>{name && `${year} · `}{type}</p>
				</div>
				<span className="car-cta">View car <span aria-hidden="true">→</span></span>
			</div>
        </Link>
    )
  }