import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from "react-router-dom"; // Ini sudah benar

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* Bungkus App dengan BrowserRouter di sini */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)