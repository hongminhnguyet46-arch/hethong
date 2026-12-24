import { useCallback, useEffect, useState } from 'react';
import { GateScreen } from './components/GateScreen';
import { SystemWorld } from './components/SystemWorld';
import { playClickChime, playGateClose, setSoundMuted } from './utils/sound';
import type { SystemState, SystemTab } from './types/system';

const SESSION_STORAGE_KEY = 'pmw_session_token';

const PRELOAD_ASSETS = [
  '/assets/aistudio/cua_trai_rieng_ce533270.png',
  '/assets/aistudio/cua_phai_rieng_c36cb35e.png',
  '/assets/aistudio/Gemini_Generated_Image_1e912e1dc414ee69_c4d3aa18.png',
  '/assets/aistudio/Gemini_Generated_Image_0cbacf0a4b4da1ed_74de4feb.png',
  '/assets/aistudio/02_MAIN_GATE_FRAME.png_24d8ad00.png',
  '/assets/aistudio/Ph_o___i_huy_n__o_d__i_tr_ng_t_m_4c670280.png',
  '/assets/aistudio/Th_nh_tr__huy_n__o_d__i_tr_ng_t_m_713d662e.png',
  '/assets/aistudio/Koro-sensei_ph_p_s__h_c_thu_t_huy_n_b__97754a5e.png',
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
  const [sessionToken, setSessionToken] = useState<string | null>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    } catch {
      return null;
    }
  });
  const [systemState, setSystemState] = useState<SystemState | null>(null);
  const [bootstrappingHome, setBootstrappingHome] = useState<boolean>(false);
  const [muted, setMuted] = useState(false);

  // Preload gate & sanctuary artwork for smooth transitions
  useEffect(() => {
    for (const src of PRELOAD_ASSETS) {
      const img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.src = src;
    }
  }, []);

  // Synchronize browser Back/Forward navigation between Opening Page (/) and Home Page (/home/*)
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseLocation(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const persistToken = useCallback((token: string | null) => {
    setSessionToken(token);
    try {
      if (token) {
        window.sessionStorage.setItem(SESSION_STORAGE_KEY, token);
      } else {
        window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Silently initialize session if user lands directly on or refreshes /home* without replaying gate
  useEffect(() => {
    if (route.page !== 'home' || systemState) return;
    let cancelled = false;

    const bootstrapHome = async () => {
      setBootstrappingHome(true);
      try {
        if (sessionToken) {
          const stateRes = await fetch('/api/system/state', {
            headers: { Authorization: `Bearer ${sessionToken}` },
          });
          if (stateRes.ok) {
            const payload = (await stateRes.json()) as { state?: SystemState };
            if (!cancelled && payload.state) {
              setSystemState(payload.state);
              setBootstrappingHome(false);
              return;
            }
          }
        }

        const enterRes = await fetch('/api/system/enter', { method: 'POST' });
        if (enterRes.ok) {
          const data = (await enterRes.json()) as { token?: string; state?: SystemState };
          if (!cancelled && data.token && data.state) {
            persistToken(data.token);
            setSystemState(data.state);
          }
        }
      } finally {
        if (!cancelled) {
          setBootstrappingHome(false);
        }
      }
    };

    void bootstrapHome();
    return () => {
      cancelled = true;
    };
  }, [route.page, sessionToken, systemState, persistToken]);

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
    persistToken(token);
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

  const handleSessionReset = () => {
    persistToken(null);
    setSystemState(null);
    if (route.page !== 'home') {
      navigateTo('/', { page: 'opening', tab: 'roleplay' });
    }
  };

  if (route.page === 'home') {
    if (!sessionToken || !systemState || bootstrappingHome) {
      return (
        <div className="fixed inset-0 flex items-center justify-center bg-[#06040d] text-purple-200">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-purple-400/30 border-t-purple-200" />
            <p className="font-display mt-4 text-xl tracking-wide text-purple-100">
              Đang bước vào Thế Giới Roleplay…
            </p>
          </div>
        </div>
      );
    }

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
