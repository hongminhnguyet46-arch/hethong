import { useEffect, useState } from 'react';
import { Volume2, VolumeX, X } from 'lucide-react';
import { CharVaultView } from './CharVaultView';
import { GalleryView } from './GalleryView';
import { MyCharacterView } from './MyCharacterView';
import { ParticleField } from './ParticleField';
import { RoleplayPortalView } from './RoleplayPortalView';
import { SystemRulesView } from './SystemRulesView';
import {
  CITADEL_BACKDROP_SRC,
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
  ROLEPLAY_GUIDE,
  SYSTEM_COMBAT_MECHANICS,
  SYSTEM_REALM_TIERS,
  SYSTEM_SPECIAL_MECHANICS,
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
}: SystemWorldProps) {
  const [notice, setNotice] = useState('');
  const [hydrated, setHydrated] = useState(false);
  const [focusedCharInVaultId, setFocusedCharInVaultId] = useState<string | null>(null);

  // Shared & synchronized persistent datasets
  const [characters, setCharacters] = useState<RoleplayCharacter[]>(INITIAL_ROLEPLAY_CHARACTERS);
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
      ]);

      if (cancelled) return;

      if (savedRoster && savedRoster.length > 0) {
        const normalizedRoster = savedRoster.map((c) => {
          if (c.id === 'haruka-sakura' && (c.auraColor as string) === 'green-white') {
            return { ...c, auraColor: 'green-yellow' as const };
          }
          if (c.id === 'quan-thuong-tieu' && (c.auraColor as string) === 'black-gold') {
            return { ...c, auraColor: 'white-blue' as const };
          }
          return c;
        });
        const existingIds = new Set(normalizedRoster.map((c) => c.id));
        const missingDefaults = INITIAL_ROLEPLAY_CHARACTERS.filter(
          (c) => !existingIds.has(c.id)
        );
        if (missingDefaults.length > 0) {
          setCharacters([...normalizedRoster, ...missingDefaults]);
          setActiveCharacterId(missingDefaults[0].id);
        } else {
          setCharacters(normalizedRoster);
          if (savedActiveId) setActiveCharacterId(savedActiveId);
        }
      } else if (savedActiveId) {
        setActiveCharacterId(savedActiveId);
      }
      if (savedUserChars && savedUserChars.length > 0) {
        setUserCharacters(savedUserChars.slice(0, 3));
      }
      if (savedTurns) setTurnsByChar(savedTurns);
      if (savedWorlds && savedWorlds.length > 0) setWorlds(savedWorlds);
      if (savedFactions && savedFactions.length > 0) setFactions(savedFactions);
      if (savedRaces && savedRaces.length > 0) setRaces(savedRaces);
      if (savedLocations && savedLocations.length > 0) setLocations(savedLocations);
      if (savedRels && savedRels.length > 0) setRelationships(savedRels);
      if (savedGallery && savedGallery.length > 0) setGalleryEntries(savedGallery);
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

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((curr) => (curr === msg ? '' : curr));
    }, 3200);
  };

  const handleTabChange = (tab: SystemTab) => {
    if (tab === activeTab) return;
    playClickChime();
    onTabChange(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveSharedCharacter = (
    savedChar: RoleplayCharacter,
    ensureWorld?: WorldItem
  ) => {
    setCharacters((prev) => {
      const exists = prev.some((c) => c.id === savedChar.id);
      return exists
        ? prev.map((c) => (c.id === savedChar.id ? savedChar : c))
        : [...prev, savedChar];
    });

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
    setCharacters((prev) =>
      prev.map((c) => {
        if (!c.worldId) return c;
        const linked = nextWorlds.find((w) => w.id === c.worldId);
        if (!linked) return c;
        return {
          ...c,
          worldName: linked.name,
          worldDescription: linked.description,
        };
      })
    );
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

  const isRoleplay = activeTab === 'roleplay';

  return (
    <div className="animate-world-enter relative min-h-screen w-full overflow-x-hidden bg-[#06040d] text-[#efeaf8]">
      {/* Fixed citadel backdrop on non-roleplay modules */}
      {!isRoleplay && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <img
            src={CITADEL_BACKDROP_SRC}
            alt="Pháo đài Hắc Lãnh Nguyệt dưới ánh trăng tím"
            referrerPolicy="no-referrer"
            className="animate-backdrop-drift h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(6,4,13,0.78) 0%, rgba(10,5,22,0.36) 28%, rgba(10,5,22,0.44) 58%, rgba(6,4,13,0.9) 90%, rgba(6,4,13,0.96) 100%)',
            }}
          />
        </div>
      )}

      {/* Ambient purple starlight particles */}
      <ParticleField intensity="calm" className="z-[15] opacity-55" />

      {/* Slim centered 5-item translucent top navigation bar (no scrollbar inside menu) */}
      <header className="fixed left-1/2 top-2.5 z-40 flex min-h-10 w-fit max-w-[96vw] -translate-x-1/2 items-center justify-center overflow-hidden rounded-xl border border-purple-200/14 bg-[#080412]/35 px-2.5 backdrop-blur-md sm:min-w-[600px] sm:px-5 lg:min-w-[52vw]">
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

      {/* Subtle corner sound + return controls */}
      <div className="fixed right-3 top-2.5 z-40 hidden items-center gap-2 lg:flex">
        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200/14 bg-[#080412]/35 text-purple-100 backdrop-blur-md transition-colors hover:border-purple-200/45"
        >
          {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
        </button>
        <button
          type="button"
          onClick={onReturnToGate}
          className="shrink-0 whitespace-nowrap rounded-xl border border-purple-200/14 bg-[#080412]/35 px-3.5 py-2.5 text-[11px] font-semibold text-purple-100 backdrop-blur-md transition-colors hover:border-purple-200/45 hover:bg-purple-900/40"
        >
          Quay lại cổng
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
          isRoleplay
            ? 'relative z-10 w-full p-0'
            : 'relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col px-5 pb-14 pt-16 lg:px-8'
        }
      >
        {activeTab === 'roleplay' && (
          <RoleplayPortalView
            characters={characters}
            activeCharacterId={activeCharacterId}
            worlds={worlds}
            factions={factions}
            races={races}
            locations={locations}
            relationships={relationships}
            userCharacters={userCharacters}
            turnsByChar={turnsByChar}
            onSelectCharacter={setActiveCharacterId}
            onSaveSharedCharacter={handleSaveSharedCharacter}
            onDeleteCharacter={handleDeleteRoleplayChar}
            onAddTurn={handleAddTurn}
            onOpenInChar={(charId) => {
              setFocusedCharInVaultId(charId);
              handleTabChange('char');
            }}
            onSaveMemory={(entry) =>
              setGalleryEntries((prev) => [entry, ...prev])
            }
            onFlashNotice={flashNotice}
          />
        )}

        {activeTab === 'char' && (
          <CharVaultView
            characters={characters}
            worlds={worlds}
            factions={factions}
            races={races}
            locations={locations}
            relationships={relationships}
            userCharacters={userCharacters}
            turnsByChar={turnsByChar}
            initialSelectedCharId={focusedCharInVaultId}
            onClearInitialChar={() => setFocusedCharInVaultId(null)}
            onSaveCharacters={setCharacters}
            onSaveSharedCharacter={handleSaveSharedCharacter}
            onSaveWorlds={handleSyncSaveWorlds}
            onSaveFactions={setFactions}
            onSaveRaces={setRaces}
            onSaveLocations={setLocations}
            onSaveRelationships={setRelationships}
            onSelectCharacterInPortal={(charId) => {
              setActiveCharacterId(charId);
              handleTabChange('roleplay');
            }}
            onAddTurn={handleAddTurn}
            onSaveMemory={(entry) =>
              setGalleryEntries((prev) => [entry, ...prev])
            }
            onFlashNotice={flashNotice}
          />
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

        {activeTab === 'my-character' && (
          <MyCharacterView
            userCharacters={userCharacters}
            onSaveUserCharacter={handleSaveUserChar}
            onFlashNotice={flashNotice}
          />
        )}
      </main>
    </div>
  );
}
