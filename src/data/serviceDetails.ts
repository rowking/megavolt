/**
 * Sub-service pages that earn their own indexable page: real standalone
 * services with unique scope content below. Approval-intent sub-services
 * redirect to UAE Approval Hub (the approvals division) instead, and the
 * remaining generic sub-services stay noindex until they have real content.
 */
export type ServiceDetail = {
  meta: string;
  intro: string;
  scope: string[];
  note: string;
};

const HUB = "https://www.uaeapprovalhub.com";

/** Permanent redirects (mirrored in vercel.json); cards link straight here. */
export const SERVICE_REDIRECTS: Record<string, string> = {
  "/services/authority-approvals/dewa-approval": `${HUB}/services/dewa-approval-services/`,
  "/services/authority-approvals/dubai-municipality": `${HUB}/services/dubai-municipality-approval/`,
  "/services/authority-approvals/dubai-civil-defence": `${HUB}/services/dubai-civil-defence-approval/`,
  "/services/authority-approvals/dcd": `${HUB}/services/dubai-civil-defence-approval/`,
  "/services/authority-approvals/rta-approval": `${HUB}/services/rta-approval-noc/`,
  "/services/authority-approvals/trakhees": `${HUB}/services/dda-trakhees-approval/`,
  "/services/authority-approvals/jafza": `${HUB}/services/jafza-electrical-approval/`,
  "/services/authority-approvals/dubai-south": `${HUB}/dubai-authority-approvals/`,
  "/services/authority-approvals/nakheel": `${HUB}/dubai-authority-approvals/`,
  "/services/authority-approvals/tecom": `${HUB}/dubai-authority-approvals/`,
  "/services/authority-approvals/etisalat": `${HUB}/guides/etisalat-du-noc-dubai/`,
  "/services/authority-approvals/du": `${HUB}/guides/etisalat-du-noc-dubai/`,
  "/services/authority-approvals/empower": `${HUB}/dubai-authority-approvals/`,
  "/services/authority-approvals/emicool": `${HUB}/dubai-authority-approvals/`,
  "/services/authority-approvals/district-cooling": `${HUB}/dubai-authority-approvals/`,
  "/services/ev-solutions/dewa-ev-approval": `${HUB}/services/ev-charger-approval-installation/`,
  "/services/solar-solutions/dewa-solar-approval": `${HUB}/services/dewa-approval-services/`,
  "/services/ev-solutions/ev-charger-installation": "/ev-charger-installation-dubai",
  "/services/ev-solutions/load-upgrade": "/power-upgrade-dubai",
};

export function serviceHref(categorySlug: string, itemSlug: string): string {
  const path = `/services/${categorySlug}/${itemSlug}`;
  return SERVICE_REDIRECTS[path] || path;
}

