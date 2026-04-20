import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { TitanApp } from './TitanApp';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TitanApp />
  </StrictMode>
);
