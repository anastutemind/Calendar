import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fonts.css'
import './choices.css'
import './index.css'
import './designs/tokens.css'
import './designs/month.css'
import './designs/pages.css'
import './designs/marble.css'
import './designs/marble-pages.css'
import './designs/flat.css'
import './designs/inner.css'
import './designs/settings-pages.css'
import './designs/stone-pages.css'
import './designs/scenes.css'
import './designs/event-pages.css'
import './designs/sync-pages.css'
import './designs/sideways.css'
import './designs/wide-pages.css'
import './designs/wide-marble.css'
import './designs/wide-tide.css'
import './designs/wide-poster.css'
import './designs/wide-matter.css'
import './designs/wide-wall.css'
import './designs/wide-tiles.css'
import './designs/own-day.css'
import App from './App.tsx'

function begin() {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

// A phone that is busy can run the page before it has given it any room, and nothing can be laid out in none.
if (window.innerWidth > 0) begin();
else {
  const look = setInterval(() => { if (window.innerWidth > 0) { clearInterval(look); begin(); } }, 30);
}
