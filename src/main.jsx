import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {MoneyProvider} from './Context/MoneyContext.jsx'

createRoot(document.getElementById('root')).render(
  <MoneyProvider>
    <App />
  </MoneyProvider>,
)
