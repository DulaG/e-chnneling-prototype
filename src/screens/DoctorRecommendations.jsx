import { Link } from 'react-router-dom';
import { Star, MapPin, Building, CreditCard, Clock, BrainCircuit, Sparkles, CheckCircle } from 'lucide-react';

const doctors = [
  {
    id: 1,
    name: 'Dr. Sarah Perera',
    specialty: 'Senior Cardiologist',
    hospital: 'Lanka Hospitals, Colombo 05',
    fee: 'LKR 3,500',
    slots: ['09:00 AM', '10:30 AM', '02:00 PM'],
    rating: 4.9,
    reviews: 124,
    recommended: true,
    reasons: ['Closest location', 'Highest rating', 'Available tomorrow', 'Exact specialty match']
  },
  {
    id: 2,
    name: 'Dr. Nuwan De Silva',
    specialty: 'Consultant Cardiologist',
    hospital: 'Asiri Surgical Hospital',
    fee: 'LKR 4,000',
    slots: ['11:00 AM', '04:30 PM'],
    rating: 4.8,
    reviews: 89,
    recommended: false,
    reasons: []
  },
  {
    id: 3,
    name: 'Dr. Ayesha Fernando',
    specialty: 'Cardiothoracic Surgeon',
    hospital: 'Nawaloka Hospital',
    fee: 'LKR 4,500',
    slots: ['01:00 PM'],
    rating: 4.7,
    reviews: 156,
    recommended: false,
    reasons: []
  }
];

export default function DoctorRecommendations() {
  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <div style={{ marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Sparkles className="gradient-text" size={32} />
          Smart Recommendations
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>
          Based on your request for a heart specialist tomorrow, here are the best matches.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {doctors.map((doctor, index) => (
          <div key={doctor.id} className={`card ${doctor.recommended ? 'recommended-card' : ''}`} style={{ 
            display: 'flex', 
            gap: '2rem', 
            position: 'relative',
            overflow: 'hidden',
            border: doctor.recommended ? '2px solid var(--secondary)' : '1px solid var(--border)',
            boxShadow: doctor.recommended ? '0 10px 25px -5px rgba(0, 184, 148, 0.2)' : 'var(--shadow-md)'
          }}>
            
            {doctor.recommended && (
              <div style={{
                position: 'absolute', top: 0, right: 0, 
                background: 'var(--gradient-secondary)', color: 'white',
                padding: '0.5rem 1.5rem', borderBottomLeftRadius: '1rem',
                fontSize: '0.875rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem'
              }}>
                <BrainCircuit size={16} /> AI Top Choice
              </div>
            )}

            {/* Photo Placeholder */}
            <div style={{ 
              width: '180px', height: '180px', 
              borderRadius: 'var(--radius-md)', 
              background: 'linear-gradient(135deg, #E2E8F0 0%, #CBD5E1 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0
            }}>
              <span style={{ fontSize: '3rem', color: '#94A3B8' }}>{doctor.name.charAt(4)}</span>
            </div>

            {/* Details */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
                <h2 style={{ margin: 0, fontSize: '1.5rem', color: 'var(--primary)' }}>{doctor.name}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: '#F59E0B', fontSize: '0.875rem', fontWeight: 600 }}>
                  <Star size={16} fill="#F59E0B" /> {doctor.rating} ({doctor.reviews})
                </div>
              </div>
              <p style={{ color: 'var(--text-main)', fontWeight: 500, fontSize: '1.125rem', marginBottom: '1rem' }}>{doctor.specialty}</p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  <Building size={16} /> {doctor.hospital}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                  <CreditCard size={16} /> {doctor.fee}
                </div>
              </div>

              {doctor.recommended && (
                <div style={{ background: 'rgba(0, 184, 148, 0.05)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem' }}>
                  <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 600, color: 'var(--secondary)', marginBottom: '0.5rem' }}>Recommended because:</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                    {doctor.reasons.map((r, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-main)', background: 'white', padding: '0.25rem 0.5rem', borderRadius: '4px', border: '1px solid var(--border)' }}>
                        <CheckCircle size={12} color="var(--secondary)" /> {r}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {doctor.slots.map((slot, i) => (
                    <span key={i} className="badge" style={{ background: 'var(--background)', border: '1px solid var(--border)', color: 'var(--text-main)' }}>
                      <Clock size={12} style={{ marginRight: '4px' }} /> {slot}
                    </span>
                  ))}
                </div>
                <Link to="/booking" className="btn-primary" style={{ padding: '0.5rem 1.5rem' }}>
                  Book Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
