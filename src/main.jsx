import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Root from './Root.jsx'
import { requestPersistentStorage } from './utils/backup'
import { applyFontSize, getSavedFontSize } from './utils/fontSize'
import { listenInstallPrompt, registerServiceWorker } from './utils/pwa'
import { refreshAlerts } from './utils/alerts'
import { readInitialTheme } from './utils/theme'

requestPersistentStorage()
applyFontSize(getSavedFontSize())
// Já na abertura, para a tela do PIN (antes do app) sair no tema certo.
document.documentElement.classList.toggle('dark', readInitialTheme() === 'dark')
registerServiceWorker()
listenInstallPrompt()

// Avisos (RF-30): recalcula ao abrir, ao voltar para o site e ao sair dele,
// para o service worker ter a lista certa quando o site estiver fechado.
refreshAlerts()
document.addEventListener('visibilitychange', () => refreshAlerts())

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