export const SERVICE_DETAILS: Record<string, ServiceDetail> = {
  "mep-consultancy/electrical-design": {
    meta: "Electrical design in Dubai: load schedules, single-line diagrams, DB schedules and DEWA-ready drawings by a DEWA registered contractor. Call +971 56 596 6254.",
    intro: "We design the electrical installation before anyone buys cable: incoming supply and metering arrangement, main and sub distribution boards, final circuits, earthing and lightning protection where required. Designs are drawn to DEWA requirements from the start, so the same package serves the contractor on site and the authority submission.",
    scope: ["Load schedule and connected-load calculation per unit", "Single-line diagram (SLD) with breaker and cable sizing", "Distribution board schedules and circuit labelling", "Lighting, small power and containment layouts", "Earthing and equipotential bonding design", "DEWA submission drawings and comment responses"],
    note: "Send us the architectural layout and your equipment list; we will confirm the required supply size before design starts, which avoids redesign if DEWA asks for a different metering arrangement.",
  },
  "mep-consultancy/load-calculation": {
    meta: "Electrical load calculation in Dubai for DEWA load increase, new meters and EV chargers: connected load, demand factor and supply sizing. Call +971 56 596 6254.",
    intro: "Most DEWA comments and tripping breakers trace back to a load figure nobody checked. We calculate connected load and maximum demand from your actual equipment, apply the correct diversity, and tell you plainly whether your existing supply is enough or a load increase is needed.",
    scope: ["Equipment-by-equipment connected load schedule", "Demand factor and maximum demand calculation", "Existing supply and main breaker adequacy check", "Load increase requirement and target kW recommendation", "EV charger and HVAC load allowances", "Load schedule formatted for DEWA submission"],
    note: "A load calculation is the first step for load increases, separate meters and workplace EV chargers. If the numbers show spare capacity, we will say so rather than sell an upgrade.",
  },
  "mep-consultancy/shop-drawings": {
    meta: "MEP shop drawings in Dubai: coordinated electrical, HVAC and plumbing layouts, sections and details ready for consultant and authority approval.",
    intro: "Shop drawings turn the design intent into what the site team actually installs: exact routes, levels, sleeves and equipment positions, coordinated so ducts, cable trays and pipes do not fight for the same ceiling void. We produce them from the approved design and update them through consultant comments.",
    scope: ["Coordinated ceiling void layouts (duct, tray, pipe)", "Electrical containment and final circuit routes", "Equipment setting-out with access clearances", "Sections and details at congested crossings", "Sleeve and opening drawings for civil works", "As-built updates at handover"],
    note: "We work from your consultant's design or our own; either way the drawings are checked against the authority-approved layout so site changes do not invalidate the approval.",
  },
  "mep-contracting/electrical-installation": {
    meta: "Electrical installation contractor in Dubai: DBs, cabling, containment, earthing, metering and DEWA inspection support by a DEWA registered team.",
    intro: "Our own electricians install distribution boards, sub-main and final circuit cabling, containment, earthing and metering for shops, warehouses, offices and villas. Work is tested circuit by circuit and left labelled, so the DEWA inspection and your future maintenance start from a known state.",
    scope: ["Main and sub distribution boards, supplied and installed", "Armoured and XLPE cabling with glanding and termination", "Cable tray, trunking and conduit containment", "Earthing, bonding and lightning protection connections", "Separate and sub-metering for multi-unit premises", "Insulation resistance and continuity testing with records"],
    note: "Recent work includes warehouse DB and sub-metering in Al Quoz, shop metering in Liwan and LV panels for a DIP factory. Photos of finished boards are on our projects page.",
  },
  "mep-contracting/fire-alarm": {
    meta: "Fire alarm installation in Dubai: addressable systems, detectors, sounders and Civil Defence (DCD) approval support for fit-outs and warehouses.",
    intro: "We install addressable and conventional fire alarm systems — detectors, manual call points, sounders, interfaces to HVAC and access control — and prepare the drawings Civil Defence expects. Installation and approval are handled by one team, so detector positions on the drawing match the ceiling.",
    scope: ["Addressable fire alarm panels and loop devices", "Smoke, heat and beam detectors to DCD spacing rules", "Manual call points, sounders and flashers", "Interfaces: HVAC shutdown, lift homing, door release", "Fire alarm layout drawings for DCD submission", "Testing, cause-and-effect checks and handover records"],
    note: "For fit-outs, the fire alarm layout should be agreed before ceilings close. Our approvals division, UAE Approval Hub, handles the DCD submission alongside the installation.",
  },
  "mep-contracting/fire-fighting": {
    meta: "Fire fighting systems in Dubai: sprinkler, hose reel and pump installation with Civil Defence approval support for commercial premises.",
    intro: "From hose reels and extinguishers in a shop fit-out to sprinkler networks and fire pumps in a warehouse, we install the fire fighting scope shown on the approved drawings and coordinate it with the fire alarm cause-and-effect. Pipework is pressure-tested before ceilings and racking hide it.",
    scope: ["Sprinkler pipework, heads and zone valves", "Hose reels, landing valves and extinguishers", "Fire pumps, jockey pumps and pump room pipework", "Kitchen hood suppression coordination for restaurants", "Hydrostatic pressure testing with certificates", "DCD inspection preparation and snag closure"],
    note: "Tell us the premises type and area; fire fighting requirements differ sharply between a retail unit, a restaurant kitchen and a high-bay warehouse.",
  },
  "mep-contracting/testing-commissioning": {
    meta: "Electrical testing and commissioning in Dubai: insulation, earthing, breaker and load tests with written records for handover and DEWA inspection.",
    intro: "Testing is where installation quality is proved, not assumed. We test insulation resistance, earth fault loop impedance, RCD operation, breaker settings and phase rotation, then hand over a written record per board and circuit that consultants and DEWA inspectors can follow.",
    scope: ["Insulation resistance and continuity testing", "Earth electrode and loop impedance measurement", "RCD and breaker trip testing, setting verification", "Phase rotation, voltage and load current checks", "Thermographic scan of loaded boards on request", "Signed test sheets per distribution board"],
    note: "If tests reveal faults in existing installations — borrowed neutrals, high earth resistance, overloaded circuits — we report them with photos before quoting remedial work.",
  },
  "mep-contracting/annual-maintenance": {
    meta: "Annual electrical maintenance contracts in Dubai: DB inspection, thermal checks, breaker testing and priority call-outs for buildings and warehouses.",
    intro: "An annual maintenance contract keeps small electrical faults from becoming shutdowns: scheduled board inspections, tightened terminations, thermal checks under load and a priority response when something trips. Suited to warehouses, labour accommodation, retail units and building landlords.",
    scope: ["Scheduled distribution board inspection and cleaning", "Termination torque checks and thermal imaging", "Breaker, RCD and earthing verification", "Emergency lighting and exit sign checks", "Priority call-out for tripping and power loss", "Written condition report after every visit"],
    note: "Contracts are scoped after a first inspection visit, so the price reflects your actual boards and loads rather than a generic per-unit rate.",
  },
  "fit-out-services/office-fit-out": {
    meta: "Office fit-out contractor in Dubai: MEP, lighting, partitions and DM, DCD and DEWA approvals handled by one team. Call +971 56 596 6254.",
    intro: "We fit out offices from shell-and-core or as refurbishments: partitions and ceilings, lighting and small power, AC modifications, data containment and pantry plumbing. Because our approvals division submits to Dubai Municipality, Civil Defence and DEWA, the design is drawn to pass first time.",
    scope: ["Space planning support and authority-ready layouts", "Gypsum partitions, ceilings and glass rooms", "Lighting design, small power and floor boxes", "AC ducting, FCU relocation and fresh air", "Fire alarm and sprinkler modifications to DCD rules", "DM, DCD and DEWA approvals through UAE Approval Hub"],
    note: "Completed offices in Dubai Hills, Oud Metha and Al Barsha are on our projects page. Send your floor plan for a scoped quotation.",
  },
  "fit-out-services/restaurant-fit-out": {
    meta: "Restaurant fit-out in Dubai: kitchen MEP, grease and gas coordination, fire suppression and DM, DCD and DEWA approvals by one team.",
    intro: "Restaurant fit-outs fail on services, not finishes: kitchen extract and make-up air, grease trap drainage, gas pipework, fire suppression and a load calculation that covers every oven and chiller. We build the MEP around the kitchen equipment schedule and manage the approvals in parallel.",
    scope: ["Kitchen equipment load schedule and DEWA supply check", "Extract hood, ducting and make-up air coordination", "Grease trap, drainage and water supply installation", "Fire alarm, suppression and emergency lighting to DCD rules", "Dining area lighting, AC and small power", "DM, DCD and DEWA approvals through UAE Approval Hub"],
    note: "Share your equipment list early; the electrical load and extract route decide whether the unit works at all, before lease money is committed.",
  },
  "fit-out-services/retail-fit-out": {
    meta: "Retail and shop fit-out in Dubai: lighting, signage power, AC and mall, DM, DCD and DEWA approvals for shops and showrooms.",
    intro: "Shop fit-outs run on mall deadlines and landlord rules. We handle the electrical and MEP scope — display lighting, signage supplies, AC modifications, fire alarm interfaces — and prepare the drawings the mall, Dubai Municipality and Civil Defence each require, in the format each expects.",
    scope: ["Display and feature lighting installation", "Signage power supplies and isolators", "AC modifications and condensate drainage", "Fire alarm and sprinkler adjustments for new layouts", "Separate metering where the unit is subdivided", "Mall, DM, DCD and DEWA approval drawings"],
    note: "Our Liwan shop project combined a new distribution board with individual unit metering — typical of subdivided retail where each tenant needs their own DEWA account.",
  },
  "fit-out-services/warehouse-fit-out": {
    meta: "Warehouse fit-out and power upgrades in Dubai and JAFZA: DBs, sub-metering, lighting, fire systems and DEWA and Trakhees approvals.",
    intro: "Warehouse work is mostly power and compliance: incoming supply and metering, distribution to machinery and racking aisles, high-bay lighting, fire alarm and sprinkler coverage, and offices or mezzanines inside the unit. We have delivered metering and DB projects in Al Quoz, DIP and JAFZA.",
    scope: ["Incoming panels, main breakers and DEWA metering", "Sub-metering for multi-tenant warehouse units", "Machinery supplies, isolators and busbar trunking", "High-bay LED lighting and emergency lighting", "Fire alarm and fire fighting installation", "DEWA, Trakhees and JAFZA submissions via UAE Approval Hub"],
    note: "If production cannot stop, we plan changeovers around your shifts and agree shutdown windows before work starts.",
  },
  "ev-solutions/commercial-ev-charging": {
    meta: "Commercial EV charging in Dubai: workplace and car park chargers, load management, DEWA approval and installation by a DEWA registered contractor.",
    intro: "Workplace and car park charging is a load problem first and a charger problem second. We assess spare capacity, design load management so chargers share what the building can give, and install floor-standing or wall-mounted units with metering per user or tenant.",
    scope: ["Site load assessment and charger count planning", "Load management to avoid unnecessary supply upgrades", "Floor-standing fast chargers and AC wall units", "Sub-metering and user billing arrangements", "Cabling, containment and car park civil works", "DEWA EV approval through UAE Approval Hub"],
    note: "Our Sahara Centre installation put floor-standing fast chargers into a mall basement car park. For offices, staff and visitor charging can be metered separately.",
  },
  "ev-solutions/residential-ev-charging": {
    meta: "Home EV charger installation in Dubai villas and apartments: load check, DEWA approval, dedicated circuit and metering. Call +971 56 596 6254.",
    intro: "A home charger needs a dedicated circuit, correct protection and, in apartments, building management permission and a metering arrangement. We check your DB capacity first, then install wall-mounted chargers with isolators and separate metering where the building requires it.",
    scope: ["DB capacity and spare way check before quoting", "Dedicated circuit with RCBO protection", "Wall-mounted charger supply and installation", "Separate energy meter and isolator where required", "Building management NOC support for apartments", "DEWA notification and approval where applicable"],
    note: "In rented villas and apartments the landlord or owners association usually must agree first; our hub guide explains the permission route before you buy a charger.",
  },
  "solar-solutions/solar-pv-design": {
    meta: "Solar PV design in Dubai: rooftop layout, yield estimate, inverter sizing and DEWA Shams Dubai submission drawings by a DEWA registered contractor.",
    intro: "Solar design starts with the roof and the bill: usable area, shading, structural allowance and your daytime consumption decide the system size worth building. We design the array, inverter and protection, and prepare the Shams Dubai submission package for DEWA.",
    scope: ["Roof survey, shading and usable-area assessment", "Array layout and expected yield estimate", "Inverter, protection and earthing design", "Grid connection and metering arrangement", "Shams Dubai submission drawings and forms", "Structural coordination with your consultant"],
    note: "Oversizing beyond daytime consumption rarely pays in Dubai; we size to your load profile and show the numbers before you commit.",
  },
  "solar-solutions/solar-installation": {
    meta: "Solar panel installation in Dubai: rooftop PV mounting, cabling, inverter and DEWA net metering connection by a DEWA registered contractor.",
    intro: "We install rooftop solar PV systems we have designed or approved: mounting structures, modules, DC and AC cabling, inverter and protection, then the DEWA inspection and net metering connection. Workmanship is warranted and generation is verified against the design estimate at handover.",
    scope: ["Mounting structure and module installation", "DC cabling, combiner and surge protection", "Inverter installation and grid protection settings", "AC connection to main board and metering", "DEWA inspection and Shams Dubai energisation support", "Generation monitoring setup and handover training"],
    note: "A Jumeirah villa system we delivered is on our projects page. Send a recent DEWA bill and roof photos for a first sizing estimate.",
  },
};
