import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { OvationApp } from './OvationApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <OvationApp />
  </StrictMode>
);
