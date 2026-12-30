import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ClubSystemProvider} from './context/ClubSystemContext';
import './index.css';

if (typeof window !== 'undefined') {
  const prevGmAuthFailure = (window as any).gm_authFailure;
  (window as any).gm_authFailure = () => {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    if (typeof prevGmAuthFailure === 'function') prevGmAuthFailure();
  };
  const origError = console.error;
  console.error = (...args: unknown[]) => {
    origError.apply(console, args);
    const msg = args.map((a) => String(a)).join(' ');
    if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  };
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClubSystemProvider>
      <App />
    </ClubSystemProvider>
  </StrictMode>,
);
