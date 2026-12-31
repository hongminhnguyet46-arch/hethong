import type {
  FactionItem,
  GalleryEntry,
  LocationItem,
  RaceItem,
  RelationshipItem,
  RoleplayCharacter,
  SystemAbilityItem,
  SystemItemEntry,
  UserCharacter,
  UserRoleplayTurn,
  WorldItem,
} from '../types/system';

const DB_NAME = 'hac_lanh_nguyet_rp_db';
const DB_VERSION = 1;
const STORE_NAME = 'kv_store';

const KEYS = {
  roster: 'rp_characters_roster_v3',
  activeChar: 'rp_active_character_id_v3',
  userChars: 'rp_user_characters_v2',
  turns: 'rp_turns_by_char_v3',
  worlds: 'char_worlds_v1',
  factions: 'char_factions_v1',
  races: 'char_races_v1',
  locations: 'char_locations_v1',
  relationships: 'char_relationships_v1',
  gallery: 'gallery_entries_v1',
  systemAbilities: 'system_abilities_v1',
  systemItems: 'system_items_v1',
  worldCompanions: 'rp_world_companions_v1',
} as const;

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open IndexedDB'));
  });
}

async function idbGet<T>(key: string): Promise<T | null> {
  try {
    const db = await openDb();
    return await new Promise<T | null>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as T) ?? null);
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  }
}

async function idbSet<T>(key: string, value: T): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(value, key);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage fallback error
    }
  }
}

export const loadPersistedRoster = () => idbGet<RoleplayCharacter[]>(KEYS.roster);
export const savePersistedRoster = (roster: RoleplayCharacter[]) => idbSet(KEYS.roster, roster);

export const loadActiveCharacterId = () => idbGet<string>(KEYS.activeChar);
export const saveActiveCharacterId = (id: string | null) => idbSet(KEYS.activeChar, id);

export const loadPersistedUserChars = () => idbGet<UserCharacter[]>(KEYS.userChars);
export const savePersistedUserChars = (chars: UserCharacter[]) => idbSet(KEYS.userChars, chars);

export const loadPersistedTurns = () => idbGet<Record<string, UserRoleplayTurn[]>>(KEYS.turns);
export const savePersistedTurns = (turns: Record<string, UserRoleplayTurn[]>) => idbSet(KEYS.turns, turns);

export const loadPersistedWorlds = () => idbGet<WorldItem[]>(KEYS.worlds);
export const savePersistedWorlds = (worlds: WorldItem[]) => idbSet(KEYS.worlds, worlds);

export const loadPersistedFactions = () => idbGet<FactionItem[]>(KEYS.factions);
export const savePersistedFactions = (factions: FactionItem[]) => idbSet(KEYS.factions, factions);

export const loadPersistedRaces = () => idbGet<RaceItem[]>(KEYS.races);
export const savePersistedRaces = (races: RaceItem[]) => idbSet(KEYS.races, races);

export const loadPersistedLocations = () => idbGet<LocationItem[]>(KEYS.locations);
export const savePersistedLocations = (locations: LocationItem[]) => idbSet(KEYS.locations, locations);

export const loadPersistedRelationships = () => idbGet<RelationshipItem[]>(KEYS.relationships);
export const savePersistedRelationships = (rels: RelationshipItem[]) => idbSet(KEYS.relationships, rels);

export const loadPersistedGallery = () => idbGet<GalleryEntry[]>(KEYS.gallery);
export const savePersistedGallery = (entries: GalleryEntry[]) => idbSet(KEYS.gallery, entries);

export const loadPersistedSystemAbilities = () => idbGet<SystemAbilityItem[]>(KEYS.systemAbilities);
export const savePersistedSystemAbilities = (items: SystemAbilityItem[]) => idbSet(KEYS.systemAbilities, items);

export const loadPersistedSystemItems = () => idbGet<SystemItemEntry[]>(KEYS.systemItems);
export const savePersistedSystemItems = (items: SystemItemEntry[]) => idbSet(KEYS.systemItems, items);

export const loadPersistedWorldCompanions = () =>
  idbGet<RoleplayCharacter[]>(KEYS.worldCompanions);
export const savePersistedWorldCompanions = (companions: RoleplayCharacter[]) =>
  idbSet(KEYS.worldCompanions, companions);

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Không thể đọc tệp hình ảnh'));
      }
    };
    reader.onerror = () => reject(new Error('Lỗi đọc tệp hình ảnh'));
    reader.readAsDataURL(file);
  });
}
