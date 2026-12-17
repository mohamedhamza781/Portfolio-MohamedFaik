import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { getPortfolio } from './services/portfolioService'

if (import.meta.env.VITE_USE_MOCK !== 'true') getPortfolio().catch(() => {})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
