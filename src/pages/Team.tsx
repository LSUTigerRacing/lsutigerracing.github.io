import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/all';

import { TeamPhotos } from "../assets/images/Team";

import SystemChassis from "../assets/images/Team/SystemChassis.jpg";
import SystemPowertrain from "../assets/images/Team/SystemPowertrain.jpg";
import SystemBusiness from "../assets/images/Team/SystemBusiness.jpg";
import SystemPublicRelations from "../assets/images/Team/SystemPublicRelations.jpg";
import SystemSoftware from "../assets/images/Team/SystemSoftware.jpg";


import Linkedin from "../assets/images/General/icons/linkedin.png"
import Mail from "../assets/images/General/icons/mail.png"
gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const Team = () => {
    const [filter, setFilter] = useState<System | "All">("All");
    // The system's own lead (e.g. "Chassis Lead") goes first, everyone else keeps BOARD order.
    const isSystemLead = (m: Member, system: System) => m.roles.some(r => r.system === system && r.title.startsWith(`${system} Lead`));
    const membersOf = (system: System) => BOARD
        .filter(m => m.roles.some(r => r.system === system))
        .sort((a, b) => Number(isSystemLead(b, system)) - Number(isSystemLead(a, system)));
    const sections = filter === "All" ? SYSTEMS : [filter];
    const landingRef = useRef<HTMLDivElement>(null);
    const tl = useRef<gsap.core.Timeline | null>(null);

	useGSAP(() => {
        tl.current = gsap
            .timeline()
            .from("#team-landing-text", {
                opacity: 0,
                y: -10,
                duration: 0.35,
                ease: "power2.out"
            })
            .from(".team-redirect-container, .team-scroll-cue", {
                opacity: 0,
                y: 30,
                delay: 0.05,
                duration: 0.35,
                ease: "power2.out",
            }, "-=0.2")
    }, { scope: landingRef })

    return (
    <div className="w-full background">
        <section className="team-landing" ref={landingRef}>
            <div className="text-center" id="team-landing-text">
                <h1 className="max-w-[85vw] mx-auto">Meet the hands behind the wheel.</h1>
                <p className="team-landing-sub">
                    TigerRacing runs like a small engineering company, split into systems that each build one part of the car or the team.
                    Pick one to see what it does and how to join.
                </p>
            </div>
            <nav className="team-redirect-container" aria-label="Systems">
                <Redirect
                    to="/join/chassis"
                    image={SystemChassis}
                    title="Chassis"
                    description="Designs and builds all the mechanical components that make up the car's structure."
                />
                <Redirect
                    to="/join/powertrain"
                    image={SystemPowertrain}
                    title="Powertrain"
                    description="Develops the electrical systems that power and control the vehicle."
                />
                <Redirect
                    to="/join/business"
                    image={SystemBusiness}
                    title="Business"
                    description="Manages sponsor relationships, fundraising, and the team's financial operations."
                />
                <Redirect
                    to="/join/public-relations"
                    image={SystemPublicRelations}
                    title="PR"
                    description="Creates marketing materials, graphics, and media content to promote the team."
                />
                <Redirect
                    to="/join/software"
                    image={SystemSoftware}
                    title="Software"
                    description="Builds internal web tools and embedded devices to improve team productivity."
                />
            </nav>
            <button
                className="team-scroll-cue"
                onClick={() => document.getElementById("team-board")?.scrollIntoView({ behavior: "smooth" })}
            >
                See this year's team
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </button>
        </section>
        <div className="purple-line"/>

        <section className="team-board" id="team-board">
            <h2 className="team-board-title">The 2026–27 board</h2>
            <div className="team-board-filters">
                {(["All", ...SYSTEMS] as const).map(option => (
                    <button
                        key={option}
                        aria-pressed={filter === option}
                        onClick={() => setFilter(option)}
                    >
                        {option}
                        <span>{option === "All" ? BOARD.length : membersOf(option).length}</span>
                    </button>
                ))}
            </div>
            {/* key re-mounts the sections so tiles replay their entrance on each filter change */}
            <div key={filter}>
                {sections.map(system => (
                    <section key={system} className="team-system">
                        <div className="team-system-label">
                            <h3><SystemIcon system={system} />{system}</h3>
                            <p>{membersOf(system).length} {membersOf(system).length === 1 ? "person" : "people"}</p>
                        </div>
                        <div className="team-board-grid">
                            {membersOf(system).map((member, i) => (
                                <Portrait key={member.slug} member={member} system={system} index={i} />
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </section>
    </div>
  );
};

export default Team;

// One pane of the system band; the whole pane links to that system's join page.
const Redirect = ({ to, image, title, description }: { to: string; image: string; title: string; description: string }) => (
    <Link to={to} className="team-redirect">
        <img src={image} alt="" />
        <span className="team-redirect-text">
            <h3>{title}</h3>
            <span>{description}</span>
        </span>
    </Link>
)

const SYSTEMS = ["Admin", "Chassis", "Powertrain", "Business & PR"] as const;
type System = typeof SYSTEMS[number];

// Line icons drawn on a 24x24 grid (gear and bolt adapted from Lucide, ISC licence).
const SYSTEM_ICONS: Record<System, JSX.Element> = {
    "Admin": <><path d="M4 22V4" /><path d="M4 4h14l-3 4.5L18 13H4" /></>,
    "Chassis": <><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" /><circle cx="12" cy="12" r="3" /></>,
    "Powertrain": <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />,
    "Business & PR": <><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" /></>,
};

const SystemIcon = ({ system }: { system: System }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {SYSTEM_ICONS[system]}
    </svg>
)

type Member = {
    name: string;
    slug: string;      // photo file name in assets/images/Team/2027
    roles: { title: string; system: System }[];
    major: string;
    email?: string;
    linkedin?: string;
};

// 2026-27 board. One entry per person; someone in two systems lists both roles and shows up in both sections.
const BOARD: Member[] = [
    { name: "Urwah Abbas", slug: "urwah-abbas", major: "Biological Engineering '28", email: "uabbas3@lsu.edu", linkedin: "https://www.linkedin.com/in/urwah-abbas/",
        roles: [{ title: "President", system: "Admin" }, { title: "Driver Interface Lead", system: "Chassis" }] },
    { name: "James Sirois", slug: "james-sirois", major: "Mechanical Engineering '27", email: "James.Sirois@lsu.edu",
        roles: [{ title: "Vice President", system: "Admin" }] },
    { name: "Anthony Terry-Rojas", slug: "anthony-terry-rojas", major: "Mechanical Engineering '28", email: "aterr36@lsu.edu", linkedin: "https://www.linkedin.com/in/anthony-terry-rojas-71788b2b2/",
        roles: [{ title: "Captain", system: "Admin" }] },
    { name: "Jered Perry", slug: "jered-perry", major: "Mechanical Engineering '27",
        roles: [{ title: "Education Chair & Safety Lead", system: "Admin" }] },

    { name: "Ian Robertson", slug: "ian-robertson", major: "Mechanical Engineering '29", email: "Ian.Robertson@lsu.edu", linkedin: "https://www.linkedin.com/in/ian-robertson-00199b326/",
        roles: [{ title: "Powertrain Lead", system: "Powertrain" }] },
    { name: "Yianni Kiritsis", slug: "yianni-kiritsis", major: "Electrical Engineering '29", email: "jkirit1@lsu.edu", linkedin: "https://www.linkedin.com/in/john-kiritsis/",
        roles: [{ title: "Tractive System Lead", system: "Powertrain" }] },
    { name: "Aiden Rosson", slug: "aiden-rosson", major: "Mechanical Engineering '29",
        roles: [{ title: "Battery Lead", system: "Powertrain" }] },
    { name: "Asija Brekalo", slug: "asija-brekalo", major: "Electrical Engineering '28",
        roles: [{ title: "Grounded Low Voltage Lead", system: "Powertrain" }] },
    { name: "Emiliano Owsley", slug: "emiliano-owsley", major: "Electrical Engineering '29", email: "Emiliano.Owsley@lsu.edu", linkedin: "https://www.linkedin.com/in/emiliano-owsley-8660752ba/",
        roles: [{ title: "Electronics Lead", system: "Powertrain" }] },
    { name: "Thomas Au", slug: "thomas-au", major: "Electrical Engineering '29", email: "Thomas.Au@lsu.edu",
        roles: [{ title: "Electronics Co-Lead", system: "Powertrain" }] },
    { name: "Andi Jane Smith", slug: "andi-jane-smith", major: "Mechanical Engineering '29",
        roles: [{ title: "Cooling Lead", system: "Powertrain" }] },
    { name: "Alex Bui", slug: "alex-bui", major: "Computer Science '28", email: "abui34@lsu.edu", linkedin: "https://www.linkedin.com/in/alex-bui-707b90355/",
        roles: [{ title: "Embedded Software Lead", system: "Powertrain" }] },

    { name: "Tristan Thai", slug: "tristan-thai", major: "Mechanical Engineering '28", email: "tthai5@lsu.edu", linkedin: "https://www.linkedin.com/in/tristan-thai/",
        roles: [{ title: "Chassis Lead & Suspension Lead", system: "Chassis" }] },
    { name: "Nick Fortie", slug: "nick-fortie", major: "Mechanical Engineering '29", email: "nforti2@lsu.edu", linkedin: "https://www.linkedin.com/in/nicholas-fortie-987191331/",
        roles: [{ title: "Frame Lead", system: "Chassis" }] },
    { name: "Robert Gruse", slug: "robert-gruse", major: "Mechanical Engineering '27", email: "rgruse1@lsu.edu", linkedin: "https://www.linkedin.com/in/robert-gruse-892a59309/",
        roles: [{ title: "Aerodynamics Lead", system: "Chassis" }] },
    { name: "Ryan Benn", slug: "ryan-benn", major: "Mechanical Engineering '28",
        roles: [{ title: "Drivetrain Lead", system: "Chassis" }] },

    { name: "Octavio Combellas-Jaimes", slug: "octavio-combellas-jaimes", major: "Mechanical Engineering '29",
        roles: [{ title: "Treasurer", system: "Business & PR" }] },
    { name: "Ricky Liang", slug: "ricky-liang", major: "Computer Science '27", email: "rliang4@lsu.edu", linkedin: "https://www.linkedin.com/in/rickyxliang/",
        roles: [{ title: "Public Relations Lead", system: "Business & PR" }] },
    { name: "Chris Floberg", slug: "chris-floberg", major: "Coastal Meteorology '30",
        roles: [{ title: "Media Lead", system: "Business & PR" }] },
];

// Shows only the roles for the section it sits in (Urwah is President in Admin, Driver Interface Lead in Chassis).
const Portrait = ({ member, system, index }: { member: Member; system: System; index: number }) => {
    const { name, slug, major, email, linkedin } = member;
    const roles = member.roles.filter(r => r.system === system);
    return (
        <article className="portrait" style={{ "--i": index } as React.CSSProperties}>
            <img src={TeamPhotos[slug]} alt={name} className="portrait-image" loading="lazy" />
            <div className="portrait-lining" />

            {(email || linkedin) && (
                <div className="portrait-links">
                    {email && (
                        <a href={`mailto:${email}`} aria-label={`Email ${name}`}>
                            <img src={Mail} alt="" />
                        </a>
                    )}
                    {linkedin && (
                        <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${name} on LinkedIn`}>
                            <img src={Linkedin} alt="" />
                        </a>
                    )}
                </div>
            )}

            <div className="portrait-content">
                <h3>{name}</h3>
                {roles.map(r => <p key={r.title} className="portrait-title">{r.title}</p>)}
                <p className="portrait-major">{major}</p>
            </div>
        </article>
    )
}
