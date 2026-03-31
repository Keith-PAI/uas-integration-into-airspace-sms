export const hazards = [
  {
    id: 'rogue-incursion',
    title: 'Rogue UAS Incursion',
    what: 'Unauthorized or unidentified drones entering controlled airspace, airport surfaces, or active flight paths without clearance or coordination.',
    whyMissed: 'Legacy SMS frameworks assume all traffic is cooperative and ATC-managed. Part 5 hazard identification processes were built around manned aircraft deviations — not uncooperative, often undetectable small UAS.',
    recommendation: 'Add a dedicated hazard category for unauthorized UAS activity. Establish detection and reporting procedures, coordinate with local law enforcement and FAA UAS response protocols, and integrate rogue UAS scenarios into tabletop exercises.'
  },
  {
    id: 'cuas-interference',
    title: 'C-UAS System Interference',
    what: 'Counter-drone systems (GPS jammers, RF spoofers, directed energy, kinetic interceptors) deployed near airports or in shared airspace that can degrade navigation signals, disrupt communications, or create secondary hazards for manned aircraft.',
    whyMissed: 'SMS frameworks predate the C-UAS industry entirely. No legacy hazard category accounts for friendly-fire-type interference from defensive systems — especially GPS/GNSS degradation that affects all aircraft, not just the target drone.',
    recommendation: 'Establish C-UAS interference as a distinct hazard category. Require coordination protocols with any C-UAS operator near your airspace. Monitor NOTAMs and TFRs related to C-UAS testing. Add GPS/GNSS degradation scenarios to your risk register.'
  },
  {
    id: 'bvlos-conflicts',
    title: 'BVLOS Corridor Conflicts',
    what: 'Beyond Visual Line of Sight drone operations sharing airspace corridors with manned traffic, where the remote pilot cannot visually detect and avoid other aircraft.',
    whyMissed: 'Part 5 SMS assumes see-and-avoid as a primary separation method. BVLOS operations eliminate this, but most SMS programs haven\'t added detect-and-avoid (DAA) system monitoring or BVLOS-specific risk mitigations.',
    recommendation: 'Map BVLOS corridors in your operational area. Assess DAA system reliability as a safety control. Add BVLOS conflict scenarios to your safety risk management process. Coordinate with UTM service suppliers operating in your area.'
  },
  {
    id: 'autonomous-behavior',
    title: 'Autonomous UAS Behavior',
    what: 'AI-driven or fully autonomous drones that make real-time flight decisions without direct human control — including autonomous detect-and-avoid, dynamic re-routing, and mission-adaptive behavior.',
    whyMissed: 'SMS risk assessments assume human decision-making in the loop. Autonomous UAS introduce unpredictable maneuvering that can\'t be anticipated using traditional pilot behavior models or ATC expectations.',
    recommendation: 'Create a hazard sub-category for autonomous/AI-driven UAS behavior. Require documentation of autonomy levels (ALFUS or equivalent) for UAS operating in your airspace. Develop risk controls specific to machine decision-making failures.'
  },
  {
    id: 'mixed-equipage',
    title: 'Mixed-Equipage Wake/Proximity Conflicts',
    what: 'Separation and wake turbulence risks when small UAS operate near manned aircraft of vastly different size, speed, and performance characteristics.',
    whyMissed: 'Wake turbulence categories and separation standards were designed for manned aircraft weight classes. Small UAS are extremely vulnerable to wake effects but aren\'t addressed in standard separation minima.',
    recommendation: 'Assess wake turbulence exposure for UAS operations near your facility. Add mixed-equipage proximity events to your voluntary safety reporting program. Track near-miss events involving size/speed differential conflicts.'
  },
  {
    id: 'payload-drop',
    title: 'Payload Drop Hazards',
    what: 'Risks from UAS releasing payloads — intentional (delivery, agricultural spray, survey markers) or unintentional (mechanical failure, battery ejection) — over populated areas, airport surfaces, or active movement areas.',
    whyMissed: 'Legacy SMS never considered airborne payload release as a routine hazard category. Foreign object debris (FOD) programs address ground-level objects, not objects falling from overhead UAS operations.',
    recommendation: 'Expand FOD and ground safety programs to include overhead UAS payload risks. Require payload security documentation for UAS operators in your airspace. Add payload drop scenarios to emergency response planning.'
  },
  {
    id: 'rid-spoofing',
    title: 'Remote ID Spoofing',
    what: 'Falsification or manipulation of Remote ID broadcasts (Part 89), causing a UAS to appear as a different operator, aircraft type, or location — undermining identification and accountability.',
    whyMissed: 'Remote ID is a new requirement (effective 2024). Most SMS programs haven\'t integrated RID verification into their safety assurance processes, and few have procedures for detecting or responding to spoofed RID signals.',
    recommendation: 'Include Remote ID verification in your safety assurance monitoring. Develop procedures for RID anomaly detection and reporting. Coordinate with FAA on RID enforcement actions in your area. Add RID spoofing to your hazard register.'
  }
];
