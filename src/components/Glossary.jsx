import { glossaryTerms } from '../data/glossary';
import '../styles/Glossary.css';

export default function Glossary() {
  const sortedTerms = Object.entries(glossaryTerms).sort(([a], [b]) => a.localeCompare(b));

  return (
    <section id="glossary" className="glossary-section">
      <h2 className="section-title">Glossary</h2>
      <p className="section-desc">
        Key terms used throughout this guide.
      </p>

      <div className="glossary-grid">
        {sortedTerms.map(([term, definition]) => (
          <div key={term} className="glossary-item">
            <dt className="glossary-term">{term}</dt>
            <dd className="glossary-def">{definition}</dd>
          </div>
        ))}
      </div>
    </section>
  );
}
