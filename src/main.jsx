import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { requestPersistentStorage } from './utils/backup'
import { applyFontSize, getSavedFontSize } from './utils/fontSize'
import { listenInstallPrompt, registerServiceWorker } from './utils/pwa'
import { refreshAlerts } from './utils/alerts'

requestPersistentStorage()
applyFontSize(getSavedFontSize())
registerServiceWorker()
listenInstallPrompt()

// Avisos (RF-30): recalcula ao abrir, ao voltar para o site e ao sair dele,
// para o service worker ter a lista certa quando o site estiver fechado.
refreshAlerts()
document.addEventListener('visibilitychange', () => refreshAlerts())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
