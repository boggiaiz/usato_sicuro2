import { useState } from 'react';
import Home from './components/Home.jsx';
import Wizard from './components/Wizard.jsx';
import Chat from './components/Chat.jsx';

const NAV_HEIGHT = 54;

const initWizard = {
  step: 0,
  selBody: [],
  selFuel: [],
  selKm: '',
  yearFrom: '',
  yearTo: '',
  selBudget: '',
};

export default function App() {
  const [page, setPage] = useState('home');   // home | wizard | chat
  const [wizardState, setWizardState] = useState(initWizard);
  const [chatSummary, setChatSummary] = useState('');

  const openWizard = () => {
    setWizardState(initWizard);
    setPage('wizard');
  };

  const startChat = (summary) => {
    setChatSummary(summary || '');
    setPage('chat');
  };

  return (
    <>
      {/* Top fixed nav — visible on wizard and chat pages */}
      {page !== 'home' && (
        <nav style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
          background: 'rgba(10,13,20,.95)', backdropFilter: 'blur(14px)',
          borderBottom: '1px solid var(--border)',
          height: NAV_HEIGHT, display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', padding: '0 18px',
        }}>
          <button style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 5 }}
            onClick={() => {
              if (page === 'chat') setPage('wizard');
              else setPage('home');
            }}>
            ← {page === 'chat' ? 'Filtri' : 'Home'}
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 16 }}>🛡️</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: 'var(--white)' }}>
              Usato<span style={{ color: 'var(--accent)' }}>Sicuro</span>
            </span>
          </div>

          {page === 'wizard'
            ? <button style={{ background: 'none', border: 'none', color: 'var(--accent)', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}
                onClick={() => startChat('')}>Salta →</button>
            : <div style={{ width: 52 }} />
          }
        </nav>
      )}

      {page === 'home' && <Home onStart={openWizard} />}
      {page === 'wizard' && (
        <Wizard
          state={wizardState}
          setState={setWizardState}
          onStart={startChat}
          onBack={() => setPage('home')}
        />
      )}
      {page === 'chat' && <Chat summary={chatSummary} onBack={() => setPage('wizard')} />}
    </>
  );
}
