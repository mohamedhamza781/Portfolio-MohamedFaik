import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { getPortfolio } from './services/portfolioService'

// Start the (single) data request immediately — before React mounts and
// before any lazy section chunk downloads. It also wakes a sleeping Render
// instance ~as early as physically possible. Components reuse this promise.
if (import.meta.env.VITE_USE_MOCK !== 'true') getPortfolio().catch(() => {})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
