import { PORTALS } from '../constants.js';

export default function Home({ onStart }) {
  return (
    <main>
      {/* Nav */}
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(10,13,20,.92)', backdropFilter: 'blur(14px)',
        borderBottom: '1px solid var(--border)', padding: '0 20px',
      }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 60 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <span style={{ fontSize: 20 }}>🛡️</span>
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 18, color: 'var(--white)' }}>
              Usato<span style={{ color: 'var(--accent)' }}>Sicuro</span>
            </span>
          </div>
          <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <span className="nav-link hide-sm">Servizi</span>
            <span className="nav-link hide-sm">Come funziona</span>
            <button className="btn-primary" style={{ padding: '9px 18px', fontSize: 13 }} onClick={onStart}>
              Consulenza AI →
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ paddingTop: 88, paddingBottom: 72 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="fade-up" style={{ marginBottom: 18 }}>
            <span className="tag">Agenzia di fiducia per l'auto usata</span>
          </div>
          <h1 className="fade-up2" style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(34px, 7vw, 68px)',
            fontWeight: 800, lineHeight: 1.08, color: 'var(--white)', marginBottom: 22,
          }}>
            Trova l'auto giusta.<br />
            <span style={{ color: 'var(--accent)' }}>Senza brutte sorprese.</span>
          </h1>
          <p className="fade-up3" style={{
            fontSize: 17, color: 'var(--muted)', maxWidth: 520,
            margin: '0 auto 34px', lineHeight: 1.75,
          }}>
            Cerchiamo annunci reali per te su tutti i portali, trattiamo col venditore
            e ti guidiamo passo dopo passo fino all'acquisto sicuro.
          </p>
          <div className="fade-up3" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" style={{ fontSize: 15, padding: '14px 28px' }} onClick={onStart}>
              Inizia la consulenza gratuita →
            </button>
            <button className="btn-outline">Scopri come funziona</button>
          </div>
          <div style={{ marginTop: 46, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
            {PORTALS.map(p => (
              <span key={p} className="pbadge">
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '32px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))' }}>
            {[['6+', 'Portali monitorati'], ['100%', 'Annunci verificati'], ['0€', 'Consulenza AI'], ['24h', 'Risposta garantita']].map(([n, l]) => (
              <div key={n} style={{ textAlign: 'center', padding: '24px 12px', borderRight: '1px solid var(--border)' }}>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 33, fontWeight: 800, color: 'var(--accent)' }}>{n}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="divider" /></div>

      {/* Services */}
      <section>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 42 }}>
            <span className="tag">I nostri servizi</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(23px, 4vw, 36px)', fontWeight: 800, color: 'var(--white)', marginTop: 14 }}>
              Tutto quello che ti serve,<br />in un unico posto
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {[
              ['🔍', 'Ricerca Multi-Portale', 'Cerchiamo per te su AutoScout24, Subito.it e altri. Annunci reali, aggiornati in tempo reale.'],
              ['🤝', 'Contatto & Trattativa', 'Gestiamo il primo contatto, verifichiamo l\'annuncio e trattiamo il prezzo per te.'],
              ['🎯', 'Consulenza Personalizzata', 'Ti guidiamo in base a budget, utilizzo e preferenze con consigli concreti.'],
              ['📋', 'Report & Trasparenza', 'Storico tagliandi, provenienza e anomalie — prima di firmare.'],
            ].map(([ic, ti, de]) => (
              <div key={ti} className="card">
                <div style={{ fontSize: 28, marginBottom: 13 }}>{ic}</div>
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--white)', marginBottom: 8 }}>{ti}</h3>
                <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.65 }}>{de}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="container"><div className="divider" /></div>

      {/* Steps */}
      <section>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 42 }}>
            <span className="tag">Come funziona</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(23px, 4vw, 36px)', fontWeight: 800, color: 'var(--white)', marginTop: 14 }}>
              4 passi verso l'auto giusta
            </h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 580, margin: '0 auto' }}>
            {[
              ['1', 'Dicci cosa cerchi', 'Budget, tipo, km, carburante. Anche solo un\'idea vaga va bene.'],
              ['2', 'Cerchiamo noi', 'Troviamo annunci reali su AutoScout24 e Subito con i filtri giusti.'],
              ['3', 'Ti presentiamo le scelte', 'Shortlist commentata con link diretti agli annunci migliori.'],
              ['4', 'Chiudiamo insieme', 'Ti accompagniamo fino alla firma, contatto col venditore incluso.'],
            ].map(([n, ti, de]) => (
              <div key={n} style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                <div className="stepnum">{n}</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--white)', marginBottom: 4 }}>{ti}</div>
                  <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.65 }}>{de}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section>
        <div className="container">
          <div style={{
            background: 'linear-gradient(135deg, var(--card), #192038)',
            border: '1px solid rgba(45,212,191,.3)',
            borderRadius: 20, padding: '48px 32px', textAlign: 'center',
            animation: 'glowPulse 4s ease-in-out infinite',
          }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(20px, 3.5vw, 32px)', fontWeight: 800, color: 'var(--white)', marginBottom: 12 }}>
              Hai già un'auto in mente?
            </h2>
            <p style={{ color: 'var(--muted)', fontSize: 15, marginBottom: 26, maxWidth: 440, margin: '0 auto 26px' }}>
              Parla con il nostro consulente AI: trova annunci reali e ti dice subito se è un buon affare.
            </p>
            <button className="btn-primary" style={{ fontSize: 15, padding: '13px 28px' }} onClick={onStart}>
              Parla con il consulente AI →
            </button>
          </div>
        </div>
      </section>

      <footer style={{ borderTop: '1px solid var(--border)', marginTop: 68, padding: '26px 20px', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, justifyContent: 'center', marginBottom: 9 }}>
          <span style={{ fontSize: 16 }}>🛡️</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: 'var(--white)' }}>
            Usato<span style={{ color: 'var(--accent)' }}>Sicuro</span>
          </span>
        </div>
        <p style={{ fontSize: 12, color: 'var(--muted)' }}>© 2025 UsatoSicuro · L'agenzia che ti protegge nell'acquisto dell'auto usata</p>
      </footer>
    </main>
  );
}
