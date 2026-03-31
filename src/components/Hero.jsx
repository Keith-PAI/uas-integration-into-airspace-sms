import { newsCards } from '../data/newsCards';
import '../styles/Hero.css';

export default function Hero() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          UAS Integration into Airspace SMS
          <span className="hero-title-sub">A Quick Reference Guide</span>
        </h1>
        <p className="hero-subtitle">
          How drone proliferation is creating hazard categories your legacy SMS may not address
        </p>
        <button className="btn-primary" onClick={handlePrint}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download PDF
        </button>
      </div>

      <div className="news-section">
        <h2 className="news-heading">Why This Matters Now</h2>
        <div className="news-grid">
          {newsCards.map((card) => (
            <div key={card.id} className="news-card">
              <span className="news-tag">{card.tag}</span>
              <h3 className="news-card-title">{card.title}</h3>
              <p className="news-card-desc">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
