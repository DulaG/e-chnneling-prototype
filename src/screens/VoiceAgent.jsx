import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mic, MicOff, Volume2, VolumeX, Globe, PhoneOff, Wifi, Activity } from 'lucide-react';
import './VoiceAgent.css';

export default function VoiceAgent() {
  const navigate = useNavigate();
  const [agentState, setAgentState] = useState('listening'); // listening, thinking, speaking
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(true);

  // Simulated conversation flow
  useEffect(() => {
    const sequence = async () => {
      // Start in listening mode
      await new Promise(r => setTimeout(r, 2000));
      
      // Patient finishes speaking, AI thinks
      setAgentState('thinking');
      await new Promise(r => setTimeout(r, 1500));
      
      // AI speaks
      setAgentState('speaking');
      await new Promise(r => setTimeout(r, 3000));
      
      // Back to listening
      setAgentState('listening');
    };
    
    sequence();
  }, []);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => setDuration(d => d + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="voice-agent-screen">
      {/* Top Bar */}
      <div className="agent-header glass-panel">
        <div className="status-indicator">
          <Activity size={16} className={`state-icon ${agentState}`} />
          <span className="state-text">
            {agentState === 'listening' && 'Listening to you...'}
            {agentState === 'thinking' && 'Processing request...'}
            {agentState === 'speaking' && 'Speaking...'}
          </span>
        </div>
        
        <div className="call-info">
          <span className="call-duration">{formatTime(duration)}</span>
          <div className="connection-quality">
            <Wifi size={16} color="var(--success)" />
            <span>HD Voice</span>
          </div>
        </div>
      </div>

      {/* Main Center - Orb */}
      <div className="agent-center">
        <div className={`main-orb-container state-${agentState}`}>
          {agentState === 'listening' && (
            <div className="visualizer-bars">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="bar" style={{ animationDelay: `${i * 0.1}s` }}></div>
              ))}
            </div>
          )}
          
          <div className="ring ring-outer"></div>
          <div className="ring ring-inner"></div>
          <div className="core-orb"></div>
        </div>
      </div>

      {/* Live Transcript */}
      <div className="transcript-container">
        <div className="glass-panel transcript-panel">
          <div className="transcript-message user-message">
            <div className="speaker-name">You</div>
            <div className="message-text">I need a heart specialist tomorrow.</div>
          </div>
          
          <div className={`transcript-message ai-message ${agentState === 'thinking' ? 'typing' : ''}`}>
            <div className="speaker-name">MediVoice AI</div>
            <div className="message-text">
              {agentState === 'thinking' ? (
                <div className="typing-indicator">
                  <span></span><span></span><span></span>
                </div>
              ) : (
                "I found 4 cardiologists available near Colombo. Should I list them for you, or would you like to view them on screen?"
              )}
            </div>
            
            {agentState === 'speaking' && (
              <div style={{ marginTop: '1rem' }}>
                <Link to="/reasoning" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                  View AI Reasoning
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="agent-controls">
        <button 
          className={`control-btn ${isMuted ? 'active' : ''}`}
          onClick={() => setIsMuted(!isMuted)}
        >
          {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
        </button>
        
        <button 
          className={`control-btn ${!isSpeakerOn ? 'active' : ''}`}
          onClick={() => setIsSpeakerOn(!isSpeakerOn)}
        >
          {isSpeakerOn ? <Volume2 size={24} /> : <VolumeX size={24} />}
        </button>
        
        <button className="control-btn end-call" onClick={() => navigate('/')}>
          <PhoneOff size={24} />
        </button>
        
        <button className="control-btn" onClick={() => navigate('/multilingual')}>
          <Globe size={24} />
        </button>
      </div>
    </div>
  );
}
