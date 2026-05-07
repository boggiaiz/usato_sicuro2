import { BODY_TYPES, FUELS, KM_OPTS, BUDGET_OPTS, YEARS } from '../constants.js';

export default function Wizard({ state, setState, onStart, onBack }) {
  const { step, selBody, selFuel, selKm, yearFrom, yearTo, selBudget } = state;

  const toggle = (key, val) => {
    const arr = state[key];
    setState({ ...state, [key]: arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val] });
  };

  const summary = () => {
    const p = [];
    if (selBody.length) p.push('Tipo: ' + selBody.join(', '));
    if (selFuel.length) p.push('Carburante: ' + selFuel.join(', '));
    if (selKm) p.push('Max: ' + selKm);
    if (yearFrom || yearTo) p.push(`Anno: ${yearFrom || '—'} → ${yearTo || 'oggi'}`);
    if (selBudget) p.push('Budget: ' + selBudget);
    return p.join(' · ');
  };

  const goNext = () => setState({ ...state, step: step + 1 });
  const goBack = () => step === 0 ? onBack() : setState({ ...state, step: step - 1 });

  return (
    <div style={{ paddingTop: 54, minHeight: '100vh', background: 'var(--bg)', overflowY: 'auto' }}>
      {/* Progress bar */}
      <div style={{ height: 3, background: 'var(--border)' }}>
        <div style={{ height: '100%', background: 'var(--accent)', width: `${((step + 1) / 4) * 100}%`, transition: 'width .4s ease', borderRadius: 2 }} />
      </div>

      <div style={{ maxWidth: 540, margin: '0 auto', padding: '28px 18px 56px' }}>

        {/* STEP 0 — Carrozzeria */}
        {step === 0 && (
          <div className="slide-in">
            <span className="tag">1 di 4</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 25, fontWeight: 800, color: 'var(--white)', margin: '13px 0 5px' }}>Che tipo di auto cerchi?</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>Puoi selezionarne più d'una.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 30 }}>
              {BODY_TYPES.map(b => (
                <div key={b.id} className={`chip${selBody.includes(b.label) ? ' on' : ''}`}
                  onClick={() => toggle('selBody', b.label)}>
                  <span className="chip-icon">{b.icon}</span>
                  <span className="chip-label">{b.label}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-outline" onClick={onStart}>Salta tutto</button>
              <button className="btn-primary" style={{ flex: 1 }} onClick={goNext}>Avanti →</button>
            </div>
          </div>
        )}

        {/* STEP 1 — Carburante */}
        {step === 1 && (
          <div className="slide-in">
            <span className="tag">2 di 4</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 25, fontWeight: 800, color: 'var(--white)', margin: '13px 0 5px' }}>Che alimentazione preferisci?</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>Anche più opzioni.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 30 }}>
              {FUELS.map(f => (
                <div key={f.id} className={`chip${selFuel.includes(f.label) ? ' on' : ''}`}
                  onClick={() => toggle('selFuel', f.label)}>
                  <span className="chip-icon">{f.icon}</span>
                  <span className="chip-label">{f.label}</span>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-outline" onClick={goBack}>← Indietro</button>
              <button className="btn-primary" style={{ flex: 1 }} onClick={goNext}>Avanti →</button>
            </div>
          </div>
        )}

        {/* STEP 2 — Km + Anno */}
        {step === 2 && (
          <div className="slide-in">
            <span className="tag">3 di 4</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 25, fontWeight: 800, color: 'var(--white)', margin: '13px 0 5px' }}>Km e anno di immatricolazione</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>Tutto opzionale.</p>

            <div style={{ marginBottom: 26 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 11 }}>Chilometraggio massimo</div>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {KM_OPTS.map(k => (
                  <span key={k} className={`pill${selKm === k ? ' on' : ''}`}
                    onClick={() => setState({ ...state, selKm: selKm === k ? '' : k })}>{k}</span>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: 28 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 11 }}>Anno di immatricolazione</div>
              <div style={{ display: 'flex', gap: 11, alignItems: 'center' }}>
                <select className="year-select" value={yearFrom} onChange={e => setState({ ...state, yearFrom: e.target.value })}>
                  <option value="">Da anno…</option>
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
                <span style={{ color: 'var(--muted)', fontSize: 18, flexShrink: 0 }}>→</span>
                <select className="year-select" value={yearTo} onChange={e => setState({ ...state, yearTo: e.target.value })}>
                  <option value="">Ad anno…</option>
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-outline" onClick={goBack}>← Indietro</button>
              <button className="btn-primary" style={{ flex: 1 }} onClick={goNext}>Avanti →</button>
            </div>
          </div>
        )}

        {/* STEP 3 — Budget */}
        {step === 3 && (
          <div className="slide-in">
            <span className="tag">4 di 4</span>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 25, fontWeight: 800, color: 'var(--white)', margin: '13px 0 5px' }}>Qual è il tuo budget?</h2>
            <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 24 }}>Seleziona una fascia di spesa.</p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 26 }}>
              {BUDGET_OPTS.map(b => (
                <div key={b} className={`budget-item${selBudget === b ? ' on' : ''}`}
                  onClick={() => setState({ ...state, selBudget: selBudget === b ? '' : b })}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 800, color: selBudget === b ? 'var(--accent)' : 'var(--white)' }}>{b}</div>
                </div>
              ))}
            </div>

            {summary() && (
              <div style={{ background: 'var(--glow)', border: '1px solid rgba(45,212,191,.3)', borderRadius: 12, padding: '11px 14px', marginBottom: 22, fontSize: 12, color: 'var(--accent)', lineHeight: 1.65 }}>
                🎯 {summary()}
              </div>
            )}

            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn-outline" onClick={goBack}>← Indietro</button>
              <button className="btn-primary" style={{ flex: 1, fontSize: 15 }} onClick={() => onStart(summary())}>
                🔍 Cerca annunci →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
