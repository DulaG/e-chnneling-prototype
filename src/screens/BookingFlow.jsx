import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, Calendar, Clock, User, FileText, ShieldCheck, ChevronRight, ChevronLeft } from 'lucide-react';
import './BookingFlow.css';

const steps = [
  { id: 1, title: 'Doctor', icon: <User size={18} /> },
  { id: 2, title: 'Date', icon: <Calendar size={18} /> },
  { id: 3, title: 'Time', icon: <Clock size={18} /> },
  { id: 4, title: 'Patient', icon: <FileText size={18} /> },
  { id: 5, title: 'Review', icon: <ShieldCheck size={18} /> }
];

export default function BookingFlow() {
  const [currentStep, setCurrentStep] = useState(2); // Start at Date for demo, assuming doctor selected
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < 5) setCurrentStep(c => c + 1);
    else navigate('/success');
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(c => c - 1);
  };

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>Book Appointment</h1>
        <p style={{ color: 'var(--text-muted)' }}>Complete your booking in a few simple steps.</p>
      </div>

      {/* Progress Tracker */}
      <div className="progress-tracker">
        {steps.map((step, index) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          
          return (
            <div key={step.id} className={`tracker-step ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}>
              <div className="tracker-icon">
                {isCompleted ? <Check size={18} /> : step.icon}
              </div>
              <span className="tracker-title">{step.title}</span>
              {index < steps.length - 1 && <div className="tracker-line"></div>}
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="card booking-content">
        
        {currentStep === 2 && (
          <div className="step-date animate-fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Select Date</h2>
            <div className="date-grid">
              {['Mon, Oct 12', 'Tue, Oct 13', 'Wed, Oct 14', 'Thu, Oct 15', 'Fri, Oct 16', 'Sat, Oct 17'].map((d, i) => (
                <div key={i} className={`date-card ${i === 1 ? 'selected' : ''}`}>
                  <div style={{ fontWeight: 600, fontSize: '1.125rem', marginBottom: '0.25rem' }}>{d.split(',')[0]}</div>
                  <div style={{ color: i === 1 ? 'white' : 'var(--text-muted)', fontSize: '0.875rem' }}>{d.split(',')[1]}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="step-time animate-fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Select Time Slot</h2>
            <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Morning</h3>
            <div className="time-grid" style={{ marginBottom: '2rem' }}>
              {['09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM'].map((t, i) => (
                <div key={i} className={`time-card ${i === 3 ? 'selected' : ''}`}>{t}</div>
              ))}
            </div>
            <h3 style={{ fontSize: '1rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>Afternoon</h3>
            <div className="time-grid">
              {['01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM'].map((t, i) => (
                <div key={i} className="time-card">{t}</div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="step-patient animate-fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Patient Verification</h2>
            <div style={{ display: 'grid', gap: '1.5rem' }}>
              <div className="input-group">
                <label>Full Name</label>
                <input type="text" className="form-input" defaultValue="Kamal Perera" />
              </div>
              <div className="input-group">
                <label>NIC Number</label>
                <input type="text" className="form-input" defaultValue="198512345678" />
              </div>
              <div className="input-group">
                <label>Mobile Number</label>
                <input type="text" className="form-input" defaultValue="+94 77 123 4567" />
              </div>
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="step-review animate-fade-in">
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Review & Confirm</h2>
            <div className="review-summary">
              <div className="review-item">
                <span className="review-label">Doctor</span>
                <span className="review-value">Dr. Sarah Perera (Cardiologist)</span>
              </div>
              <div className="review-item">
                <span className="review-label">Hospital</span>
                <span className="review-value">Lanka Hospitals, Colombo 05</span>
              </div>
              <div className="review-item">
                <span className="review-label">Date & Time</span>
                <span className="review-value">Tue, Oct 13 at 10:30 AM</span>
              </div>
              <div className="review-item">
                <span className="review-label">Patient</span>
                <span className="review-value">Kamal Perera</span>
              </div>
              <div className="review-item" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem' }}>
                <span className="review-label" style={{ fontWeight: 600 }}>Total Fee</span>
                <span className="review-value" style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '1.25rem' }}>LKR 3,500</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Navigation Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
        <button 
          className="btn-secondary" 
          onClick={handlePrev} 
          disabled={currentStep === 1}
          style={{ visibility: currentStep === 1 ? 'hidden' : 'visible' }}
        >
          <ChevronLeft size={18} /> Back
        </button>
        <button className="btn-primary" onClick={handleNext}>
          {currentStep === 5 ? 'Confirm Booking' : 'Continue'} <ChevronRight size={18} />
        </button>
      </div>

    </div>
  );
}
