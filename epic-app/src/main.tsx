import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { EpicApp } from './EpicApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EpicApp />
  </StrictMode>
);
