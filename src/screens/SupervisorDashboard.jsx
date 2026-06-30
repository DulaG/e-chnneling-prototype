import { Activity, PhoneCall, Calendar, Clock, CheckCircle2, AlertTriangle, Users, BarChart } from 'lucide-react';
import './SupervisorDashboard.css';

export default function SupervisorDashboard() {
  return (
    <div className="supervisor-screen animate-fade-in">
      <div className="admin-sidebar glass-panel">
        <div className="admin-logo">
          <div className="admin-logo-icon">M</div>
          <span>Admin</span>
        </div>
        <div className="admin-nav">
          <div className="admin-nav-item active"><Activity size={20} /> Live Monitoring</div>
          <div className="admin-nav-item"><BarChart size={20} /> Analytics</div>
          <div className="admin-nav-item"><PhoneCall size={20} /> Call Logs</div>
          <div className="admin-nav-item"><Users size={20} /> Agents</div>
        </div>
      </div>

      <div className="admin-main">
        <div className="admin-header">
          <div>
            <h1 style={{ fontSize: '1.75rem', margin: 0 }}>AI Supervisor Dashboard</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>Real-time monitoring of autonomous AI agents.</p>
          </div>
          <div className="admin-status">
            <span className="status-dot pulsing"></span>
            System Operational
          </div>
        </div>

        {/* Top Metrics */}
        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-title">Active AI Calls</span>
              <div className="metric-icon" style={{ background: 'rgba(0, 184, 148, 0.1)', color: 'var(--secondary)' }}><PhoneCall size={20} /></div>
            </div>
            <div className="metric-value">42</div>
            <div className="metric-trend positive">+12% from last hour</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-title">Appointments Booked Today</span>
              <div className="metric-icon" style={{ background: 'rgba(11, 45, 78, 0.1)', color: 'var(--primary)' }}><Calendar size={20} /></div>
            </div>
            <div className="metric-value">1,284</div>
            <div className="metric-trend positive">+5% from yesterday</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-title">Call Resolution Rate</span>
              <div className="metric-icon" style={{ background: 'rgba(46, 204, 113, 0.1)', color: 'var(--success)' }}><CheckCircle2 size={20} /></div>
            </div>
            <div className="metric-value">98.2%</div>
            <div className="metric-trend positive">+0.4% from yesterday</div>
          </div>
          
          <div className="metric-card">
            <div className="metric-header">
              <span className="metric-title">Human Escalations</span>
              <div className="metric-icon" style={{ background: 'rgba(231, 76, 60, 0.1)', color: 'var(--emergency)' }}><AlertTriangle size={20} /></div>
            </div>
            <div className="metric-value">18</div>
            <div className="metric-trend negative">-2% from yesterday</div>
          </div>
        </div>

        {/* Live Conversations & Recent Bookings */}
        <div className="admin-grid-2">
          
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Live AI Conversations</h3>
              <span className="badge badge-success" style={{ animation: 'pulse-dot 2s infinite' }}>42 Active</span>
            </div>
            
            <div className="live-calls">
              {[
                { id: 'C-892', agent: 'Agent Alpha', intent: 'Booking', duration: '02:14', status: 'Speaking' },
                { id: 'C-893', agent: 'Agent Beta', intent: 'Rescheduling', duration: '01:05', status: 'Listening' },
                { id: 'C-894', agent: 'Agent Gamma', intent: 'Emergency', duration: '00:45', status: 'Escalating', isEmergency: true },
                { id: 'C-895', agent: 'Agent Delta', intent: 'Inquiry', duration: '03:20', status: 'Thinking' }
              ].map(call => (
                <div key={call.id} className="live-call-item" style={{ borderLeft: call.isEmergency ? '4px solid var(--emergency)' : '4px solid var(--secondary)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <div style={{ fontWeight: 600 }}>{call.id} • {call.agent}</div>
                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={14} /> {call.duration}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div className="badge" style={{ background: 'var(--background)' }}>{call.intent}</div>
                    <div style={{ fontSize: '0.875rem', color: call.isEmergency ? 'var(--emergency)' : 'var(--text-main)', fontWeight: 500 }}>
                      {call.status}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem' }}>Recent Bookings</h3>
              <a href="#" style={{ fontSize: '0.875rem', fontWeight: 600 }}>View All</a>
            </div>
            
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Kamal Perera</td>
                  <td>Dr. Sarah Perera</td>
                  <td>10:30 AM</td>
                  <td><span className="badge badge-success">Confirmed</span></td>
                </tr>
                <tr>
                  <td>Sunita Silva</td>
                  <td>Dr. Nuwan De Silva</td>
                  <td>11:00 AM</td>
                  <td><span className="badge badge-success">Confirmed</span></td>
                </tr>
                <tr>
                  <td>Nimal Fernando</td>
                  <td>Dr. Ayesha Fernando</td>
                  <td>01:00 PM</td>
                  <td><span className="badge badge-warning">Pending</span></td>
                </tr>
                <tr>
                  <td>Kasun Perera</td>
                  <td>Dr. Sarah Perera</td>
                  <td>02:00 PM</td>
                  <td><span className="badge badge-success">Confirmed</span></td>
                </tr>
              </tbody>
            </table>
          </div>

        </div>

      </div>
    </div>
  );
}
