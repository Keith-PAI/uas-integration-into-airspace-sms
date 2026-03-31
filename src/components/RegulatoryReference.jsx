import { useState } from 'react';
import { regulations } from '../data/regulations';
import '../styles/RegulatoryReference.css';

export default function RegulatoryReference() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="regulations" className="regulations-section">
      <h2 className="section-title">Regulatory Quick Reference</h2>
      <p className="section-desc">
        Key regulations and frameworks governing UAS operations and SMS requirements.
      </p>

      <div className="regulations-list">
        {regulations.map((reg) => (
          <div key={reg.id} className={`reg-item ${openId === reg.id ? 'reg-item--open' : ''}`}>
            <button
              className="reg-header"
              onClick={() => toggle(reg.id)}
              aria-expanded={openId === reg.id}
            >
              <span className="reg-title">{reg.title}</span>
              <span className="reg-chevron">{openId === reg.id ? '−' : '+'}</span>
            </button>
            {openId === reg.id && (
              <div className="reg-body">
                <p className="reg-summary">{reg.summary}</p>
                <p className="reg-citation">{reg.citation}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
