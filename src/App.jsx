import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Activity, Calendar, LayoutDashboard, PhoneCall, Settings, ShieldAlert, Stethoscope, Users, Languages, BarChart3, ChevronRight } from 'lucide-react';
import './index.css';

import LandingPage from './screens/LandingPage';
import VoiceAgent from './screens/VoiceAgent';
import AgentReasoning from './screens/AgentReasoning';
import DoctorRecommendations from './screens/DoctorRecommendations';
import BookingFlow from './screens/BookingFlow';
import BookingSuccess from './screens/BookingSuccess';
import PatientDashboard from './screens/PatientDashboard';
import EmergencyDetection from './screens/EmergencyDetection';
import FamilyManagement from './screens/FamilyManagement';
import MultilingualExperience from './screens/MultilingualExperience';
import SupervisorDashboard from './screens/SupervisorDashboard';
import Analytics from './screens/Analytics';

// Layout Component
function AppLayout({ children }) {
  const location = useLocation();
  const isAgentScreen = location.pathname === '/agent' || location.pathname === '/reasoning';

  return (
    <div className="app-layout">
      {/* We hide the standard navbar on the immersive agent screens */}
      {!isAgentScreen && (
        <nav className="navbar" style={{
          position: 'fixed',
          top: 0, left: 0, right: 0,
          height: '5rem',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border)',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center'
        }}>
          <div className="container flex-between" style={{ width: '100%' }}>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none' }}>
              <div style={{
                width: '36px', height: '36px', 
                background: 'var(--gradient-primary)',
                borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', fontWeight: 'bold'
              }}>M</div>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', letterSpacing: '-0.5px' }}>MEDIVOICE</span>
            </Link>
            
            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '1.5rem', display: 'none' }} className="desktop-menu">
                 <Link to="/dashboard" style={{ color: 'var(--text-main)', fontWeight: 500 }}>Dashboard</Link>
                 <Link to="/family" style={{ color: 'var(--text-main)', fontWeight: 500 }}>Family</Link>
                 <Link to="/supervisor" style={{ color: 'var(--text-main)', fontWeight: 500 }}>Admin</Link>
              </div>
              <Link to="/agent" className="btn-primary">
                <PhoneCall size={18} /> Call AI Agent
              </Link>
            </div>
          </div>
        </nav>
      )}
      
      <main className={!isAgentScreen ? 'main-content' : ''}>
        {children}
      </main>

      {/* Floating Demo Navigation - just for prototype purposes */}
      <div className="demo-nav glass-panel" style={{
        position: 'fixed',
        bottom: '1.5rem',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '0.5rem',
        display: 'flex',
        gap: '0.5rem',
        zIndex: 100,
        overflowX: 'auto',
        maxWidth: '90vw'
      }}>
        <DemoLink to="/" icon={<LayoutDashboard size={14}/>} title="1. Landing" />
        <DemoLink to="/agent" icon={<PhoneCall size={14}/>} title="2. Voice" />
        <DemoLink to="/reasoning" icon={<Activity size={14}/>} title="3. Reason" />
        <DemoLink to="/doctors" icon={<Stethoscope size={14}/>} title="4. Doctors" />
        <DemoLink to="/booking" icon={<Calendar size={14}/>} title="5. Flow" />
        <DemoLink to="/success" icon={<Calendar size={14}/>} title="6. Success" />
        <DemoLink to="/dashboard" icon={<LayoutDashboard size={14}/>} title="7. Patient" />
        <DemoLink to="/emergency" icon={<ShieldAlert size={14}/>} title="8. SOS" />
        <DemoLink to="/family" icon={<Users size={14}/>} title="9. Family" />
        <DemoLink to="/multilingual" icon={<Languages size={14}/>} title="10. Lang" />
        <DemoLink to="/supervisor" icon={<Settings size={14}/>} title="11. Super" />
        <DemoLink to="/analytics" icon={<BarChart3 size={14}/>} title="12. Stats" />
      </div>
    </div>
  );
}

function DemoLink({ to, icon, title }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  return (
    <Link to={to} style={{
      padding: '0.5rem 0.75rem',
      borderRadius: '0.5rem',
      background: isActive ? 'var(--primary)' : 'transparent',
      color: isActive ? 'white' : 'var(--text-muted)',
      fontSize: '0.75rem',
      fontWeight: isActive ? 600 : 500,
      display: 'flex',
      alignItems: 'center',
      gap: '0.25rem',
      whiteSpace: 'nowrap',
      transition: 'all 0.2s'
    }}>
      {icon} {title}
    </Link>
  );
}

// Placeholder Screens

export default function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/agent" element={<VoiceAgent />} />
          <Route path="/reasoning" element={<AgentReasoning />} />
          <Route path="/doctors" element={<DoctorRecommendations />} />
          <Route path="/booking" element={<BookingFlow />} />
          <Route path="/success" element={<BookingSuccess />} />
          <Route path="/dashboard" element={<PatientDashboard />} />
          <Route path="/emergency" element={<EmergencyDetection />} />
          <Route path="/family" element={<FamilyManagement />} />
          <Route path="/multilingual" element={<MultilingualExperience />} />
          <Route path="/supervisor" element={<SupervisorDashboard />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}
