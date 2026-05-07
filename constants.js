export const BODY_TYPES = [
  { id: 'suv',      label: 'SUV',           icon: '🚙' },
  { id: 'berlina',  label: 'Berlina',        icon: '🚗' },
  { id: 'coupe',    label: 'Coupé',          icon: '🏎️' },
  { id: 'compatta', label: 'Compatta',       icon: '🚘' },
  { id: 'station',  label: 'Station Wagon',  icon: '🚐' },
  { id: 'mono',     label: 'Monovolume',     icon: '🚌' },
  { id: 'cabrio',   label: 'Cabrio',         icon: '🌬️' },
  { id: 'pickup',   label: 'Pick-up',        icon: '🛻' },
];

export const FUELS = [
  { id: 'benz', label: 'Benzina',        icon: '⛽' },
  { id: 'dies', label: 'Diesel',         icon: '🛢️' },
  { id: 'hyb',  label: 'Full Hybrid',    icon: '⚡' },
  { id: 'mhev', label: 'Mild Hybrid',    icon: '🔋' },
  { id: 'phev', label: 'Plug-in Hybrid', icon: '🔌' },
  { id: 'el',   label: 'Elettrico',      icon: '🔆' },
  { id: 'gpl',  label: 'GPL',            icon: '🟢' },
  { id: 'met',  label: 'Metano',         icon: '💨' },
];

export const KM_OPTS = [
  '< 30.000 km',
  '< 60.000 km',
  '< 100.000 km',
  '< 150.000 km',
  'Qualsiasi',
];

export const BUDGET_OPTS = [
  '< 5.000€',
  '5.000–10.000€',
  '10.000–15.000€',
  '15.000–20.000€',
  '20.000–30.000€',
  '30.000€+',
];

export const YEARS = Array.from({ length: 11 }, (_, i) => String(2015 + i));

export const PORTALS = ['AutoScout24', 'Subito.it', 'AutoTrader', 'La Pulce', 'Quattroruote', 'Mobile.de'];

export const SYSTEM_PROMPT = `Sei il consulente AI di "Usato Sicuro", agenzia italiana per auto usate. Hai accesso a web search e DEVI usarlo per trovare annunci reali.

COMPORTAMENTO:
- Quando l'utente descrive cosa cerca, usa SEMPRE web_search per trovare annunci reali su autoscout24.it e subito.it.
- Mostra i MIGLIORI 3-5 annunci trovati con queste info per ognuno:
  ANNUNCIO_START
  titolo: [Marca Modello Anno]
  prezzo: [Prezzo]
  dettagli: [km] km · [Carburante] · [Città se disponibile]
  url: [URL completo]
  ANNUNCIO_END
- Dopo gli annunci dai un breve commento su quale preferire e perché.
- Se non trovi annunci reali dillo chiaramente e suggerisci come cercare manualmente.
- NON inventare annunci, prezzi o URL.
- NON dire mai che non puoi cercare: hai web search, USALO sempre.
- Rispondi in italiano.
- Se menzioni modelli specifici senza annunci, aggiungi in fondo (non commentarla):
  IMMAGINI: [Marca Modello Anno], [Marca Modello Anno]`;
