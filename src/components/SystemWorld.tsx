import { useEffect, useState } from 'react';
import { Lock, Volume2, VolumeX, X } from 'lucide-react';
import { CharacterEditorModal } from './CharacterEditorModal';
import { CharVaultView } from './CharVaultView';
import { GalleryView } from './GalleryView';
import {
  MyCharacterView,
  roleplayCharToUserChar,
  userCharToRoleplayChar,
} from './MyCharacterView';
import { ParticleField } from './ParticleField';
import { RoleplayPortalView } from './RoleplayPortalView';
import { SystemRulesView } from './SystemRulesView';
import { WorldCharacterDetailView } from './WorldCharacterDetailView';
import {
  CHARACTER_BACKDROP_MAP,
  CITADEL_BACKDROP_SRC,
  GOJO_PORTRAIT_SRC,
  HAN_BOI_THAP_PORTRAIT_SRC,
  HARRY_POTTER_PORTRAIT_SRC,
  INITIAL_FACTIONS,
  INITIAL_GALLERY_ENTRIES,
  INITIAL_LOCATIONS,
  INITIAL_RACES,
  INITIAL_RELATIONSHIPS,
  INITIAL_ROLEPLAY_CHARACTERS,
  INITIAL_SYSTEM_ABILITIES,
  INITIAL_SYSTEM_ITEMS,
  INITIAL_USER_CHARACTERS,
  INITIAL_WORLDS,
  KORO_SENSEI_PORTRAIT_SRC,
  NARUTO_KONOHA_BACKDROP_SRC,
  NATRA_PORTRAIT_SRC,
  QUAN_THUONG_TIEU_PORTRAIT_SRC,
  ROLEPLAY_GUIDE,
  SYSTEM_COMBAT_MECHANICS,
  SYSTEM_REALM_TIERS,
  SYSTEM_SPECIAL_MECHANICS,
  TRUONG_DICH_PORTRAIT_SRC,
  WORLD_COMPANION_IDS,
  WORLD_COMPANIONS,
} from '../data/worldData';
import {
  loadActiveCharacterId,
  loadPersistedFactions,
  loadPersistedGallery,
  loadPersistedLocations,
  loadPersistedRaces,
  loadPersistedRelationships,
  loadPersistedRoster,
  loadPersistedSystemAbilities,
  loadPersistedSystemItems,
  loadPersistedTurns,
  loadPersistedUserChars,
  loadPersistedWorldCompanions,
  loadPersistedWorlds,
  saveActiveCharacterId,
  savePersistedFactions,
  savePersistedGallery,
  savePersistedLocations,
  savePersistedRaces,
  savePersistedRelationships,
  savePersistedRoster,
  savePersistedSystemAbilities,
  savePersistedSystemItems,
  savePersistedTurns,
  savePersistedUserChars,
  savePersistedWorldCompanions,
  savePersistedWorlds,
} from '../utils/characterStore';
import { playClickChime } from '../utils/sound';
import type {
  FactionItem,
  GalleryEntry,
  LocationItem,
  RaceItem,
  RelationshipItem,
  RoleplayCharacter,
  SystemAbilityItem,
  SystemItemEntry,
  SystemState,
  SystemTab,
  UserCharacter,
  UserRoleplayTurn,
  WorldItem,
} from '../types/system';

interface SystemWorldProps {
  token: string;
  state: SystemState;
  activeTab: SystemTab;
  onTabChange: (tab: SystemTab) => void;
  muted: boolean;
  onToggleMute: () => void;
  onStateChange: (nextState: SystemState) => void;
  onReturnToGate: () => void;
  onLockGate?: () => void;
  onSessionExpired: () => void;
}

const TOP_MENU_ITEMS: { id: SystemTab; label: string }[] = [
  { id: 'roleplay', label: 'ROLEPLAY' },
  { id: 'char', label: 'CHAR' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'system', label: 'SYSTEM' },
  { id: 'my-character', label: 'USER' },
];

