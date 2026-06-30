import { useState } from 'react';
import { UserPlus, User, HeartPulse, Stethoscope, PlusCircle, Activity } from 'lucide-react';
import './FamilyManagement.css';

const familyMembers = [
  { id: 1, name: 'Kamal Perera', relation: 'Myself', age: 38, blood: 'O+', color: 'var(--primary)' },
  { id: 2, name: 'Sunita Perera', relation: 'Mother', age: 65, blood: 'A+', color: 'var(--secondary)' },
  { id: 3, name: 'Nimal Perera', relation: 'Father', age: 68, blood: 'B+', color: '#8B5CF6' },
  { id: 4, name: 'Kasun Perera', relation: 'Child', age: 10, blood: 'O+', color: 'var(--warning)' }
];

const medicalHistory = [
  { id: 1, date: 'Oct 05, 2026', doctor: 'Dr. Sarah Perera', specialty: 'Cardiologist', diagnosis: 'Routine Checkup' },
  { id: 2, date: 'Sep 12, 2026', doctor: 'Dr. Ruwan Silva', specialty: 'General Physician', diagnosis: 'Viral Fever' }
];

export default function FamilyManagement() {
  const [activeMember, setActiveMember] = useState(1);
  const activeData = familyMembers.find(m => m.id === activeMember);

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--primary)' }}>Family Management</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage health profiles and book appointments for your loved ones.</p>
        </div>
        <button className="btn-secondary">
          <UserPlus size={18} /> Add Member
        </button>
      </div>

      <div className="family-grid">
        
        {/* Left: Profiles List */}
        <div className="profiles-sidebar">
          {familyMembers.map((member) => (
            <div 
              key={member.id} 
              className={`profile-card ${activeMember === member.id ? 'active' : ''}`}
              onClick={() => setActiveMember(member.id)}
            >
              <div className="profile-avatar" style={{ background: member.color }}>
                {member.name.charAt(0)}
              </div>
              <div style={{ flex: 1 }}>
                <h3 style={{ margin: 0, fontSize: '1.125rem' }}>{member.name}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.875rem' }}>{member.relation}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Member Details */}
        <div className="member-details">
          {activeData && (
            <>
              {/* Header Card */}
              <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div className="profile-avatar-large" style={{ background: activeData.color }}>
                  {activeData.name.charAt(0)}
                </div>
                <div>
                  <h2 style={{ fontSize: '1.5rem', margin: 0, color: 'var(--primary)' }}>{activeData.name}</h2>
                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    <span className="badge badge-primary">{activeData.relation}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><User size={14} /> Age: {activeData.age}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><HeartPulse size={14} color="var(--emergency)" /> Blood: {activeData.blood}</span>
                  </div>
                </div>
                <div style={{ marginLeft: 'auto' }}>
                  <button className="btn-primary">Book Appointment</button>
                </div>
              </div>

              {/* Medical History */}
              <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>Medical History</h3>
              <div className="history-list" style={{ display: 'grid', gap: '1rem' }}>
                {medicalHistory.map(hist => (
                  <div key={hist.id} className="card history-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.25rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                      <div className="history-date">
                        <div className="month">{hist.date.split(' ')[0]}</div>
                        <div className="day">{hist.date.split(' ')[1].replace(',', '')}</div>
                      </div>
                      <div>
                        <h4 style={{ margin: 0, fontSize: '1.125rem', marginBottom: '0.25rem' }}>{hist.diagnosis}</h4>
                        <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Stethoscope size={14} /> {hist.doctor}</span>
                          <span>• {hist.specialty}</span>
                        </div>
                      </div>
                    </div>
                    <button className="btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
                      <Activity size={18} />
                    </button>
                  </div>
                ))}
                
                <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', cursor: 'pointer', border: '1px dashed var(--border)', background: 'transparent' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontWeight: 500 }}>
                    <PlusCircle size={18} /> Add Previous Records
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
        
      </div>
    </div>
  );
}
