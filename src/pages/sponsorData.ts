import { SponsorIcons } from '../assets/images/Sponsor/Icons';

// This season's sponsors, highest tier first. The sponsor page and the home page's scrolling bar both read this.
export const SPONSORS = [
    { tier: "Gold", logos: [
        { name: "Coastal Machine & Supply", image: SponsorIcons.CoastalMachine, to: "https://coastalmachinesupply.com" },
        { name: "Collision Solutions", image: SponsorIcons.CollisionSolutions, to: "https://www.collision-solutions.com" },
        { name: "Kenesto", image: SponsorIcons.Kenesto, to: "https://www.kenesto.com" },
        { name: "SolidWorks", image: SponsorIcons.Solidworks, to: "https://www.solidworks.com" },
    ]},
    { tier: "Silver", logos: [
        { name: "360 Automotive", image: SponsorIcons.Automotive360, to: "https://www.360autobr.com" },
        { name: "Copy Connection", image: SponsorIcons.CopyConnection, to: "https://copyconn.net" },
        { name: "HELUKABEL", image: SponsorIcons.Helu, to: "https://shop.helu.com/us-en" },
        { name: "Mercedes-Benz of Baton Rouge", image: SponsorIcons.MercedesBenz, to: "https://www.mbobr.com" },
    ]},
    { tier: "Bronze", logos: [
        { name: "ExtremeCanopy", image: SponsorIcons.ExtremeCanopy, to: "https://www.extremecanopy.com" },
        { name: "Protocase", image: SponsorIcons.Protocase, to: "https://www.protocase.com" },
        { name: "Utz", image: SponsorIcons.Utz, to: "https://www.utzsnacks.com" },
    ]},
];
