import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { revealUp } from '../../helpers/revealUp';
import { ScrollTrigger } from 'gsap/all';

import { Link, useLocation } from "react-router-dom";

import DownArrow from "../../assets/images/General/down-arrow.png"
import { ChassisImages, PowertrainImages, BusinessImages, PublicRelationsImages, SoftwareImages } from "../../assets/images/System-Pages";

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);


const LandingComponent = ( props: { name: string; blurb: string; image: string } ) => {
    const {
        name,
        blurb,
        image
    } = props;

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
            duration: 0.5,
            delay: 0.15
        })
        return revealUp("#landing-img", 0.35)
	})

    return (
        <section className="white-landing">
            <div className="white-landing-content relative">
                <h2 id="landing-title">Meet {name}.</h2>
                <p className="whitespace-pre-line" id="landing-blurb">
                    {blurb}
                </p>

                <div className="default-vis yellow-button mt-6">
                    <a 
                        href="https://forms.gle/CyRrWsUusvVLZGCeA"
                        target="_blank"
                    >
                        <h3>Interest Form</h3>
                    </a>
                </div>
  
                <button className="absolute bottom-0 w-fit h-fit flex items-center gap-4 default-vis explore-cue" onClick={() => scrollToId("subsystems")}>
                    <div className="w-fit">
                        <h3 className="whitespace-nowrap text-[1.rem]">Explore {name}</h3>
                    </div>
                    <img className="w-[3rem] arrow-icon" src={DownArrow} alt=""/>
                </button>
            </div>
            <div className="white-landing-img-container">
                <img
                    src={image}
                    id="landing-img"
                    alt={`${name} Landing Image`}
                    fetchPriority="high"
                />
            </div>

            <div className="mobile-flex-vis w-full items-center justify-between gap-6 mt-4 relative">
                <div className="subsystem-mobile-hide yellow-button">
                    <a 
                        href="https://forms.gle/CyRrWsUusvVLZGCeA"
                        target="_blank"
                    >
                    <h3>Interest Form</h3>
                    </a>
                </div>
                <div></div> {/* empty div to force proper space of the explore __ on mobile */}
                <button className="w-fit h-fit py-3 flex items-center text-right gap-4 explore-cue" onClick={() => scrollToId("subsystems")}>
                    <div className="w-fit">
                        <h3 className="whitespace-nowrap text-[1.rem]">Explore {name}</h3>
                    </div>
                    <img className="w-[3rem] arrow-icon" src={DownArrow} alt=""/>
                </button>
            </div>

        </section>
  );
};

// Section ids come from titles: "Sponsor Relations" -> "sponsor-relations".
const slugify = (title: string) => title.toLowerCase().replace(/\s+/g, "-");

const scrollToId = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const TableOfContents = ( props: { sections: { index: string; title: string }[] } ) => {
    const { sections } = props;

    return (
        <nav className="table-of-contents" id="subsystems" aria-label="Subsystems">
            <p className="toc-label">Our Subsystems</p>
            <ul className="table-of-contents-container">
                {sections.map((section) => (
                    <li key={section.index}>
                        <button
                            className="table-of-contents-item"
                            onClick={() => scrollToId(slugify(section.title))}
                        >
                            <span className="toc-index">{section.index}</span>
                            <span className="toc-title">{section.title}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
  );
};

// Each layout number is one CSS grid arrangement in systems.css.
// 1: three equal · 2: big left, two stacked right · 3: big top, two below
// 4: wide left · 5: two equal · 6: wide right · 7: single image
const SubsystemComponent = ( props: { index: string; title: string; description: string; images: string[]; layout: 1 | 2 | 3 | 4 | 5 | 6 | 7 } ) => {
    const {
        index,
        title,
        description,
        images,
        layout
    } = props;
    return (
        <section className="subsystem-component" id={slugify(title)}>
            <header className="subsystem-header">
                <span className="subsystem-index">{index}</span>
                <h2>{title}</h2>
            </header>

            <div className="subsystem-content">
                <p className="whitespace-pre-line">{description}</p>
                <div className={`subsystem-collage collage-${layout}`}>
                    {images.map((src, i) => (
                        <img key={src} src={src} alt={`${title} photo ${i + 1}`} loading="lazy" />
                    ))}
                </div>
            </div>
        </section>
  );
};

const SYSTEMS = [
    { to: "/join/chassis", name: "Chassis", image: ChassisImages.Landing },
    { to: "/join/powertrain", name: "Powertrain", image: PowertrainImages.Landing },
    { to: "/join/business", name: "Business", image: BusinessImages.Landing },
    { to: "/join/public-relations", name: "Public Relations", image: PublicRelationsImages.Landing },
    { to: "/join/software", name: "Software", image: SoftwareImages.Landing },
];

// End-of-page links to every system except the one being viewed.
const SystemNav = () => {
    const { pathname } = useLocation();

    return (
        <nav className="system-nav" aria-label="Other systems">
            <p className="toc-label">More Systems</p>
            <ul className="system-nav-grid">
                {SYSTEMS.filter((system) => system.to !== pathname).map((system) => (
                    <li key={system.to}>
                        <Link to={system.to} className="system-nav-card">
                            <span className="system-nav-photo">
                                <img src={system.image} alt="" loading="lazy" />
                            </span>
                            <span className="system-nav-name">
                                {system.name}
                                <span aria-hidden="true">→</span>
                            </span>
                        </Link>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export { LandingComponent, SubsystemComponent, TableOfContents, SystemNav };