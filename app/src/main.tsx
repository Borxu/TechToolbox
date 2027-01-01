import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Gallery } from './pages/Gallery';
import './styles/index.css';

// The app's own screens come next. Until then, this shows the components.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Gallery />
  </StrictMode>,
);
