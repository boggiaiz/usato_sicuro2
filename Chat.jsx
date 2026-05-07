import { useState, useRef, useEffect } from 'react';
import { SYSTEM_PROMPT } from '../constants.js';

// Parse AI text and extract annuncio blocks
function parseMessage(text) {
  const annunci = [];
  const regex = /ANNUNCIO_START([\s\S]*?)ANNUNCIO_END/g;
  let match;
  while ((match = regex.exec(text)) !== null) {
    const block = match[1];
    const get = (key) => { const m = block.match(new RegExp(key + ':\\s*(.+)')); return m ? m[1].trim() : ''; };
    annunci.push({ titolo: get('titolo'), prezzo: get('prezzo'), dettagli: get('dettagli'), url: get('url') });
  }
  const clean = text.replace(/ANNUNCIO_START[\s\S]*?ANNUNCIO_END/g, '').replace(/\nIMAGINI:.*$/m, '').trim();
  const models = (() => {
    const m = text.match(/IMMAGINI:\s*(.+)$/m);
    if (!m) return [];
    return [...m[1].matchAll(/\[([^\]]+)\]/g)].map(x => x[1].trim());
  })();
  return { clean, annunci, models };
}

function renderText(text) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={i}>
        {parts.map((p, j) =>
          p.startsWith('**') && p.endsWith('**')
            ? <strong key={j} style={{ color: 'var(--white)' }}>{p.slice(2, -2)}</strong>
            : <span key={j}>{p}</span>
        )}
        <br />
      </span>
    );
  });
}

function AnnuncioCard({ a }) {
  return (
    <div className="annuncio-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8, flexWrap: 'wrap' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--white)' }}>🚗 {a.titolo}</div>
        {a.prezzo && <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 15, color: 'var(--accent)', whiteSpace: 'nowrap' }}>{a.prezzo}</div>}
      </div>
      {a.dettagli && <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 5 }}>📍 {a.dettagli}</div>}
      {a.url && (
        <a href={a.url} target="_blank" rel="noopener noreferrer" className="annuncio-link">
          Apri annuncio →
        </a>
      )}
    </div>
  );
}

async function fetchImages(query) {
  try {
    const r = await fetch(`https://api.unsplash.com/search/photos?query=${encodeURIComponent(query + ' car')}&per_page=2&orientation=landscape&client_id=sP8BuaJqJH1c6kBhZ1N8kFBixNXoIApLBVjjmT7RAag`);
    if (!r.ok) throw new Error();
    const d = await r.json();
    return (d.results || []).map(x => ({ url: x.urls.small, alt: x.alt_description || query, model: query }));
  } catch {
    return [{ url: `https://source.unsplash.com/featured/600x400/?${encodeURIComponent(query)},car`, alt: query, model: query }];
  }
}

