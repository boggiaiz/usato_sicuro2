# UsatoSicuro 🛡️

Web app con AI per trovare auto usate — consulente AI che cerca annunci reali su AutoScout24 e Subito.it.

## Setup locale

```bash
npm install
npm run dev
```

## Deploy su Vercel (come FantaPronostic)

1. Carica la cartella su GitHub come nuovo repository
2. Vai su vercel.com → New Project → importa il repo
3. Framework: **Vite** (rilevato automaticamente)
4. Deploy → done!

## Struttura

```
src/
  App.jsx          # routing home/wizard/chat
  constants.js     # dati statici + system prompt AI
  index.css        # tutti gli stili
  components/
    Home.jsx       # landing page
    Wizard.jsx     # onboarding 4 step
    Chat.jsx       # chat AI con web search
```
