import { useState } from 'react';
import { checklistItems } from '../data/checklist';
import '../styles/Checklist.css';

export default function Checklist() {
  const [checked, setChecked] = useState({});

  const toggleItem = (id) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const addressedCount = Object.values(checked).filter(Boolean).length;

  return (
    <section id="checklist" className="checklist-section">
      <h2 className="section-title">SMS Gap Checklist</h2>
      <p className="section-desc">
        Assess your organization&apos;s readiness for UAS integration. Check each item your SMS currently addresses.
      </p>

      <div className="checklist-counter">
        <span className="counter-number">{addressedCount}</span>
        <span className="counter-label"> of {checklistItems.length} addressed</span>
        <div className="counter-bar">
          <div
            className="counter-fill"
            style={{ width: `${(addressedCount / checklistItems.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="checklist-list">
        {checklistItems.map((item) => (
          <label
            key={item.id}
            className={`checklist-item ${checked[item.id] ? 'checklist-item--checked' : ''}`}
          >
            <input
              type="checkbox"
              checked={!!checked[item.id]}
              onChange={() => toggleItem(item.id)}
              className="checklist-checkbox"
            />
            <span className="checklist-number">{item.id}.</span>
            <span className="checklist-text">{item.text}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
