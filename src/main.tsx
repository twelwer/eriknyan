import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { AuthWrapper } from './context/AuthContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <AuthWrapper>
            <App />
        </AuthWrapper>
    </StrictMode>
);
