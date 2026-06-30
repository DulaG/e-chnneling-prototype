import { Link } from 'react-router-dom';
import { PhoneCall, PlayCircle, CheckCircle2, Clock, Users } from 'lucide-react';
import './LandingPage.css';

export default function LandingPage() {
  return (
    <div className="landing-page animate-fade-in">
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '6rem' }}>
        
        <div className="grid-2" style={{ alignItems: 'center', gap: '4rem' }}>
          {/* Left Column: Text & CTA */}
          <div className="hero-content">
            <div className="badge badge-primary" style={{ marginBottom: '1.5rem' }}>
              <span className="pulsing-dot"></span>
              Your AI Healthcare Receptionist
            </div>
            
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem', letterSpacing: '-1px', color: 'var(--primary)' }}>
              Book Doctor Appointments Through <span className="gradient-text">Natural Conversation</span>
            </h1>
            
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '90%' }}>
              Speak naturally and our AI agent will find doctors, compare hospitals, recommend specialists, and book appointments instantly.
            </p>
            
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/agent" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                <PhoneCall size={20} />
                Start Voice Consultation
              </Link>
              <button className="btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                <PlayCircle size={20} />
                Watch Live Demo
              </button>
            </div>
            
            <div className="stats-container" style={{ display: 'flex', gap: '2rem', marginTop: '4rem' }}>
              <div className="stat-item">
                <div className="stat-icon"><Users size={24} color="var(--primary)" /></div>
                <div>
                  <div className="stat-value">50,000+</div>
                  <div className="stat-label">Appointments Booked</div>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon"><CheckCircle2 size={24} color="var(--success)" /></div>
                <div>
                  <div className="stat-value">98%</div>
                  <div className="stat-label">Call Resolution Rate</div>
                </div>
              </div>
              <div className="stat-item">
                <div className="stat-icon"><Clock size={24} color="var(--warning)" /></div>
                <div>
                  <div className="stat-value">24/7</div>
                  <div className="stat-label">Availability</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Column: Visuals */}
          <div className="hero-visuals">
            {/* AI Voice Orb */}
            <div className="orb-container">
              <div className="orb-ring ring-1"></div>
              <div className="orb-ring ring-2"></div>
              <div className="orb-ring ring-3"></div>
              <div className="ai-orb"></div>
            </div>
            
            {/* Conversation Preview */}
            <div className="conversation-preview glass-panel">
              <div className="message user-message animate-message-1">
                <div className="message-avatar user-avatar">P</div>
                <div className="message-bubble">
                  "I need a dermatologist tomorrow."
                </div>
              </div>
              
              <div className="message ai-message animate-message-2">
                <div className="message-avatar ai-avatar">AI</div>
                <div className="message-bubble">
                  "I found 5 specialists available. Would you prefer Colombo or Kandy?"
                </div>
              </div>
            </div>
            
          </div>
        </div>
        
      </div>
    </div>
  );
}
