// Chassis
import ChassisLanding from "./Chassis/Landing.jpg"

import CarryingFrame from "./Chassis/Frame/CarryingFrame.webp"
import Frame from "./Chassis/Frame/Frame.webp"
import Sanding from "./Chassis/Frame/Sanding.webp"

import Caliper from "./Chassis/Brakes/brakes.jpg"

import Airshock from "./Chassis/Suspension/Airshock.webp"
import WorkingOnAirshock from "./Chassis/Suspension/WorkingOnShock.webp"

import HoldingWing from "./Chassis/Aerodynamics/HoldingWing.jpg"
import Backwing from "./Chassis/Aerodynamics/backwing.jpg"

import SandingErgo from "./Chassis/Ergonomics/sanding.webp"
import Jig from "./Chassis/Ergonomics/Jig.webp"


// Powertrain
import PowertrainLanding from "./Powertrain/Landing.webp"

import PCB from "./Powertrain/Electronics/PCB.webp"
import Soldering from "./Powertrain/Electronics/GuysWorking.jpg"

import VCU from "./Powertrain/LowVoltage/VCU.jpg"
import Wiring from "./Powertrain/LowVoltage/Wires.jpg"

import Modules from "./Powertrain/Battery/Modules.webp"
import Yianni from "./Powertrain/Battery/Yianni.webp"

import VoltageTaps from "./Powertrain/TractiveSystem/VoltageTaps.webp"
import BatteryTopBuild from "./Powertrain/TractiveSystem/BatteryTopBuild.webp"
import Battery from "./Powertrain/TractiveSystem/BatteryTop.webp"

// Business
import Financial from "./Business/Financial.webp"
import BASF from "./Business/BASFCheck.webp"

// Public Relations
import PublicRelationsLanding from "./PublicRelations/mckenzie.webp"
import Recording from "./PublicRelations/big-camera.webp"
import Camera from "./PublicRelations/mckenzie.webp"
import Concessions from "./PublicRelations/Concessions.webp"
import Merch from "./PublicRelations/Merch.webp"

// Software
import SoftwareLanding from "./Software/Landing.webp"

import Cardin from "./Software/AppDev/cardin.webp"

import SoftwareAurafarm from "./Software/Embedded/Aurafarm.webp"
import DrakeLilYachty from "./Software/Embedded/drakelilyachty.webp"

import Kyle from "./Software/DAQ/kyle.webp"



export const ChassisImages = {
    Landing: ChassisLanding,
    Frame: {
        Frame,
        CarryingFrame,
        Sanding
    },
    Brakes: {
        Caliper
    },
    Suspension: { 
        Airshock,
        WorkingOnAirshock
    },
    Aerodynamics: {
        HoldingWing,
        Backwing
    },
    Ergonomics: {
        Jig,
        Sanding: SandingErgo
    }
};

export const PowertrainImages = {
    Landing: PowertrainLanding,
    Electronics: {
        PCB,
        Soldering,
    },

    Battery: {
        Modules,
        Yianni
    },
    TractiveSystem: {
        VoltageTaps,
        BatteryTopBuild,
        Battery
    },
    LowVoltage: {
        VCU,
        Wiring,
    }
}

export const BusinessImages = {
    Landing: Financial,
    Finance: {
        Financial
    },
    SponsorRelations: {
        BASF
    }
};

export const PublicRelationsImages = {
    Landing: PublicRelationsLanding,
    Marketing: {
        Recording,
        Camera
    },
    Fundraising: {
        Concessions,
        Merch
    }
};

export const SoftwareImages = {
    Landing: SoftwareLanding,
    AppDev: {
        Cardin
    },
    Embedded: {
        Aurafarm: SoftwareAurafarm,
        Drake: DrakeLilYachty
    },
    DAQ: {
        Kyle
    }
};