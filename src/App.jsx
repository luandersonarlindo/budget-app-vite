import { House, Store, UserRound, Wallet } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import RestoreHint from './components/RestoreHint'
import { readPendingInvite } from './utils/spaces'
import ProfilePage from './components/ProfilePage'
import { clearAuthLink, readAuthLink } from './utils/authClient'
import BackupBanner from './components/BackupBanner'
import IosInstallBanner from './components/IosInstallBanner'
import InstallBanner from './components/InstallBanner'
import MoveNoticeBanner from './components/MoveNoticeBanner'
import { isOldSite } from './utils/address'
import PinLock from './components/PinLock'
import DemoBar from './components/DemoBar'
import ProtectionOffers from './components/ProtectionOffers'
import { clearHidden, isUnlocked, lockNow, markHidden, shouldRelock } from './utils/pin'
import FontSizeToggle from './components/FontSizeToggle'
import BudgetModule from './components/BudgetModule'
import BusinessModule from './components/BusinessModule'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar
} from './components/ui/sidebar'
import BottomNav from './components/patterns/BottomNav'

// Item do menu: no celular, escolher a tela fecha a gaveta (crítica de 2026-12-05: ela ficava aberta).
function ModuleButton({ onPick, children, ...props }) {
  const { isMobile, setOpenMobile } = useSidebar()
  return (
    <SidebarMenuButton
      {...props}
      onClick={() => {
        onPick()
        if (isMobile) setOpenMobile(false)
      }}
    >
      {children}
    </SidebarMenuButton>
  )
}

const MODULES = ['budget', 'business', 'profile']

// Destinos da barra inferior do celular (com a palavra escrita). "Início" e "Sobre" saíram; a conta e o resto moram no Perfil.
const BOTTOM_ITEMS = [
  { id: 'budget', label: 'Casa', icon: House },
  { id: 'business', label: 'Negócio', icon: Store },
  { id: 'profile', label: 'Perfil', icon: UserRound }
]

// Quem pede "account" ou "about" (avisos, convites, links antigos) cai no Perfil, na parte certa.
const ALIASES = { account: ['profile', 'conta'], about: ['profile', 'sobre'], profile: ['profile', null], budget: ['budget', null], business: ['business', null] }

function readInitialTarget() {
  // Volta de um link do e-mail ou do Google, ou convite para dividir: abre o Perfil, em "Minha conta".
  if (readAuthLink() || readPendingInvite()) return ['profile', 'conta']
  if (new URLSearchParams(window.location.search).get('tela') === 'sobre') return ['profile', 'sobre']
  try {
    const saved = localStorage.getItem('activeModule')
    // 'home' (o antigo Início) vira a lista de casa.
    if (saved === 'home') return ['budget', null]
    if (ALIASES[saved]) return ALIASES[saved]
    if (MODULES.includes(saved)) return [saved, null]
  } catch {
    // sem armazenamento
  }
  return ['budget', null]
}

function App({ demo = false }) {
  // Sem conta: site antigo (sem API) ou modo exemplo (RF-07).
  const noAccount = isOldSite() || demo
  const [initial] = useState(readInitialTarget)
  const [activeModule, setActiveModuleState] = useState(initial[0])
  const [profileSection, setProfileSection] = useState(initial[1])
  const [unlocked, setUnlocked] = useState(isUnlocked)
  const [authLink] = useState(readAuthLink)
  const handleAuthLink = useCallback(() => clearAuthLink(), [])
  // RF-52: saiu do app (WhatsApp, tela bloqueada) e voltou depois do tempo escolhido: pede o PIN de novo.
  useEffect(() => {
    function onVisibility() {
      if (document.visibilityState === 'hidden') {
        markHidden()
      } else if (shouldRelock()) {
        lockNow()
        setUnlocked(false)
      } else {
        clearHidden()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])
  // Tira o ?tela=sobre do endereço depois de abrir a página.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).has('tela')) clearAuthLink()
  }, [])

  function setActiveModule(target) {
    const [module, section] = ALIASES[target] || ['budget', null]
    setActiveModuleState(module)
    setProfileSection(section)
    try {
      localStorage.setItem('activeModule', module)
    } catch {
      // sem armazenamento
    }
  }

  if (!unlocked) return <PinLock onUnlock={() => setUnlocked(true)} />

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <div className="px-2 py-2">
            <div className="flex items-center gap-2 group-data-[collapsible=icon]:justify-center">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
                <Wallet className="h-4 w-4 text-primary-foreground" />
              </div>
              <div className="group-data-[collapsible=icon]:hidden">
                <div className="text-sm font-semibold leading-tight">Budget App</div>
                <div className="text-xs text-muted-foreground">Dinheiro da casa e do negócio</div>
              </div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <nav aria-label="Telas do app">
            <SidebarMenu>
              <SidebarMenuItem>
                <ModuleButton
                  isActive={activeModule === 'budget'}
                  onPick={() => setActiveModule('budget')}
                >
                  <House className="h-4 w-4" />
                  Dinheiro de casa
                </ModuleButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <ModuleButton
                  isActive={activeModule === 'business'}
                  onPick={() => setActiveModule('business')}
                >
                  <Store className="h-4 w-4" />
                  Meu negócio
                </ModuleButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <ModuleButton
                  isActive={activeModule === 'profile'}
                  onPick={() => setActiveModule('profile')}
                >
                  <UserRound className="h-4 w-4" />
                  Perfil
                </ModuleButton>
              </SidebarMenuItem>
            </SidebarMenu>
            </nav>
          </SidebarGroup>
        </SidebarContent>

      </Sidebar>

      <SidebarInset>
        <div className="flex items-center justify-between gap-2 border-b px-4 py-3 md:justify-end">
          {/* No celular a navegação fica na barra de baixo; aqui fica só a marca. */}
          <div className="flex items-center gap-2 md:hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary">
              <Wallet className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold">Budget App</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <FontSizeToggle />
          </div>
        </div>

        {/* No site antigo, só o aviso de mudança: não faz sentido instalar este endereço. */}
        <MoveNoticeBanner />
        {!isOldSite() && !demo && (
          <>
            <IosInstallBanner />
            <InstallBanner />
          </>
        )}
        {/* Um aviso por vez: a oferta (RF-54/55) tem a vez; sem oferta, o lembrete de salvar cópia. */}
        {demo
          ? <DemoBar />
          : <ProtectionOffers onGo={setActiveModule} module={activeModule === 'profile' && profileSection === 'conta' ? 'account' : activeModule} fallback={isOldSite() ? null : <BackupBanner />} />}

        <div className="px-4 pb-24 pt-4 md:pb-6">
          {activeModule === 'budget' && <RestoreHint onGo={setActiveModule} />}
          {activeModule === 'budget' && <BudgetModule />}
          {activeModule === 'business' && <BusinessModule />}
          {activeModule === 'profile' && (
            <ProfilePage
              section={profileSection}
              onSection={setProfileSection}
              noAccount={noAccount}
              link={authLink}
              onLinkHandled={handleAuthLink}
            />
          )}
        </div>
      </SidebarInset>
      <BottomNav items={BOTTOM_ITEMS} active={activeModule} onPick={setActiveModule} />
    </SidebarProvider>
  )
}

export default App