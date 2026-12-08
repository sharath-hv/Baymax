import React from 'react';
import { createRoot } from 'react-dom/client';
import Clinic from './Clinic.jsx';
import ViewSwitch from './ViewSwitch.jsx';
import './fonts.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ViewSwitch current="clinic" />
    <Clinic />
  </React.StrictMode>
);
