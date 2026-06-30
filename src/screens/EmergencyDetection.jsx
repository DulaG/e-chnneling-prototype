import { Link } from 'react-router-dom';
import { AlertTriangle, Phone, MapPin, Navigation } from 'lucide-react';
import './EmergencyDetection.css';

export default function EmergencyDetection() {
  return (
    <div className="emergency-screen animate-fade-in">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        
        <div className="emergency-panel glass-panel">
          <div className="emergency-header">
            <AlertTriangle size={32} color="white" />
            <h1 style={{ color: 'white', margin: 0 }}>Emergency Detected</h1>
          </div>
          
          <div className="emergency-content">
            <div className="chat-transcript">
              <div className="msg user-msg">
                "I have severe chest pain and cannot breathe."
              </div>
              <div className="msg ai-msg-urgent">
                "This may require immediate medical attention. Please contact emergency services (1990) or visit the nearest hospital."
              </div>
            </div>

            <button className="btn-emergency" style={{ width: '100%', padding: '1.25rem', fontSize: '1.25rem', marginBottom: '2rem' }}>
              <Phone size={24} /> Call Suwaseriya Ambulance (1990)
            </button>

            <h3 style={{ marginBottom: '1rem', color: 'var(--primary)' }}>Nearest Hospitals</h3>
            <div className="hospital-list">
              <div className="hospital-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1.125rem' }}>National Hospital of Sri Lanka</h4>
                  <span className="badge badge-primary">2.4 km away</span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={14} /> Regent St, Colombo 08
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>
                    <Navigation size={16} /> Get Directions
                  </button>
                  <button className="btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>
                    <Phone size={16} /> Call ER
                  </button>
                </div>
              </div>

              <div className="hospital-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h4 style={{ margin: 0, fontSize: '1.125rem' }}>Asiri Surgical Hospital</h4>
                  <span className="badge badge-primary">3.1 km away</span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <MapPin size={14} /> Kirimandala Mawatha, Colombo 05
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button className="btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>
                    <Navigation size={16} /> Get Directions
                  </button>
                  <button className="btn-secondary" style={{ flex: 1, padding: '0.5rem' }}>
                    <Phone size={16} /> Call ER
                  </button>
                </div>
              </div>
            </div>
            
          </div>
        </div>

      </div>
    </div>
  );
}
