import { Link } from 'react-router-dom';
import { Calendar, Clock, FileText, Pill, Activity, PhoneCall, RefreshCw, XCircle, ChevronRight, Bell } from 'lucide-react';
import './PatientDashboard.css';

export default function PatientDashboard() {
  return (
    <div className="dashboard-screen animate-fade-in">
      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Good Morning, Kamal</h1>
            <p style={{ color: 'var(--text-muted)' }}>Here is your health overview for today.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-secondary" style={{ padding: '0.75rem', borderRadius: '50%' }}>
              <Bell size={20} />
            </button>
            <Link to="/agent" className="btn-primary" style={{ padding: '0.75rem 1.5rem' }}>
              <PhoneCall size={18} /> Talk to AI
            </Link>
          </div>
        </div>

        <div className="dashboard-grid">
          
          {/* Main Column */}
          <div className="dashboard-main">
            
            {/* Upcoming Appointment */}
            <div className="card" style={{ marginBottom: '1.5rem', background: 'var(--gradient-primary)', color: 'white' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <div className="badge" style={{ background: 'rgba(255, 255, 255, 0.2)', color: 'white' }}>Upcoming Appointment</div>
                <div style={{ fontWeight: 600 }}>In 2 days</div>
              </div>
              <h2 style={{ color: 'white', fontSize: '1.5rem', marginBottom: '0.5rem' }}>Dr. Sarah Perera</h2>
              <p style={{ color: 'rgba(255, 255, 255, 0.8)', marginBottom: '1.5rem' }}>Cardiologist • Lanka Hospitals</p>
              
              <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Calendar size={18} /> Tue, Oct 13
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={18} /> 10:30 AM
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem' }}>
                <button className="btn-secondary" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: 'white', borderColor: 'transparent' }}>
                  <RefreshCw size={16} /> Reschedule
                </button>
                <button className="btn-secondary" style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: 'white', borderColor: 'transparent' }}>
                  <XCircle size={16} /> Cancel
                </button>
              </div>
            </div>

            {/* AI Call History */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <div className="flex-between" style={{ marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.25rem' }}>AI Conversations</h3>
                <Link to="/reports" style={{ fontSize: '0.875rem', fontWeight: 600 }}>View All</Link>
              </div>
              
              <div className="call-list">
                <div className="call-item">
                  <div className="call-icon"><PhoneCall size={16} /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Appointment Booking</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Cardiologist • 2 mins</div>
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Today</div>
                </div>
                <div className="call-item">
                  <div className="call-icon"><Activity size={16} /></div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Symptom Check</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Fever & Cough • 4 mins</div>
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Oct 05</div>
                </div>
              </div>
            </div>

          </div>

          {/* Side Column */}
          <div className="dashboard-side">
            
            {/* Quick Stats */}
            <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
              <div className="card stat-card">
                <div className="stat-icon-wrap bg-blue"><FileText size={20} color="var(--primary)" /></div>
                <div className="stat-num">12</div>
                <div className="stat-name">Reports</div>
              </div>
              <div className="card stat-card">
                <div className="stat-icon-wrap bg-green"><Pill size={20} color="var(--success)" /></div>
                <div className="stat-num">3</div>
                <div className="stat-name">Prescriptions</div>
              </div>
            </div>

            {/* Health Reminders */}
            <div className="card" style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Health Reminders</h3>
              <div className="reminder-item">
                <div className="reminder-indicator warning"></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Annual Checkup</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Due in 2 weeks</div>
                </div>
                <button className="btn-secondary" style={{ padding: '0.5rem', fontSize: '0.75rem' }}>Book</button>
              </div>
              <div className="reminder-item">
                <div className="reminder-indicator primary"></div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>Upload ECG Report</div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>For Dr. Sarah Perera</div>
                </div>
                <button className="btn-secondary" style={{ padding: '0.5rem', fontSize: '0.75rem' }}>Upload</button>
              </div>
            </div>
            
          </div>
          
        </div>
      </div>
    </div>
  );
}
