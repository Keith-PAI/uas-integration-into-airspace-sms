export const glossaryTerms = {
  'UTM': 'UAS Traffic Management — a cooperative traffic management system for low-altitude drone operations, designed to complement traditional ATC.',
  'BVLOS': 'Beyond Visual Line of Sight — UAS operations where the remote pilot cannot maintain direct visual contact with the drone, requiring detect-and-avoid systems.',
  'C-UAS': 'Counter-Unmanned Aircraft Systems — technologies and methods used to detect, track, identify, and/or neutralize unauthorized drones.',
  'Remote ID': 'A digital identification system requiring drones to broadcast identification, location, and altitude data in real time during flight (14 CFR Part 89).',
  'RID': 'Remote Identification — shorthand for Remote ID. See Remote ID.',
  'LAANC': 'Low Altitude Authorization and Notification Capability — FAA\'s automated system for processing UAS airspace authorizations in near-real-time.',
  'PPK': 'Post-Processed Kinematic — a GNSS correction technique used in UAS survey operations to achieve centimeter-level positional accuracy after flight.',
  'GCP': 'Ground Control Point — a precisely surveyed location on the ground used to georeference aerial imagery and improve positional accuracy of UAS-collected data.',
  'Mixed-Equipage': 'Airspace shared by aircraft with different capabilities, equipment levels, and performance characteristics — e.g., small UAS and commercial jets.',
  'Geofencing': 'A virtual boundary system that prevents or restricts UAS from entering designated airspace areas, typically using GPS coordinates.',
  'DAA': 'Detect and Avoid — technology enabling UAS to detect nearby traffic and autonomously maneuver to maintain safe separation, replacing the see-and-avoid principle.',
  'VLOS': 'Visual Line of Sight — UAS operations where the remote pilot maintains continuous unaided visual contact with the drone.',
  'Part 107': 'The FAA regulation (14 CFR Part 107) governing small UAS operations for non-recreational purposes, including pilot certification and operational rules.',
  'SMS': 'Safety Management System — a formal, top-down, organization-wide approach to managing safety risk and assuring the effectiveness of safety controls (14 CFR Part 5).',
  'FOD': 'Foreign Object Debris/Damage — any object in an inappropriate location in the airport environment that has the potential to damage aircraft or injure personnel.',
  'GNSS': 'Global Navigation Satellite System — satellite-based navigation systems (GPS, GLONASS, Galileo) used for positioning; vulnerable to jamming and spoofing.',
};

// List of terms to highlight inline throughout the app
export const highlightTerms = Object.keys(glossaryTerms);
