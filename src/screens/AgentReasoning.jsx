import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BrainCircuit, Search, Database, Stethoscope, Clock, CheckCircle2, ChevronRight } from 'lucide-react';
import './AgentReasoning.css';

const reasoningSteps = [
  { id: 1, title: 'Understanding Intent', desc: 'Analyzed voice input: "I need a heart specialist tomorrow."', icon: <BrainCircuit size={20} /> },
  { id: 2, title: 'Detecting Symptoms', desc: 'No specific symptoms mentioned. Focus on specialty.', icon: <Search size={20} /> },
  { id: 3, title: 'Identifying Specialist', desc: 'Mapped "heart specialist" to "Cardiologist".', icon: <Stethoscope size={20} /> },
  { id: 4, title: 'Searching Doctors', desc: 'Querying database for Cardiologists in Colombo.', icon: <Database size={20} /> },
  { id: 5, title: 'Comparing Availability', desc: 'Found 4 doctors with available slots for tomorrow.', icon: <Clock size={20} /> },
  { id: 6, title: 'Generating Response', desc: 'Synthesizing voice response with options.', icon: <CheckCircle2 size={20} /> }
];

export default function AgentReasoning() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => {
        if (prev < reasoningSteps.length) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="reasoning-screen animate-fade-in">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '6rem' }}>
        
        <div className="reasoning-header">
          <div className="badge badge-warning" style={{ marginBottom: '1rem' }}>
            <span className="pulsing-dot" style={{ backgroundColor: 'var(--warning)' }}></span>
            Live Agent Processing
          </div>
          <h1 style={{ fontSize: '2.5rem' }}>AI Reasoning View</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
            Real-time visualization of the autonomous agent's decision-making process.
          </p>
        </div>

        <div className="reasoning-layout grid-2" style={{ marginTop: '3rem', gap: '4rem' }}>
          
          {/* Left: Timeline */}
          <div className="timeline-container">
            {reasoningSteps.map((step, index) => {
              const isPast = index < activeStep;
              const isActive = index === activeStep;
              const isFuture = index > activeStep;
              
              let statusClass = '';
              if (isPast) statusClass = 'step-past';
              if (isActive) statusClass = 'step-active';
              if (isFuture) statusClass = 'step-future';

              return (
                <div key={step.id} className={`timeline-step ${statusClass}`}>
                  <div className="step-connector"></div>
                  <div className="step-icon-wrapper">
                    {step.icon}
                  </div>
                  <div className="step-content glass-panel">
                    <h3 className="step-title">{step.title}</h3>
                    <p className="step-desc">{step.desc}</p>
                    
                    {isActive && (
                      <div className="processing-bar">
                        <div className="processing-bar-fill"></div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
          
          {/* Right: Data View */}
          <div className="data-view-container">
            <div className="card data-card" style={{ position: 'sticky', top: '100px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem' }}>Internal State</h3>
                <span className="badge badge-primary">JSON View</span>
              </div>
              
              <pre className="json-viewer" style={{ fontSize: '0.875rem', overflowX: 'auto', color: '#E2E8F0', background: '#1A202C', padding: '1.5rem', borderRadius: '0.5rem', fontFamily: 'monospace' }}>
{`{
  "sessionId": "ses_8f92j1kx",
  "intent": {
    "type": "book_appointment",
    "confidence": ${activeStep > 0 ? '0.98' : 'null'}
  },
  "entities": {
    "specialty": ${activeStep > 2 ? '"Cardiologist"' : 'null'},
    "date": ${activeStep > 0 ? '"tomorrow"' : 'null'},
    "location": ${activeStep > 3 ? '"Colombo"' : 'null'}
  },
  "results": {
    "doctorsFound": ${activeStep > 4 ? '4' : '0'}
  },
  "status": "${activeStep >= reasoningSteps.length ? 'complete' : 'processing'}"
}`}
              </pre>
              
              {activeStep >= reasoningSteps.length && (
                <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
                  <Link to="/doctors" className="btn-primary" style={{ width: '100%' }}>
                    Proceed to Recommendations <ChevronRight size={18} />
                  </Link>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