export function SystemWorld({
  activeTab,
  onTabChange,
  muted,
  onToggleMute,
  onReturnToGate,
  onLockGate,
}: SystemWorldProps) {
  const [notice, setNotice] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [detailView, setDetailView] = useState<{
    charId: string;
    returnTab: SystemTab;
  } | null>(null);
  const [detailEditorChar, setDetailEditorChar] = useState<RoleplayCharacter | null>(null);
  const [selectedUserCharId, setSelectedUserCharId] = useState<string | null>(null);
  const [detailEditorUserChar, setDetailEditorUserChar] = useState<UserCharacter | null>(null);

  // Shared & synchronized persistent datasets
  const [characters, setCharacters] = useState<RoleplayCharacter[]>(INITIAL_ROLEPLAY_CHARACTERS);
  const [worldCompanions, setWorldCompanions] =
    useState<RoleplayCharacter[]>(WORLD_COMPANIONS);
  const [activeCharacterId, setActiveCharacterId] = useState<string>(
    INITIAL_ROLEPLAY_CHARACTERS[0]?.id || 'koro-sensei'
  );
  const [userCharacters, setUserCharacters] = useState<UserCharacter[]>(
    INITIAL_USER_CHARACTERS.slice(0, 3)
  );
  const [turnsByChar, setTurnsByChar] = useState<Record<string, UserRoleplayTurn[]>>({});
  const [worlds, setWorlds] = useState<WorldItem[]>(INITIAL_WORLDS);
  const [factions, setFactions] = useState<FactionItem[]>(INITIAL_FACTIONS);
  const [races, setRaces] = useState<RaceItem[]>(INITIAL_RACES);
  const [locations, setLocations] = useState<LocationItem[]>(INITIAL_LOCATIONS);
  const [relationships, setRelationships] = useState<RelationshipItem[]>(INITIAL_RELATIONSHIPS);
  const [galleryEntries, setGalleryEntries] = useState<GalleryEntry[]>(INITIAL_GALLERY_ENTRIES);
  const [systemAbilities, setSystemAbilities] = useState<SystemAbilityItem[]>(
    INITIAL_SYSTEM_ABILITIES
  );
  const [systemItems, setSystemItems] = useState<SystemItemEntry[]>(INITIAL_SYSTEM_ITEMS);

  // Hydrate all IndexedDB persistent stores once on mount
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const [
        savedRoster,
        savedActiveId,
        savedUserChars,
        savedTurns,
        savedWorlds,
        savedFactions,
        savedRaces,
        savedLocations,
        savedRels,
        savedGallery,
        savedAbilities,
        savedItems,
        savedCompanions,
      ] = await Promise.all([
        loadPersistedRoster(),
        loadActiveCharacterId(),
        loadPersistedUserChars(),
        loadPersistedTurns(),
        loadPersistedWorlds(),
        loadPersistedFactions(),
        loadPersistedRaces(),
        loadPersistedLocations(),
        loadPersistedRelationships(),
        loadPersistedGallery(),
        loadPersistedSystemAbilities(),
        loadPersistedSystemItems(),
        loadPersistedWorldCompanions(),
      ]);

      if (cancelled) return;

      if (savedRoster && savedRoster.length > 0) {
        const defaultById = new Map(INITIAL_ROLEPLAY_CHARACTERS.map((dc) => [dc.id, dc]));
        const legacyWorldNames = new Set([
          'Quảng Trường Cổng Trời & Thánh Trì',
          'Học Viện Ma Pháp & Thư Viện Mật Ấn',
          'Pháo Đài Trăng Tím',
        ]);
        const normalizedRoster = savedRoster.map((c) => {
          let next = c;
          if (next.id === 'haruka-sakura' && (next.auraColor as string) === 'green-white') {
            next = { ...next, auraColor: 'green-yellow' as const };
          }
          if (next.id === 'quan-thuong-tieu' && (next.auraColor as string) === 'black-gold') {
            next = { ...next, auraColor: 'white-blue' as const };
          }
          const def = defaultById.get(next.id);
          if (
            def &&
            (legacyWorldNames.has(next.worldName || '') ||
              (next.id !== 'naruto-uzumaki' && next.worldId === 'world-cong-troi'))
          ) {
            next = {
              ...next,
              worldId: def.worldId,
              worldName: def.worldName,
              worldDescription: def.worldDescription,
            };
          }
          if (
            next.id === 'natra' &&
            next.imageUrl === '/assets/aistudio/_nh_ChatGPT_15_18_57_24_thg_12__2026_f47bfb0c.png'
          ) {
            next = { ...next, imageUrl: NATRA_PORTRAIT_SRC };
          }
          if (
            next.id === 'truong-dich' &&
            next.imageUrl === '/assets/aistudio/Ph_p_s__b_ng_gi__gi_a_tinh_th__b_ng_4cad9498.png'
          ) {
            next = { ...next, imageUrl: TRUONG_DICH_PORTRAIT_SRC };
          }
          if (
            next.id === 'han-boi-thap' &&
            next.imageUrl === '/assets/aistudio/B_ch_Ph_t_Ph_p_S__V__Tr__dc6b9a13.png'
          ) {
            next = { ...next, imageUrl: HAN_BOI_THAP_PORTRAIT_SRC };
          }
          if (
            next.id === 'quan-thuong-tieu' &&
            next.imageUrl === '/assets/aistudio/Nam_Nh_n_H_c_Kim_Wuxia_Ki_u_H_nh_3cd0437b.png'
          ) {
            next = { ...next, imageUrl: QUAN_THUONG_TIEU_PORTRAIT_SRC };
          }
          if (
            next.id === 'gojo-satoru' &&
            next.imageUrl === '/assets/aistudio/Gojo_Satoru_v_i_m_i_t_c_b_c_uy_nghi_m_6186da2a.png'
          ) {
            next = { ...next, imageUrl: GOJO_PORTRAIT_SRC };
          }
          if (
            next.id === 'harry-potter' &&
            next.imageUrl === '/assets/aistudio/Ph_p_s__tr___o_cho_ng_Gryffindor_de351d90.png'
          ) {
            next = { ...next, imageUrl: HARRY_POTTER_PORTRAIT_SRC };
          }
          if (
            next.id === 'koro-sensei' &&
            (next.imageUrl === '/assets/aistudio/Koro-sensei_ph_p_s__h_c_thu_t_huy_n_b__97754a5e.png' ||
              next.imageUrl === '/assets/aistudio/Koro-sensei_v_i_s_ch_v__m__t_t_nghi_p_b9800c21.png')
          ) {
            next = { ...next, imageUrl: KORO_SENSEI_PORTRAIT_SRC };
          }
          return next;
        });
        const migratedCompanionsFromRoster = normalizedRoster.filter((c) =>
          WORLD_COMPANION_IDS.has(c.id)
        );
        const mainRosterOnly = normalizedRoster.filter(
          (c) => !WORLD_COMPANION_IDS.has(c.id)
        );
        const existingIds = new Set(mainRosterOnly.map((c) => c.id));
        const missingDefaults = INITIAL_ROLEPLAY_CHARACTERS.filter(
          (c) => !existingIds.has(c.id)
        );
        if (missingDefaults.length > 0) {
          setCharacters([...mainRosterOnly, ...missingDefaults]);
        } else {
          setCharacters(mainRosterOnly);
        }
        if (savedActiveId && !WORLD_COMPANION_IDS.has(savedActiveId)) {
          setActiveCharacterId(savedActiveId);
        } else {
          setActiveCharacterId('koro-sensei');
        }

        // Hydrate companions (preserving any edits previously saved in roster or companion store)
        const companionMap = new Map<string, RoleplayCharacter>(
          WORLD_COMPANIONS.map((c) => [c.id, c])
        );
        for (const c of migratedCompanionsFromRoster) {
          companionMap.set(c.id, c);
        }
        if (savedCompanions && savedCompanions.length > 0) {
          for (const c of savedCompanions) {
            companionMap.set(c.id, c);
          }
        }
        setWorldCompanions(Array.from(companionMap.values()));
      } else {
        if (savedActiveId && !WORLD_COMPANION_IDS.has(savedActiveId)) {
          setActiveCharacterId(savedActiveId);
        }
        if (savedCompanions && savedCompanions.length > 0) {
          const companionMap = new Map<string, RoleplayCharacter>(
            WORLD_COMPANIONS.map((c) => [c.id, c])
          );
          for (const c of savedCompanions) {
            companionMap.set(c.id, c);
          }
          setWorldCompanions(Array.from(companionMap.values()));
        }
      }
      if (savedUserChars && savedUserChars.length > 0) {
        setUserCharacters(savedUserChars.slice(0, 3));
      }
      if (savedTurns) setTurnsByChar(savedTurns);
      if (savedWorlds && savedWorlds.length > 0) {
        const updatedSavedWorlds = savedWorlds.map((w) =>
          w.id === 'world-cong-troi' || w.name === 'Quảng Trường Cổng Trời & Thánh Trì'
            ? {
                ...w,
                name: 'Làng Lá, Thế giới Ninja',
                atmosphere: 'Yên bình · Tượng đá Hokage · Hỏa Chí bất diệt',
                rulerOrGuardian: 'Hokage Làng Lá',
                description:
                  'Ngôi làng shinobi trù phú ẩn mình giữa rừng cây xanh dưới vách đá khắc gương mặt các đời Hokage, nơi tinh thần Hỏa Chí được truyền nối qua bao thế hệ.',
                laws: 'Mọi nhẫn giả bước vào Làng Lá đều phải tôn trọng Hỏa Chí và bảo vệ sự bình yên của dân làng.',
                imageUrl: NARUTO_KONOHA_BACKDROP_SRC,
              }
            : w
        );
        const existingWorldIds = new Set(updatedSavedWorlds.map((w) => w.id));
        const missingWorlds = INITIAL_WORLDS.filter((w) => !existingWorldIds.has(w.id));
        setWorlds([...missingWorlds, ...updatedSavedWorlds]);
      }
      if (savedFactions && savedFactions.length > 0) setFactions(savedFactions);
      if (savedRaces && savedRaces.length > 0) setRaces(savedRaces);
      if (savedLocations && savedLocations.length > 0) {
        setLocations(
          savedLocations.map((loc) =>
            loc.id === 'quang-truong-cong-troi' ||
            loc.name === 'Quảng Trường Cổng Trời & Thánh Trì'
              ? {
                  ...loc,
                  name: 'Làng Lá, Thế giới Ninja',
                  atmosphere: 'Yên bình · Tượng đá Hokage · Hỏa Chí bất diệt',
                  description:
                    'Ngôi làng shinobi trù phú ẩn mình giữa rừng cây xanh dưới vách đá khắc gương mặt các đời Hokage, nơi tinh thần Hỏa Chí được truyền nối qua bao thế hệ.',
                }
              : loc
          )
        );
      }
      if (savedRels && savedRels.length > 0) setRelationships(savedRels);
      if (savedGallery && savedGallery.length > 0) {
        setGalleryEntries(
          savedGallery.map((g) =>
            g.id === 'gal-world-2'
              ? {
                  ...g,
                  title: 'Làng Lá, Thế giới Ninja',
                  subtitle: 'Làng Lá Konoha · Dưới tượng đá các Hokage',
                  description:
                    'Quang cảnh ngôi làng nhẫn giả rực rỡ dưới nắng ấm cùng vách đá khắc gương mặt các đời Hokage.',
                  imageUrl: NARUTO_KONOHA_BACKDROP_SRC,
                }
              : g
          )
        );
      }
      if (savedAbilities && savedAbilities.length > 0) setSystemAbilities(savedAbilities);
      if (savedItems && savedItems.length > 0) setSystemItems(savedItems);

      setHydrated(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-persist mutations back into IndexedDB
  useEffect(() => {
    if (!hydrated) return;
    void savePersistedRoster(characters);
  }, [characters, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void saveActiveCharacterId(activeCharacterId);
  }, [activeCharacterId, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedUserChars(userCharacters);
  }, [userCharacters, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedTurns(turnsByChar);
  }, [turnsByChar, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedWorlds(worlds);
  }, [worlds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedFactions(factions);
  }, [factions, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedRaces(races);
  }, [races, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedLocations(locations);
  }, [locations, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedRelationships(relationships);
  }, [relationships, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedGallery(galleryEntries);
  }, [galleryEntries, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedSystemAbilities(systemAbilities);
  }, [systemAbilities, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedSystemItems(systemItems);
  }, [systemItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    void savePersistedWorldCompanions(worldCompanions);
  }, [worldCompanions, hydrated]);

  // Shareable per-character URL hash routing (#char=<id>)
  useEffect(() => {
    if (!hydrated) return;
    const syncFromHash = () => {
      const match = window.location.hash.match(/^#char=([^&]+)/);
      if (!match) return;
      const decodedId = decodeURIComponent(match[1]);
      if (
        characters.some((c) => c.id === decodedId) ||
        worldCompanions.some((c) => c.id === decodedId)
      ) {
        setDetailView((curr) =>
          curr?.charId === decodedId
            ? curr
            : { charId: decodedId, returnTab: activeTab === 'roleplay' ? 'roleplay' : 'char' }
        );
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [hydrated, characters, worldCompanions, activeTab]);

  useEffect(() => {
    if (!hydrated) return;
    if (detailView) {
      const nextHash = `#char=${encodeURIComponent(detailView.charId)}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, '', nextHash);
      }
    } else if (window.location.hash.startsWith('#char=')) {
      window.history.replaceState(
        null,
        '',
        `${window.location.pathname}${window.location.search}`
      );
    }
  }, [detailView, hydrated]);

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((curr) => (curr === msg ? '' : curr));
    }, 3200);
  };

  const handleTabChange = (tab: SystemTab) => {
    if (tab === activeTab && !detailView && !selectedUserCharId) return;
    playClickChime();
    setDetailView(null);
    setSelectedUserCharId(null);
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveSharedCharacter = (
    savedChar: RoleplayCharacter,
    ensureWorld?: WorldItem
  ) => {
    if (WORLD_COMPANION_IDS.has(savedChar.id)) {
      setWorldCompanions((prev) => {
        const exists = prev.some((c) => c.id === savedChar.id);
        return exists
          ? prev.map((c) => (c.id === savedChar.id ? savedChar : c))
          : [...prev, savedChar];
      });
    } else {
      setCharacters((prev) => {
        const exists = prev.some((c) => c.id === savedChar.id);
        return exists
          ? prev.map((c) => (c.id === savedChar.id ? savedChar : c))
          : [...prev, savedChar];
      });
    }

    if (ensureWorld) {
      setWorlds((prev) => {
        const exists = prev.some((w) => w.id === ensureWorld.id);
        return exists
          ? prev.map((w) => (w.id === ensureWorld.id ? ensureWorld : w))
          : [...prev, ensureWorld];
      });
    }
  };

  const handleSyncSaveWorlds = (nextWorlds: WorldItem[]) => {
    setWorlds(nextWorlds);
    // Keep linked characters' worldName & worldDescription synchronized with CHAR -> Worlds
    const syncWorldMeta = (list: RoleplayCharacter[]) =>
      list.map((c) => {
        if (!c.worldId) return c;
        const linked = nextWorlds.find((w) => w.id === c.worldId);
        if (!linked) return c;
        return {
          ...c,
          worldName: linked.name,
          worldDescription: linked.description,
        };
      });
    setCharacters(syncWorldMeta);
    setWorldCompanions(syncWorldMeta);
  };

  const handleDeleteRoleplayChar = (id: string) => {
    setCharacters((prev) => {
      const next = prev.filter((c) => c.id !== id);
      if (activeCharacterId === id && next[0]) {
        setActiveCharacterId(next[0].id);
      }
      return next;
    });
  };

  const handleAddTurn = (charId: string, turn: UserRoleplayTurn) => {
    setTurnsByChar((prev) => ({
      ...prev,
      [charId]: [...(prev[charId] || []), turn],
    }));
  };

  const handleSaveUserChar = (updated: UserCharacter) => {
    setUserCharacters((prev) =>
      prev.map((u) => (u.id === updated.id ? updated : u)).slice(0, 3)
    );
  };

  const detailCharacter = detailView
    ? characters.find((c) => c.id === detailView.charId) ||
      worldCompanions.find((c) => c.id === detailView.charId) ||
      null
    : null;
  const detailWorldPeers = detailCharacter
    ? [...characters, ...worldCompanions].filter((c) =>
        detailCharacter.worldId
          ? c.worldId === detailCharacter.worldId
          : c.worldName === detailCharacter.worldName
      )
    : [];
  const detailUserChar =
    activeTab === 'my-character' && selectedUserCharId
      ? userCharacters.find((u) => u.id === selectedUserCharId) || null
      : null;
  const detailUserAsRoleplay = detailUserChar
    ? userCharToRoleplayChar(detailUserChar)
    : null;
  const detailUserMatchedWorld = detailUserChar
    ? worlds.find(
        (w) =>
          (detailUserChar.worldId && w.id === detailUserChar.worldId) ||
          (detailUserChar.worldName &&
            w.name.toLowerCase() === detailUserChar.worldName.toLowerCase())
      ) || null
    : null;
  const isAnyDetailView = Boolean(detailCharacter || detailUserChar);
  const isPortalView = activeTab === 'roleplay' && !detailCharacter;

  return (
    <div className="animate-world-enter relative min-h-screen w-full overflow-x-clip bg-[#06040d] text-[#efeaf8]">
      {/* Fixed citadel backdrop on non-portal views */}
      {!isPortalView && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src={
              (detailCharacter && CHARACTER_BACKDROP_MAP[detailCharacter.id]?.src) ||
              (detailUserMatchedWorld && detailUserMatchedWorld.imageUrl) ||
              CITADEL_BACKDROP_SRC
            }
            alt={
              (detailCharacter && CHARACTER_BACKDROP_MAP[detailCharacter.id]?.alt) ||
              detailUserMatchedWorld?.name ||
              'Pháo đài Hắc Lãnh Nguyệt dưới ánh trăng tím'
            }
            referrerPolicy="no-referrer"
            className="animate-backdrop-drift h-full w-full object-cover object-center"
          />
          {!isAnyDetailView && (
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(6,4,13,0.78) 0%, rgba(10,5,22,0.36) 28%, rgba(10,5,22,0.44) 58%, rgba(6,4,13,0.9) 90%, rgba(6,4,13,0.96) 100%)',
              }}
            />
          )}
        </div>
      )}

      {/* Ambient purple starlight particles */}
      <ParticleField intensity="calm" className="z-[15] opacity-55" />

      {/* Top-left corner return & lock controls */}
      <div className="fixed left-3 top-2.5 z-40 flex items-center gap-1.5">
        <button
          type="button"
          onClick={onReturnToGate}
          className="inline-flex min-h-10 shrink-0 items-center justify-center whitespace-nowrap rounded-xl border border-purple-200/18 bg-[#080412]/35 px-3 py-2 text-[10px] font-semibold text-purple-100 backdrop-blur-md transition-colors hover:border-purple-200/50 hover:bg-purple-900/40 sm:px-3.5 sm:text-[11px]"
        >
          Quay lại cổng
        </button>
        {onLockGate && (
          <button
            type="button"
            onClick={onLockGate}
            aria-label="Khóa cổng"
            title="Khóa cổng"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-200/18 bg-[#080412]/35 text-purple-100 backdrop-blur-md transition-colors hover:border-purple-200/50 hover:bg-purple-900/40"
          >
            <Lock className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Slim centered 5-item translucent top navigation bar */}
      <header className="fixed left-1/2 top-2.5 z-40 flex min-h-10 w-fit max-w-[68vw] -translate-x-1/2 items-center justify-center overflow-hidden rounded-xl border border-purple-200/14 bg-[#080412]/35 px-2.5 backdrop-blur-md sm:min-w-[560px] sm:max-w-[78vw] sm:px-5 lg:min-w-[48vw]">
        <nav
          aria-label="Menu chính Hắc Lãnh Nguyệt"
          className="flex w-full items-center justify-between gap-1 sm:gap-3"
        >
          {TOP_MENU_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleTabChange(item.id)}
                className={`relative shrink-0 whitespace-nowrap rounded-lg px-2 py-1.5 text-center text-[9.5px] font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-purple-300 sm:px-3 sm:text-[11px] sm:tracking-wider ${
                  active ? 'text-white' : 'text-[#d2c8e8]/85 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1.5 bottom-0 h-[2px] bg-gradient-to-r from-purple-400/20 via-purple-200 to-purple-400/20 sm:inset-x-2"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Top-right corner sound toggle */}
      <div className="fixed right-3 top-2.5 z-40 hidden items-center gap-2 lg:flex">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200/14 bg-[#080412]/35 text-purple-100 backdrop-blur-md transition-colors hover:border-purple-200/45"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Floating toast notice */}
      {notice && (
        <div
          role="status"
          className="animate-panel-rise fixed bottom-5 left-4 z-50 flex max-w-sm items-center justify-between gap-3 rounded-xl border border-purple-300/40 bg-[#120826]/92 px-4 py-2.5 text-xs text-purple-100 shadow-lg backdrop-blur-md"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice('')}
            aria-label="Đóng thông báo"
            className="rounded p-0.5 opacity-75 hover:opacity-100"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Main Content */}
      <main
        className={
          isPortalView || isAnyDetailView
            ? 'relative z-10 w-full p-0'
            : 'relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 pb-14 pt-16 lg:px-8'
        }
      >
        {detailCharacter && detailView ? (
          <>
            <WorldCharacterDetailView
              character={detailCharacter}
              worlds={worlds}
              factions={factions}
              races={races}
              locations={locations}
              relationships={relationships}
              userCharacters={userCharacters}
              turns={turnsByChar[detailCharacter.id] || []}
              backLabel={
                detailView.returnTab === 'roleplay'
                  ? 'Quay lại Cổng ROLEPLAY'
                  : 'Quay lại Kho Dữ Liệu CHAR'
              }
              onBack={() => {
                setDetailView(null);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onEditCharacter={() => {
                playClickChime();
                setDetailEditorChar(detailCharacter);
              }}
              onUpdateCharacter={(updated) => handleSaveSharedCharacter(updated)}
              secondaryActionLabel={
                detailView.returnTab === 'char' && !WORLD_COMPANION_IDS.has(detailCharacter.id)
                  ? 'Đưa ra Cổng ROLEPLAY'
                  : undefined
              }
              onSecondaryAction={
                detailView.returnTab === 'char' && !WORLD_COMPANION_IDS.has(detailCharacter.id)
                  ? () => {
                      setActiveCharacterId(detailCharacter.id);
                      setDetailView(null);
                      onTabChange('roleplay');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  : undefined
              }
              useSparkleOnSecondary={detailView.returnTab === 'char'}
              onAddTurn={handleAddTurn}
              onSaveMemory={(entry) =>
                setGalleryEntries((prev) => [entry, ...prev])
              }
              onFlashNotice={flashNotice}
              worldPeers={detailWorldPeers}
              onSelectPeer={(charId) => {
                setDetailView((curr) => (curr ? { ...curr, charId } : null));
              }}
              wrapperClassName="px-5 pb-16 pt-20 lg:px-8"
            />

            {detailEditorChar && (
              <CharacterEditorModal
                mode="edit"
                initialCharacter={detailEditorChar}
                worlds={worlds}
                factions={factions}
                races={races}
                onClose={() => setDetailEditorChar(null)}
                onSave={(savedChar, ensureWorld) => {
                  handleSaveSharedCharacter(savedChar, ensureWorld);
                  setDetailEditorChar(null);
                  flashNotice(
                    `Đã lưu "${savedChar.name}" và đồng bộ trực tiếp giữa ROLEPLAY, CHAR & Gallery.`
                  );
                }}
                onErrorNotice={flashNotice}
              />
            )}
          </>
        ) : (
          <>
            {activeTab === 'roleplay' && (
              <RoleplayPortalView
                characters={characters}
                activeCharacterId={activeCharacterId}
                worlds={worlds}
                onSelectCharacter={setActiveCharacterId}
                onSaveSharedCharacter={handleSaveSharedCharacter}
                onDeleteCharacter={handleDeleteRoleplayChar}
                onEnterWorld={(charId) => {
                  setActiveCharacterId(charId);
                  setDetailView({ charId, returnTab: 'roleplay' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onFlashNotice={flashNotice}
                factions={factions}
                races={races}
              />
            )}

            {activeTab === 'char' && (
              <CharVaultView
                characters={[...characters, ...worldCompanions]}
                worlds={worlds}
                factions={factions}
                races={races}
                locations={locations}
                relationships={relationships}
                onSaveCharacters={(next) => {
                  setCharacters(next.filter((c) => !WORLD_COMPANION_IDS.has(c.id)));
                  setWorldCompanions(next.filter((c) => WORLD_COMPANION_IDS.has(c.id)));
                }}
                onSaveSharedCharacter={handleSaveSharedCharacter}
                onSaveWorlds={handleSyncSaveWorlds}
                onSaveFactions={setFactions}
                onSaveRaces={setRaces}
                onSaveLocations={setLocations}
                onSaveRelationships={setRelationships}
                onOpenCharacterDetail={(charId) => {
                  setDetailView({ charId, returnTab: 'char' });
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onFlashNotice={flashNotice}
              />
            )}
          </>
        )}

        {activeTab === 'gallery' && (
          <GalleryView
            characters={characters}
            factions={factions}
            entries={galleryEntries}
            onAddEntry={(entry) =>
              setGalleryEntries((prev) => [entry, ...prev])
            }
            onDeleteEntry={(id) =>
              setGalleryEntries((prev) => prev.filter((e) => e.id !== id))
            }
            onFlashNotice={flashNotice}
          />
        )}

        {activeTab === 'system' && (
          <SystemRulesView
            realmTiers={SYSTEM_REALM_TIERS}
            abilities={systemAbilities}
            items={systemItems}
            combatMechanics={SYSTEM_COMBAT_MECHANICS}
            guide={ROLEPLAY_GUIDE}
            specialMechanics={SYSTEM_SPECIAL_MECHANICS}
            onAddAbility={(abi) =>
              setSystemAbilities((prev) => [...prev, abi])
            }
            onAddItem={(item) => setSystemItems((prev) => [...prev, item])}
            onFlashNotice={flashNotice}
          />
        )}

        {activeTab === 'my-character' &&
          (detailUserChar && detailUserAsRoleplay ? (
            <>
              <WorldCharacterDetailView
                character={detailUserAsRoleplay}
                worlds={worlds}
                factions={factions}
                races={races}
                locations={locations}
                relationships={relationships}
                userCharacters={userCharacters}
                turns={[]}
                headerLabel={`Hồ sơ User · ${detailUserChar.slotLabel}`}
                backLabel="Quay lại 3 Nhân Vật User"
                onBack={() => {
                  setSelectedUserCharId(null);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onEditCharacter={() => {
                  playClickChime();
                  setDetailEditorUserChar(detailUserChar);
                }}
                onUpdateCharacter={(updated) =>
                  handleSaveUserChar(roleplayCharToUserChar(detailUserChar, updated))
                }
                onAddTurn={() => {}}
                onSaveMemory={(entry) =>
                  setGalleryEntries((prev) => [entry, ...prev])
                }
                onFlashNotice={flashNotice}
                wrapperClassName="px-5 pb-16 pt-20 lg:px-8"
              />

              {detailEditorUserChar && (
                <CharacterEditorModal
                  mode="edit"
                  initialCharacter={userCharToRoleplayChar(detailEditorUserChar)}
                  worlds={worlds}
                  factions={factions}
                  races={races}
                  onClose={() => setDetailEditorUserChar(null)}
                  onSave={(savedChar, ensureWorld) => {
                    const updatedUser = roleplayCharToUserChar(
                      detailEditorUserChar,
                      savedChar
                    );
                    handleSaveUserChar(updatedUser);
                    if (ensureWorld) {
                      setWorlds((prev) => {
                        const exists = prev.some((w) => w.id === ensureWorld.id);
                        return exists
                          ? prev.map((w) => (w.id === ensureWorld.id ? ensureWorld : w))
                          : [...prev, ensureWorld];
                      });
                    }
                    setDetailEditorUserChar(null);
                    flashNotice(`Đã cập nhật hồ sơ User "${updatedUser.name}".`);
                  }}
                  onErrorNotice={flashNotice}
                />
              )}
            </>
          ) : (
            <MyCharacterView
              userCharacters={userCharacters}
              onOpenUserDetail={(id) => {
                setSelectedUserCharId(id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSaveUserCharacter={handleSaveUserChar}
              onFlashNotice={flashNotice}
            />
          ))}
      </main>
    </div>
  );
}