export default function Chat({ summary, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages, loading]);

  useEffect(() => {
    const greeting = {
      role: 'assistant', text: 'Ciao! 👋 Sono il consulente AI di Usato Sicuro. Sto cercando gli annunci migliori per te su AutoScout24 e Subito.it!',
      annunci: [], images: [],
    };
    setMessages([greeting]);
    if (summary) {
      const userMsg = `Cerca annunci reali per: ${summary}. Mostrami i migliori con link diretto.`;
      setTimeout(() => callAI(userMsg, [greeting]), 300);
    }
  }, []);

  const callAI = async (text, base) => {
    const msgs = base || messages;
    const next = [...msgs, { role: 'user', text, annunci: [], images: [] }];
    setMessages(next);
    setInput('');
    setLoading(true);
    try {
      const apiMsgs = next.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text }));
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          system: SYSTEM_PROMPT,
          tools: [{ type: 'web_search_20250305', name: 'web_search' }],
          messages: apiMsgs,
        }),
      });
      const data = await res.json();
      const raw = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n').trim()
        || 'Non ho trovato risultati. Prova a riformulare la ricerca.';
      const { clean, annunci, models } = parseMessage(raw);
      let images = [];
      if (models.length) {
        const results = await Promise.all(models.slice(0, 3).map(fetchImages));
        images = results.flat();
      }
      setMessages(prev => [...prev, { role: 'assistant', text: clean, annunci, images }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: 'Errore di connessione. Riprova tra un momento.', annunci: [], images: [] }]);
    } finally {
      setLoading(false);
    }
  };

  const send = () => { if (input.trim() && !loading) callAI(input.trim()); };

  return (
    <div style={{ position: 'fixed', top: 54, left: 0, right: 0, bottom: 0, display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>

      {/* Chat header */}
      <div style={{ flexShrink: 0, padding: '9px 14px', borderBottom: '1px solid var(--border)', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <div style={{ width: 34, height: 34, borderRadius: 9, background: 'var(--glow)', border: '1px solid rgba(45,212,191,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 17 }}>🤖</div>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--white)', fontSize: 13 }}>Consulente AI</div>
            <div style={{ fontSize: 10, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--success)', display: 'inline-block' }} />
              Online · Cerca su AutoScout24 & Subito
            </div>
          </div>
        </div>
        {summary && (
          <div style={{ fontSize: 10, color: 'var(--accent)', maxWidth: 140, textAlign: 'right', lineHeight: 1.4, opacity: .9 }}>
            {summary.split(' · ').slice(0, 2).join(' · ')}
          </div>
        )}
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 13px', display: 'flex', flexDirection: 'column', gap: 13 }}>
        {messages.map((m, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: m.role === 'user' ? 'flex-end' : 'flex-start' }}>
            {m.role === 'assistant' && <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 3, paddingLeft: 3 }}>UsatoSicuro AI</div>}

            {m.role === 'user'
              ? <div className="bub-user">{m.text}</div>
              : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxWidth: '92%' }}>
                  {m.text && <div className="bub-ai">{renderText(m.text)}</div>}
                  {m.annunci?.map((a, j) => <AnnuncioCard key={j} a={a} />)}
                  {m.images?.length > 0 && (
                    <div style={{ display: 'flex', gap: 9, flexWrap: 'wrap' }}>
                      {m.images.map((img, j) => (
                        <div key={j} style={{ borderRadius: 10, overflow: 'hidden', border: '1px solid var(--border)', flex: '1 1 130px', minWidth: 120, maxWidth: 190 }}>
                          <img src={img.url} alt={img.alt} style={{ width: '100%', height: 100, objectFit: 'cover', display: 'block' }}
                            onError={e => { e.target.parentNode.style.display = 'none'; }} />
                          <div style={{ padding: '4px 8px', fontSize: 10, color: 'var(--muted)', background: 'var(--surface)', fontWeight: 500 }}>{img.model}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            }
          </div>
        ))}

        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ fontSize: 10, color: 'var(--muted)', marginBottom: 3, paddingLeft: 3 }}>UsatoSicuro AI</div>
            <div className="bub-ai" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div className="spinner" />
              <span style={{ color: 'var(--muted)', fontSize: 13 }}>Cerco annunci su AutoScout24 e Subito…</span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ flexShrink: 0, borderTop: '1px solid var(--border)', background: 'var(--surface)', padding: '9px 13px 13px' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 8 }}>
          {['Mostra altri annunci', 'Qual è il migliore?', 'Cosa controllare prima di comprare?'].map(s => (
            <button key={s} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 20, padding: '5px 11px', fontSize: 11, color: 'var(--muted)', cursor: 'pointer', fontFamily: 'var(--font-body)' }}
              onClick={() => setInput(s)}>{s}</button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 9, alignItems: 'flex-end' }}>
          <textarea ref={inputRef} className="chat-input"
            placeholder="Scrivi cosa cerchi o chiedi qualcosa…"
            value={input} onChange={e => setInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } }}
            rows={2} />
          <button className="btn-primary" style={{ padding: '13px 15px', fontSize: 18, flexShrink: 0, height: 50, borderRadius: 10 }}
            onClick={send} disabled={loading || !input.trim()}>
            {loading ? <div className="spinner" /> : '→'}
          </button>
        </div>
      </div>
    </div>
  );
}
