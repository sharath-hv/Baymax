import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import ViewSwitch from './ViewSwitch.jsx';
import './fonts.css';
import './index.css';

// ?tab=journal | insights | talk | device opens the app on that screen, like the design files do.
const params = new URLSearchParams(window.location.search);
const startTab = params.get('tab') || 'home';
// ?as=amma opens Amma's own app: the same screens, spoken to her, with a few restrictions.
const role = params.get('as') === 'amma' ? 'amma' : 'family';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ViewSwitch current={role} />
    <div className="stage">
      <App startTab={startTab} role={role} />
    </div>
  </React.StrictMode>
);
