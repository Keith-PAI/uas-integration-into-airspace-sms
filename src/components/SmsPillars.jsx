import { useState } from 'react';
import { smsPillars } from '../data/smsPillars';
import '../styles/SmsPillars.css';

export default function SmsPillars() {
  const [activeTab, setActiveTab] = useState('policy');

  const activePillar = smsPillars.find((p) => p.id === activeTab);

  return (
    <section id="pillars" className="pillars-section">
      <h2 className="section-title">SMS Pillars — Reframed for UAS</h2>
      <p className="section-desc">
        The four pillars of Safety Management Systems under 14 CFR Part 5, each reexamined through the lens of UAS integration.
      </p>

      <div className="pillar-tabs">
        {smsPillars.map((pillar) => (
          <button
            key={pillar.id}
            className={`pillar-tab ${activeTab === pillar.id ? 'pillar-tab--active' : ''}`}
            onClick={() => setActiveTab(pillar.id)}
          >
            <span className="pillar-tab-icon">{pillar.icon}</span>
            <span className="pillar-tab-label">{pillar.title}</span>
          </button>
        ))}
      </div>

      {activePillar && (
        <div className="pillar-content">
          <div className="pillar-header">
            <h3 className="pillar-title">
              <span className="pillar-icon">{activePillar.icon}</span>
              {activePillar.title}
            </h3>
            <p className="pillar-subtitle">{activePillar.subtitle}</p>
          </div>

          <p className="pillar-overview">{activePillar.content.overview}</p>

          <div className="pillar-sections">
            {activePillar.content.sections.map((section, i) => (
              <div key={i} className="pillar-section-card">
                <h4 className="pillar-section-title">{section.title}</h4>
                <p className="pillar-section-text">{section.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
