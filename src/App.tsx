import { useCallback, useEffect, useState } from 'react';
import { GateScreen } from './components/GateScreen';
import { SystemWorld } from './components/SystemWorld';
import { playClickChime, playGateClose, setSoundMuted } from './utils/sound';
import type { SystemState, SystemTab } from './types/system';

const PRELOAD_ASSETS = [
  '/assets/aistudio/cua_trai_rieng_ce533270.png',
  '/assets/aistudio/cua_phai_rieng_c36cb35e.png',
  '/assets/aistudio/Gemini_Generated_Image_1e912e1dc414ee69_c4d3aa18.png',
  '/assets/aistudio/free_background_a30bc308.jfif',
  '/assets/aistudio/02_MAIN_GATE_FRAME.png_24d8ad00.png',
  '/assets/aistudio/Ph_o___i_huy_n__o_d__i_tr_ng_t_m_4c670280.png',
  '/assets/aistudio/Th_nh_tr__huy_n__o_d__i_tr_ng_t_m_713d662e.png',
  '/assets/aistudio/Koro-sensei_trong_l__ph_c_h_c_thu_t_177b408d.png',
  '/assets/aistudio/nagisa_shiota_transparent.png',
  '/assets/aistudio/karma_akabane_transparent.png',
  '/assets/aistudio/yuma_isogai_transparent.png',
];

const TAB_PATHS: Record<SystemTab, string> = {
  roleplay: '/home',
  char: '/home/char',
  gallery: '/home/gallery',
  system: '/home/system',
  'my-character': '/home/my-character',
};

interface ParsedRoute {
  page: 'opening' | 'home';
  tab: SystemTab;
}

function parseLocation(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/home' || clean.startsWith('/home/')) {
    const segment = clean.slice('/home'.length).replace(/^\/+/, '');
    if (segment === 'char') return { page: 'home', tab: 'char' };
    if (segment === 'gallery') return { page: 'home', tab: 'gallery' };
    if (segment === 'system') return { page: 'home', tab: 'system' };
    if (segment === 'my-character') return { page: 'home', tab: 'my-character' };
    return { page: 'home', tab: 'roleplay' };
  }
  return { page: 'opening', tab: 'roleplay' };
}

export default function App() {
  const [route, setRoute] = useState<ParsedRoute>(() =>
    parseLocation(window.location.pathname)
  );
  // Session token is held strictly in React memory (never persisted in browser storage).
  const [sessionToken, setSessionToken] = useState<string | null>(null);
  const [systemState, setSystemState] = useState<SystemState | null>(null);
  const [muted, setMuted] = useState(false);

  // Preload gate & sanctuary artwork for smooth transitions
  useEffect(() => {
    for (const src of PRELOAD_ASSETS) {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = src;
    }
  }, []);

  // Synchronize browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseLocation(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = useCallback((nextPath: string, nextRoute: ParsedRoute) => {
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setRoute(nextRoute);
  }, []);

  const handleToggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      setSoundMuted(next);
      if (!next) {
        playClickChime();
      }
      return next;
    });
  };

  const handleEnterSession = (token: string, initialState: SystemState) => {
    setSessionToken(token);
    setSystemState(initialState);
  };

  const handleOpenComplete = () => {
    navigateTo('/home', { page: 'home', tab: 'roleplay' });
  };

  const handleHomeTabChange = (tab: SystemTab) => {
    const targetPath = TAB_PATHS[tab] || '/home';
    navigateTo(targetPath, { page: 'home', tab });
  };

  const handleReturnToGate = () => {
    playGateClose();
    navigateTo('/', { page: 'opening', tab: 'roleplay' });
  };

  const handleLockGate = async () => {
    const currentToken = sessionToken;
    setSessionToken(null);
    setSystemState(null);
    playGateClose();
    navigateTo('/', { page: 'opening', tab: 'roleplay' });
    if (currentToken) {
      try {
        await fetch('/api/system/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${currentToken}` },
        });
      } catch {
        // Ignore network errors during logout
      }
    }
  };

  const handleSessionReset = () => {
    setSessionToken(null);
    setSystemState(null);
    if (route.page !== 'opening') {
      navigateTo('/', { page: 'opening', tab: 'roleplay' });
    }
  };

  // Strictly require an active unlocked session before showing /home
  if (route.page === 'home' && sessionToken && systemState) {
    return (
      <SystemWorld
        token={sessionToken}
        state={systemState}
        activeTab={route.tab}
        onTabChange={handleHomeTabChange}
        muted={muted}
        onToggleMute={handleToggleMute}
        onStateChange={setSystemState}
        onReturnToGate={handleReturnToGate}
        onLockGate={handleLockGate}
        onSessionExpired={handleSessionReset}
      />
    );
  }

  return (
    <GateScreen
      hasSession={Boolean(sessionToken && systemState)}
      muted={muted}
      onToggleMute={handleToggleMute}
      onEnterSession={handleEnterSession}
      onOpenComplete={handleOpenComplete}
    />
  );
}
