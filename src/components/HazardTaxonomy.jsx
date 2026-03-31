import { useState } from 'react';
import { hazards } from '../data/hazards';
import '../styles/HazardTaxonomy.css';

function HazardCard({ hazard }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`hazard-card ${flipped ? 'hazard-card--flipped' : ''}`}
      onClick={() => setFlipped(!flipped)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(!flipped); }}}
      aria-label={`${hazard.title} - click to ${flipped ? 'see description' : 'see SMS recommendation'}`}
    >
      <div className="hazard-card-inner">
        <div className="hazard-card-front">
          <h4 className="hazard-card-title">{hazard.title}</h4>
          <div className="hazard-card-section">
            <span className="hazard-label">What It Is</span>
            <p>{hazard.what}</p>
          </div>
          <div className="hazard-card-section">
            <span className="hazard-label hazard-label--warning">Why Legacy SMS Misses It</span>
            <p>{hazard.whyMissed}</p>
          </div>
          <span className="hazard-flip-hint">Click for SMS recommendation →</span>
        </div>
        <div className="hazard-card-back">
          <h4 className="hazard-card-title">{hazard.title}</h4>
          <div className="hazard-card-section">
            <span className="hazard-label hazard-label--rec">Recommended SMS Addition</span>
            <p>{hazard.recommendation}</p>
          </div>
          <span className="hazard-flip-hint">← Click to flip back</span>
        </div>
      </div>
    </div>
  );
}

export default function HazardTaxonomy() {
  return (
    <section id="hazards" className="hazards-section">
      <h2 className="section-title">UAS Hazard Taxonomy</h2>
      <p className="section-desc">
        Seven hazard categories introduced by UAS operations that most legacy SMS programs don&apos;t address.
        Click any card to see the recommended SMS addition.
      </p>
      <div className="hazards-grid">
        {hazards.map((hazard) => (
          <HazardCard key={hazard.id} hazard={hazard} />
        ))}
      </div>
    </section>
  );
}
