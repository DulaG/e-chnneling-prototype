import { Link } from 'react-router-dom';
import { ArrowLeft, Download, Filter, TrendingUp, TrendingDown, CalendarDays } from 'lucide-react';
import './Analytics.css';

export default function Analytics() {
  return (
    <div className="analytics-screen animate-fade-in" style={{ backgroundColor: 'var(--background)', minHeight: '100vh', padding: '2rem 0 4rem 0' }}>
      <div className="container">
        
        {/* Header */}
        <div className="flex-between" style={{ marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              <Link to="/supervisor" className="btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                <ArrowLeft size={18} />
              </Link>
              <h1 style={{ fontSize: '2rem', margin: 0 }}>Analytics & Insights</h1>
            </div>
            <p style={{ color: 'var(--text-muted)', marginLeft: '3.5rem' }}>Comprehensive view of AI performance and booking trends.</p>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
              <CalendarDays size={16} /> Last 30 Days
            </button>
            <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
              <Filter size={16} /> Filters
            </button>
            <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
              <Download size={16} /> Export Report
            </button>
          </div>
        </div>

        <div className="analytics-grid">
          
          {/* Main Chart: Appointment Trends */}
          <div className="card chart-card wide-card">
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', margin: 0 }}>Appointment Booking Trends</h3>
              <div className="flex-center" style={{ gap: '1rem', fontSize: '0.875rem' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <div style={{ width: '12px', height: '12px', background: 'var(--primary)', borderRadius: '2px' }}></div> AI Agent
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                  <div style={{ width: '12px', height: '12px', background: 'var(--secondary)', borderRadius: '2px' }}></div> Web Portal
                </span>
              </div>
            </div>
            
            <div className="bar-chart-container">
              {/* Mock Bar Chart */}
              {[40, 55, 45, 70, 85, 60, 95].map((h1, i) => {
                const h2 = Math.max(10, h1 - 30 + Math.random() * 20);
                return (
                  <div key={i} className="chart-bar-group">
                    <div className="bar-wrapper">
                      <div className="bar primary" style={{ height: `${h1}%` }}></div>
                      <div className="bar secondary" style={{ height: `${h2}%` }}></div>
                    </div>
                    <div className="chart-label">Oct {i + 10}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Language Usage */}
          <div className="card chart-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Language Usage</h3>
            <div className="flex-center" style={{ gap: '2rem', height: '200px' }}>
              <div className="pie-chart"></div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--primary)' }}></div>
                  <div className="legend-text">English (55%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--secondary)' }}></div>
                  <div className="legend-text">Sinhala (30%)</div>
                </div>
                <div className="legend-item">
                  <div className="legend-color" style={{ background: 'var(--warning)' }}></div>
                  <div className="legend-text">Tamil (15%)</div>
                </div>
              </div>
            </div>
          </div>

          {/* Peak Booking Hours */}
          <div className="card chart-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '2rem' }}>Peak AI Call Hours</h3>
            <div className="area-chart-container">
              <svg viewBox="0 0 400 150" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
                <defs>
                  <linearGradient id="gradientArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path d="M0,150 L0,120 Q50,100 100,60 T200,20 T300,80 T400,10 L400,150 Z" fill="url(#gradientArea)" />
                <path d="M0,120 Q50,100 100,60 T200,20 T300,80 T400,10" fill="none" stroke="var(--primary)" strokeWidth="3" />
              </svg>
              <div className="chart-x-axis" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <span>6 AM</span>
                <span>10 AM</span>
                <span>2 PM</span>
                <span>6 PM</span>
                <span>10 PM</span>
              </div>
            </div>
          </div>

          {/* Doctor Demand */}
          <div className="card chart-card wide-card">
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>Top Searched Specialties</h3>
            <div className="progress-list">
              {[
                { name: 'Cardiologist', val: 85, trend: '+12%' },
                { name: 'Dermatologist', val: 70, trend: '+5%' },
                { name: 'Pediatrician', val: 65, trend: '-2%' },
                { name: 'Neurologist', val: 45, trend: '+8%' },
                { name: 'Orthopedic Surgeon', val: 30, trend: '+1%' }
              ].map((spec, i) => (
                <div key={i} className="progress-item">
                  <div className="flex-between" style={{ marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 500 }}>{spec.name}</span>
                    <span style={{ fontSize: '0.875rem', color: spec.trend.includes('+') ? 'var(--success)' : 'var(--text-muted)' }}>{spec.trend}</span>
                  </div>
                  <div className="progress-bg">
                    <div className="progress-fill" style={{ width: `${spec.val}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
