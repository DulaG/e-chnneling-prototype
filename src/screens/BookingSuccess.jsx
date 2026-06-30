import { Link } from 'react-router-dom';
import { Check, CalendarPlus, Download, MessageCircle, Phone, ArrowRight } from 'lucide-react';
import './BookingSuccess.css';

export default function BookingSuccess() {
  return (
    <div className="success-screen animate-fade-in">
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', display: 'flex', justifyContent: 'center' }}>
        
        <div className="success-card glass-panel" style={{ maxWidth: '600px', width: '100%', padding: '3rem', textAlign: 'center' }}>
          
          <div className="success-animation">
            <div className="success-circle">
              <Check size={48} color="white" />
            </div>
            <div className="pulse-rings">
              <div className="pulse-ring r1"></div>
              <div className="pulse-ring r2"></div>
            </div>
          </div>
          
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Booking Confirmed</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', marginBottom: '2.5rem' }}>
            Your appointment has been successfully scheduled.
          </p>

          <div className="booking-details" style={{ textAlign: 'left', background: 'var(--background)', borderRadius: 'var(--radius-lg)', padding: '2rem', marginBottom: '2.5rem' }}>
            <div className="detail-row">
              <span className="detail-label">Reference Number</span>
              <span className="detail-value reference" style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '2px' }}>MV-8492</span>
            </div>
            <div className="divider"></div>
            <div className="detail-row">
              <span className="detail-label">Doctor</span>
              <span className="detail-value">Dr. Sarah Perera</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Hospital</span>
              <span className="detail-value">Lanka Hospitals, Colombo 05</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Date & Time</span>
              <span className="detail-value">Tue, Oct 13 at 10:30 AM</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Patient</span>
              <span className="detail-value">Kamal Perera</span>
            </div>
          </div>

          <div className="action-buttons" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
            <button className="btn-secondary" style={{ padding: '0.75rem' }}>
              <CalendarPlus size={18} /> Add to Calendar
            </button>
            <button className="btn-secondary" style={{ padding: '0.75rem' }}>
              <Download size={18} /> Download PDF
            </button>
            <button className="btn-secondary" style={{ padding: '0.75rem', color: '#25D366', borderColor: '#25D366' }}>
              <MessageCircle size={18} /> Share via WhatsApp
            </button>
            <button className="btn-secondary" style={{ padding: '0.75rem' }}>
              <Phone size={18} /> Call Hospital
            </button>
          </div>

          <Link to="/dashboard" className="btn-primary" style={{ width: '100%' }}>
            Go to Patient Dashboard <ArrowRight size={18} />
          </Link>
          
        </div>
      </div>
    </div>
  );
}
