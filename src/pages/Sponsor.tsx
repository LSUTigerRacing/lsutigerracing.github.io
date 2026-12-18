import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { revealUp } from '../helpers/revealUp';
import { ScrollTrigger } from 'gsap/all';

import Landing from "../assets/images/Sponsor/Landing.png";
import WhyPartner from "../assets/images/Sponsor/WhyPartner.png";

// import SponsorshipPacket from "../assets/documents/Sponsorship-Packet-25-26.pdf"
import SponsorshipPacket from "../assets/documents/LSU_FSAE_Sponsorship_Packet_2027.pdf"

import { SponsorIcons } from '../assets/images/Sponsor/Icons';

gsap.registerPlugin(useGSAP);
gsap.registerPlugin(ScrollTrigger);

const Sponsor = () => {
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
            <div className="white-landing-content">
                <div id="landing-title">
                    <h2>Keep our engines roaring.*</h2>
                    <h4>*and our batteries whirring.</h4>
                </div>

                <p id="landing-blurb">
                    The LSU TigerRacing team sincerely thanks all of our generous sponsors. We could not build our electric vehicles, maintain our combustion cars, and thrive as one of LSU's premiere engineering organizations without the help of our sponsors. 
                    <br/> <br/> 
                    If you are interested in becoming a TigerRacing sponsor, please look at our sponsorship packet linked below and contact our team at <strong>FormulaLSU@gmail.com</strong>.
                    <br/> <br/>
                    Your support makes a real difference to our team.
                </p>

                <div className="default-vis yellow-button white-landing-button mt-6">
                    <a href={SponsorshipPacket} target='_blank'>
                        <h3>Sponsorship Packet</h3>
                    </a>
                </div>
            </div>
            <div className="white-landing-img-container">
                <img
                    src={Landing}
                    id="landing-img"
                    alt="TigerRacing Outreach"
                    fetchPriority="high"
                />
            </div>
            <div className="mobile-vis yellow-button sponsor-button white-landing-button mt-3">
                <a href={SponsorshipPacket} target='_blank'>
                    <h3>Sponsorship Packet</h3>
                </a>
            </div>

        </section>

        <section className="sponsor-why-partner" >
            <div className='sponsor-why-partner-blurb'>
                <h2 className="mb-5">Why partner with us?</h2>
                <p>
                    External sponsors account for 95% of our team's annual budget. Contributions towards our team allow us to continue representing LSU on an international stage, as well as giving back to our local community.
                    <br/> <br/>
                    Your business will gain brand exposure via our <strong>5500+ </strong>social media followers, and access our network of university connections. By partnering with us, you invest in the next generation of engineers and gain access to our exclusive resume booklet of our top engineering talent.
                    <br/> <br/>
                    <strong>TigerRacing is a registered 501(c)(3) non-profit organization. Any and all donations are considered tax-deductible.</strong>
                </p>
            </div>
            <div className="sponsor-stats flex flex-col justify-between">
                <div className="sponsor-why-partner-big-stat">
                    <h1>12+</h1>
                    <h3>Years of Performance</h3>
                </div>
                <div className="purple-line"/>
                <div className="sponsor-why-partner-stats">
                    <div>
                        <h2>5500+</h2>
                        <p>Followers across social medias</p>
                    </div>
                    <div>
                        <h2>7th/89</h2>
                        <p>Peak overall placement</p>
                    </div>
                </div>
                <div className="purple-line"/>
                <div className="sponsor-why-partner-stats">
                    <div>
                        <h2>74.6%</h2>
                        <p>of alumni in major-relevant careers</p>
                    </div>
                    <div>
                        <h2>80+</h2>
                        <p>Active Members</p>
                    </div>
                </div>
                <div className="purple-line"/>
            </div>
        </section>

        <section className="sponsor-tier-section">
            <h2 className="mb-3">Sponsorship Tiers</h2>
            <p className="sponsor-tier-intro">
                Every tier includes everything in the tiers before it. We also welcome <strong>in-kind donations</strong> like CNC machining, laser cutting, carbon fiber or software licenses, valued at fair market price toward the matching tier.
            </p>
            <div className="sponsor-tier-section-container">
                {TIERS.map((tier, i) => (
                    <Tier key={tier.name} tier={tier} previous={TIERS[i - 1]?.name} />
                ))}
            </div>
        </section>
        
        {/* <section>
            <h2>Interested?</h2>
        </section> */}

        <section className="sponsor-list">
            <h2>Our Sponsors</h2>
            <p className="sponsor-tier-intro">The partners powering our 2026–27 season.</p>
            {SPONSORS.map(({ tier, logos }) => (
                <div key={tier} className={`sponsor-list-row tier-${tier.toLowerCase()}`}>
                    <h4 className="sponsor-list-label">{tier}</h4>
                    <div className="sponsor-list-grid">
                        {logos.map(({ name, image, to }) => (
                            <a key={name} href={to} target="_blank" rel="noopener noreferrer" className="sponsor-list-tile">
                                <img src={image} alt={name} loading="lazy" />
                            </a>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    </div>
  );
};

export default Sponsor;

// From the 2026-27 sponsorship packet. Logo sizes are in inches (width x height).
const TIERS = [
    { name: "Bronze", price: "$100 – $999", logo: null, perks: ["Machine shop tour", "T-shirt"] },
    { name: "Silver", price: "$1,000 – $1,999", logo: [6, 4], perks: ["Framed photo", "Logo on website", "Drive day attendance"] },
    { name: "Gold", price: "$2,000 – $4,999", logo: [10, 6], perks: ["Resume booklet", "Social media post", "Polo shirt"] },
    { name: "Platinum", price: "$5,000+", logo: [16, 8], perks: ["Logo on team T-shirt", "In-person networking reception"] },
];

const Tier = ({ tier, previous }: { tier: typeof TIERS[number]; previous?: string }) => (
    <div className={`sponsor-tier-component tier-${tier.name.toLowerCase()}`}>
        <h4 className="sponsor-tier-name">{tier.name}</h4>
        <h3 className="sponsor-tier-price">{tier.price}</h3>

        <div className="sponsor-tier-car">
            {tier.logo ? (
                <>
                    {/* 16in = 60% width, so every tier's logo box is drawn to the same scale */}
                    <div
                        className="sponsor-tier-logo-box"
                        style={{ width: `${(tier.logo[0] / 16) * 60}%`, aspectRatio: `${tier.logo[0]} / ${tier.logo[1]}` }}
                    >
                        LOGO
                    </div>
                    <p>{tier.logo[0]}" × {tier.logo[1]}" logo on the car</p>
                </>
            ) : (
                <p>No car logo at this tier</p>
            )}
        </div>

        {previous && <p className="sponsor-tier-extra">Everything in {previous}, plus:</p>}
        <ul>
            {tier.perks.map(perk => <li key={perk}>{perk}</li>)}
        </ul>
    </div>
)

const SPONSORS = [
    { tier: "Platinum", logos: [
        { name: "BASF", image: SponsorIcons.BASF, to: "https://www.basf.com/" },
    ]},
    { tier: "Gold", logos: [
        { name: "Collision Solutions", image: SponsorIcons.CollisionSolutions, to: "https://www.collision-solutions.com" },
        { name: "Ecotron", image: SponsorIcons.Ecotron, to: "https://ecotron.ai" },
        { name: "Kenesto", image: SponsorIcons.Kenesto, to: "https://www.kenesto.com" },
        { name: "SolidWorks", image: SponsorIcons.Solidworks, to: "https://www.solidworks.com" },
        { name: "Würth", image: SponsorIcons.Wurth, to: "https://wurthtool.com" },
    ]},
    { tier: "Silver", logos: [
        { name: "360 Automotive", image: SponsorIcons.Automotive360, to: "https://www.360autobr.com" },
        { name: "Acuity Instruments", image: SponsorIcons.Acuity, to: "https://acuityinstruments.com" },
        { name: "Composite Envisions", image: SponsorIcons.CompositeEnvisions, to: "https://www.compositeenvisions.com" },
        { name: "ExxonMobil", image: SponsorIcons.Exxon, to: "https://corporate.exxonmobil.com" },
    ]},
    { tier: "Bronze", logos: [
        { name: "Essex Parts", image: SponsorIcons.EssexParts, to: "https://www.essexparts.com" },
        { name: "Fox Pest Control", image: SponsorIcons.FoxPestControl, to: "https://fox-pest.com/locations/louisiana/baton-rouge/" },
    ]},
];
