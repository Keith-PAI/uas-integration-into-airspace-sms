import { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Hero from './components/Hero';
import SmsPillars from './components/SmsPillars';
import HazardTaxonomy from './components/HazardTaxonomy';
import RiskMatrix from './components/RiskMatrix';
import Checklist from './components/Checklist';
import RegulatoryReference from './components/RegulatoryReference';
import Glossary from './components/Glossary';
import Footer from './components/Footer';
import './styles/global.css';

function App() {
  // iframe auto-resize for Squarespace embed
  useEffect(() => {
    const sendHeight = () => {
      window.parent.postMessage(
        { type: 'resize', height: document.body.scrollHeight },
        '*'
      );
    };
    sendHeight();
    window.addEventListener('resize', sendHeight);
    const observer = new ResizeObserver(sendHeight);
    observer.observe(document.body);
    return () => {
      window.removeEventListener('resize', sendHeight);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Hero />
        <SmsPillars />
        <HazardTaxonomy />
        <RiskMatrix />
        <Checklist />
        <RegulatoryReference />
        <Glossary />
        <Footer />
      </main>
    </div>
  );
}

export default App;
