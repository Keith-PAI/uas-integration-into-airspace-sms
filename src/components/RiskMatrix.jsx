import { useState } from 'react';
import { scenarios, severityLabels, likelihoodLabels, buildBaseMatrix, riskColors } from '../data/riskMatrix';
import '../styles/RiskMatrix.css';

export default function RiskMatrix() {
  const [selectedScenario, setSelectedScenario] = useState('survey');
  const scenario = scenarios[selectedScenario];
  const matrix = buildBaseMatrix();

  // Build a lookup of hazard placements for the selected scenario
  const placementMap = {};
  scenario.hazards.forEach((h) => {
    const key = `${h.position[0]}-${h.position[1]}`;
    if (!placementMap[key]) placementMap[key] = [];
    placementMap[key].push(h.name);
  });

  return (
    <section id="matrix" className="matrix-section">
      <h2 className="section-title">Interactive Risk Matrix</h2>
      <p className="section-desc">
        Select a UAS scenario type to see pre-assessed hazard ratings on a standard 5×5 severity/likelihood matrix.
      </p>

      <div className="matrix-controls">
        <label htmlFor="scenario-select" className="matrix-label">UAS Scenario Type:</label>
        <select
          id="scenario-select"
          className="matrix-select"
          value={selectedScenario}
          onChange={(e) => setSelectedScenario(e.target.value)}
        >
          {Object.entries(scenarios).map(([key, val]) => (
            <option key={key} value={key}>{val.label}</option>
          ))}
        </select>
      </div>

      <p className="matrix-scenario-desc">{scenario.description}</p>

      <div className="matrix-wrapper">
        <div className="matrix-y-label">
          <span>← Likelihood</span>
        </div>
        <div className="matrix-container">
          <table className="risk-matrix-table">
            <thead>
              <tr>
                <th className="matrix-corner"></th>
                {severityLabels.map((s, i) => (
                  <th key={i} className="matrix-header-cell">{s}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {likelihoodLabels.map((l, li) => (
                <tr key={li}>
                  <th className="matrix-row-header">{l}</th>
                  {severityLabels.map((_, si) => {
                    const level = matrix[li][si];
                    const color = riskColors[level];
                    const key = `${li}-${si}`;
                    const hazardsHere = placementMap[key] || [];
                    return (
                      <td
                        key={si}
                        className="matrix-cell"
                        style={{ backgroundColor: color.bg }}
                        title={color.label}
                      >
                        <span className="matrix-risk-label">{color.label}</span>
                        {hazardsHere.map((name, idx) => (
                          <span key={idx} className="matrix-hazard-marker" title={name}>
                            {name}
                          </span>
                        ))}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
          <div className="matrix-x-label">Severity →</div>
        </div>
      </div>

      <div className="matrix-legend">
        {Object.entries(riskColors).map(([level, color]) => (
          <div key={level} className="legend-item">
            <span className="legend-swatch" style={{ backgroundColor: color.bg }}></span>
            <span className="legend-text">{color.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
