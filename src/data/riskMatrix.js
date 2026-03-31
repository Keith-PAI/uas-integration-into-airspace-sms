// 5x5 Risk Matrix: Severity (columns) x Likelihood (rows)
// Severity: 1=Minimal, 2=Minor, 3=Major, 4=Hazardous, 5=Catastrophic
// Likelihood: A=Frequent, B=Probable, C=Remote, D=Extremely Remote, E=Extremely Improbable

export const severityLabels = ['Minimal', 'Minor', 'Major', 'Hazardous', 'Catastrophic'];
export const likelihoodLabels = ['Frequent', 'Probable', 'Remote', 'Extremely Remote', 'Extremely Improbable'];

// Risk level: 1=Low (green), 2=Medium (yellow), 3=High (amber), 4=Unacceptable (red)
function riskLevel(likelihood, severity) {
  const sum = likelihood + severity;
  if (sum <= 3) return 1;
  if (sum <= 5) return 2;
  if (sum <= 7) return 3;
  return 4;
}

// Build base 5x5 matrix
function buildBaseMatrix() {
  const matrix = [];
  for (let l = 0; l < 5; l++) {
    const row = [];
    for (let s = 0; s < 5; s++) {
      row.push(riskLevel(l, s));
    }
    matrix.push(row);
  }
  return matrix;
}

// Hazard placements per scenario — [likelihoodIndex, severityIndex]
// Each entry: { name, position: [row, col] }
export const scenarios = {
  survey: {
    label: 'Survey Drone (Part 107)',
    description: 'Mapping, inspection, and aerial survey operations under Part 107 VLOS rules.',
    hazards: [
      { name: 'Rogue Incursion', position: [2, 2] },
      { name: 'BVLOS Conflict', position: [3, 3] },
      { name: 'Payload Drop', position: [3, 1] },
      { name: 'Mixed-Equipage', position: [2, 3] },
      { name: 'RID Spoofing', position: [4, 1] },
      { name: 'C-UAS Interference', position: [4, 2] },
      { name: 'Autonomous Behavior', position: [3, 2] }
    ]
  },
  military_cuas: {
    label: 'Military C-UAS Operations',
    description: 'Counter-drone defense systems operating near civilian airspace.',
    hazards: [
      { name: 'C-UAS Interference', position: [1, 4] },
      { name: 'GPS Degradation', position: [1, 3] },
      { name: 'Rogue Incursion', position: [0, 3] },
      { name: 'Mixed-Equipage', position: [1, 3] },
      { name: 'Autonomous Behavior', position: [2, 4] },
      { name: 'BVLOS Conflict', position: [2, 3] },
      { name: 'Payload Drop', position: [3, 2] }
    ]
  },
  delivery: {
    label: 'Delivery UAS',
    description: 'Package delivery drones operating BVLOS in urban/suburban environments.',
    hazards: [
      { name: 'BVLOS Conflict', position: [0, 3] },
      { name: 'Payload Drop', position: [1, 3] },
      { name: 'Autonomous Behavior', position: [1, 2] },
      { name: 'Mixed-Equipage', position: [1, 3] },
      { name: 'Rogue Incursion', position: [2, 2] },
      { name: 'RID Spoofing', position: [2, 2] },
      { name: 'C-UAS Interference', position: [3, 3] }
    ]
  },
  inspection: {
    label: 'Inspection UAS',
    description: 'Infrastructure inspection drones operating near critical facilities, power lines, and structures.',
    hazards: [
      { name: 'Rogue Incursion', position: [2, 2] },
      { name: 'Mixed-Equipage', position: [2, 2] },
      { name: 'Payload Drop', position: [2, 2] },
      { name: 'BVLOS Conflict', position: [1, 3] },
      { name: 'C-UAS Interference', position: [3, 2] },
      { name: 'Autonomous Behavior', position: [2, 3] },
      { name: 'RID Spoofing', position: [3, 1] }
    ]
  }
};

export const riskColors = {
  1: { bg: '#166534', label: 'Low' },
  2: { bg: '#a16207', label: 'Medium' },
  3: { bg: '#c2410c', label: 'High' },
  4: { bg: '#991b1b', label: 'Unacceptable' }
};

export { buildBaseMatrix };
