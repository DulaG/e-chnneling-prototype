import { useState } from 'react';
import { Globe, Mic, Volume2 } from 'lucide-react';

const content = {
  en: {
    title: 'Multilingual Voice AI',
    desc: 'Speak to the agent in your preferred language.',
    agentState: 'Listening in English...',
    userMessage: 'I need a heart specialist tomorrow.',
    aiMessage: 'I found 4 cardiologists available near Colombo.',
    btnLabel: 'English',
    nav: 'Select Language'
  },
  si: {
    title: 'බහුභාෂා කටහඬ AI',
    desc: 'ඔබේ කැමති භාෂාවෙන් නියෝජිතයා සමඟ කතා කරන්න.',
    agentState: 'සිංහලෙන් අසමින්...',
    userMessage: 'මට හෙට හෘද රෝග විශේෂඥයෙක් අවශ්‍යයි.',
    aiMessage: 'කොළඹ අවට හෘද රෝග විශේෂඥයින් 4 දෙනෙකු මම සොයා ගත්තෙමි.',
    btnLabel: 'සිංහල',
    nav: 'භාෂාව තෝරන්න'
  },
  ta: {
    title: 'பன்மொழி குரல் AI',
    desc: 'உங்கள் விருப்பமான மொழியில் முகவருடன் பேசுங்கள்.',
    agentState: 'தமிழில் கேட்கிறது...',
    userMessage: 'நாளை எனக்கு இதய நிபுணர் தேவை.',
    aiMessage: 'கொழும்புக்கு அருகில் 4 இதய நிபுணர்கள் உள்ளனர்.',
    btnLabel: 'தமிழ்',
    nav: 'மொழியைத் தேர்ந்தெடுக்கவும்'
  }
};

export default function MultilingualExperience() {
  const [lang, setLang] = useState('en');
  const t = content[lang];

  return (
    <div className="container animate-fade-in" style={{ paddingTop: '2rem', paddingBottom: '4rem', maxWidth: '800px' }}>
      
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{t.title}</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem' }}>{t.desc}</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '3rem' }}>
        <button 
          className={lang === 'en' ? 'btn-primary' : 'btn-secondary'} 
          onClick={() => setLang('en')}
        >
          English
        </button>
        <button 
          className={lang === 'si' ? 'btn-primary' : 'btn-secondary'} 
          onClick={() => setLang('si')}
          style={{ fontFamily: 'sans-serif' }}
        >
          සිංහල
        </button>
        <button 
          className={lang === 'ta' ? 'btn-primary' : 'btn-secondary'} 
          onClick={() => setLang('ta')}
          style={{ fontFamily: 'sans-serif' }}
        >
          தமிழ்
        </button>
      </div>

      {/* Voice Interface Preview */}
      <div className="glass-panel" style={{ 
        background: 'linear-gradient(135deg, var(--primary) 0%, #1A497A 100%)', 
        borderRadius: 'var(--radius-xl)', 
        padding: '3rem 2rem',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '3rem', color: 'var(--success)' }}>
          <Mic size={20} className="animate-pulse" />
          <span style={{ fontWeight: 500 }}>{t.agentState}</span>
        </div>

        <div style={{ position: 'relative', width: '200px', height: '200px', margin: '0 auto 3rem' }}>
          <div style={{ 
            position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', 
            borderRadius: '50%', background: 'rgba(255,255,255,0.1)',
            animation: 'pulse 2s infinite'
          }}></div>
          <div style={{ 
            position: 'absolute', top: '20px', left: '20px', width: '160px', height: '160px', 
            borderRadius: '50%', background: 'rgba(255,255,255,0.2)',
            animation: 'pulse 2s infinite 0.5s'
          }}></div>
          <div style={{ 
            position: 'absolute', top: '40px', left: '40px', width: '120px', height: '120px', 
            borderRadius: '50%', background: 'var(--gradient-secondary)',
            boxShadow: '0 0 30px rgba(0, 184, 148, 0.6)'
          }}></div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.1)', padding: '1.5rem', borderRadius: 'var(--radius-md)', backdropFilter: 'blur(10px)' }}>
          
          <div style={{ marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>You</div>
            <div style={{ fontSize: '1.25rem' }}>"{t.userMessage}"</div>
          </div>
          
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--secondary)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>MediVoice AI</div>
            <div style={{ fontSize: '1.25rem', color: 'var(--secondary)' }}>"{t.aiMessage}"</div>
          </div>
          
        </div>

      </div>
    </div>
  );
}
