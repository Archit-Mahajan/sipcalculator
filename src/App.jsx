import React, { useState } from 'react';
import Calculator from './components/Calculator';

function App() {
  const [activeTab, setActiveTab] = useState('sip');

  return (
    <div className="container">
      <header className="app-header">
        <h1 className="app-title">SIP & Lumpsum Calculator</h1>
        <p className="app-subtitle">Estimate your mutual fund returns</p>
      </header>

      <main className="card">
        <div className="tabs" role="tablist">
          <button
            role="tab"
            aria-selected={activeTab === 'sip'}
            className={`tab ${activeTab === 'sip' ? 'active' : ''}`}
            onClick={() => setActiveTab('sip')}
          >
            Monthly SIP
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'lumpsum'}
            className={`tab ${activeTab === 'lumpsum' ? 'active' : ''}`}
            onClick={() => setActiveTab('lumpsum')}
          >
            Lumpsum
          </button>
        </div>

        <Calculator mode={activeTab} />
      </main>

      <footer className="app-footer">
        <p>
          Archit Mahajan • <a href="mailto:archit.maha@gmail.com" className="footer-link">archit.maha@gmail.com</a>
        </p>
        <a 
          href="https://digitalheroesco.com" 
          target="_blank" 
          rel="noopener noreferrer"
          className="digital-heroes-btn"
        >
          Built for Digital Heroes
        </a>
      </footer>
    </div>
  );
}

export default App;
