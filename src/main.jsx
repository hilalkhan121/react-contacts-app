import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { ContactProvider } from './Context/ContactContext.jsx'

createRoot(document.getElementById('root')).render(
  <ContactProvider>
    <App />
  </ContactProvider>
)
