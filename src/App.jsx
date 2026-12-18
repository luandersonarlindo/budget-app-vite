import { House, Info, LayoutGrid, Menu, Store, UserRound, Wallet } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import Home from './components/Home'
import { hasUserData } from './utils/backup'
import { readPendingInvite } from './utils/spaces'
import AboutPage from './components/AboutPage'
import AccountPage from './components/AccountPage'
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
import ThemeToggle from './components/ThemeToggle'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  useSidebar
} from './components/ui/sidebar'
import { Button } from './components/ui/button'
import BottomNav from './components/patterns/BottomNav'

// Botão do menu com a palavra escrita (RF-05): o ícone sozinho não era reconhecido.
function MenuButton() {
  const { toggleSidebar } = useSidebar()
  return (
    <Button variant="outline" size="sm" className="max-md:hidden" onClick={toggleSidebar}>
      <Menu className="h-4 w-4" />
      Menu
    </Button>
  )
}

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

const MODULES = ['home', 'budget', 'business', 'about', 'account']

// Destinos da barra inferior do celular (até 5, com a palavra escrita). "Minha conta" só existe com conta.
function bottomItems(noAccount) {
  return [
    { id: 'home', label: 'Início', icon: LayoutGrid },
    { id: 'budget', label: 'Casa', icon: House },
    { id: 'business', label: 'Negócio', icon: Store },
    ...(noAccount ? [] : [{ id: 'account', label: 'Conta', icon: UserRound }]),
    { id: 'about', label: 'Sobre', icon: Info }
  ]
}

// Primeira visita sem dados: a tela de início com dois cartões (RF-05).
// Depois, abre no último módulo usado.
function readInitialModule() {
  // Volta de um link do e-mail ou do Google: abre "Minha conta". Link da vitrine (?tela=sobre): "Sobre".
  if (readAuthLink()) return 'account'
  // Chegou por um convite para dividir: abre "Minha conta", onde ele aparece.
  if (readPendingInvite()) return 'account'
  if (new URLSearchParams(window.location.search).get('tela') === 'sobre') return 'about'
  try {
    const saved = localStorage.getItem('activeModule')
    if (MODULES.includes(saved)) return saved
  } catch {
    // sem armazenamento
  }
  return hasUserData() ? 'budget' : 'home'
}

function App({ demo = false }) {
  // Sem conta: site antigo (sem API) ou modo exemplo (RF-07).
  const noAccount = isOldSite() || demo
  const [activeModule, setActiveModuleState] = useState(readInitialModule)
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

  function setActiveModule(module) {
    setActiveModuleState(module)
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
                  isActive={activeModule === 'home'}
                  onPick={() => setActiveModule('home')}
                >
                  <LayoutGrid className="h-4 w-4" />
                  Início
                </ModuleButton>
              </SidebarMenuItem>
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
              {/* O site antigo (GitHub Pages) não tem API: lá não existe conta. */}
              {!noAccount && (
                <SidebarMenuItem>
                  <ModuleButton
                    isActive={activeModule === 'account'}
                    onPick={() => setActiveModule('account')}
                  >
                    <UserRound className="h-4 w-4" />
                    Minha conta
                  </ModuleButton>
                </SidebarMenuItem>
              )}
              <SidebarMenuItem>
                <ModuleButton
                  isActive={activeModule === 'about'}
                  onPick={() => setActiveModule('about')}
                >
                  <Info className="h-4 w-4" />
                  Sobre e privacidade
                </ModuleButton>
              </SidebarMenuItem>
            </SidebarMenu>
            </nav>
          </SidebarGroup>
        </SidebarContent>

        <SidebarSeparator />
        {/* "Tela escura" fica aqui: é uma escolha feita uma vez, e o topo de toda tela ficava com três botões. */}
        <SidebarFooter className="group-data-[collapsible=icon]:hidden">
          <ThemeToggle />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
          <MenuButton />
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
        {!isOldSite() && (
          <>
            <IosInstallBanner />
            <InstallBanner />
          </>
        )}
        {/* Um aviso por vez: a oferta (RF-54/55) tem a vez; sem oferta, o lembrete de salvar cópia. */}
        {demo
          ? <DemoBar />
          : <ProtectionOffers onGo={setActiveModule} module={activeModule} fallback={isOldSite() ? null : <BackupBanner />} />}

        <div className="px-4 pb-24 pt-4 md:pb-6">
          {activeModule === 'home' && <Home onChoose={setActiveModule} />}
          {activeModule === 'budget' && <BudgetModule />}
          {activeModule === 'business' && <BusinessModule />}
          {activeModule === 'about' && <AboutPage />}
          {activeModule === 'account' && !noAccount && (
            <AccountPage link={authLink} onLinkHandled={handleAuthLink} onOpenAbout={() => setActiveModule('about')} />
          )}
        </div>
      </SidebarInset>
      <BottomNav items={bottomItems(noAccount)} active={activeModule} onPick={setActiveModule} />
    </SidebarProvider>
  )
}

export default App