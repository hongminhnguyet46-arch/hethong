export interface RealmStage {
  index: number;
  name: string;
  title: string;
  requiredEnergy: number;
  description: string;
}

export interface ArtifactItem {
  id: string;
  name: string;
  grade: string;
  element: string;
  power: number;
  equipped: boolean;
  icon: 'lotus' | 'seal' | 'sword' | 'mirror' | 'lantern' | 'jade';
  summary: string;
}

export interface TechniqueItem {
  id: string;
  name: string;
  category: 'Tâm pháp' | 'Kiếm quyết' | 'Thân pháp' | 'Trận pháp';
  rank: string;
  mastery: number;
  maxMastery: number;
  summary: string;
}

export interface DecreeItem {
  id: string;
  title: string;
  category: 'Sắc lệnh' | 'Tâm đắc' | 'Bí lục';
  content: string;
  createdAt: string;
}

export interface SystemState {
  masterName: string;
  systemName: string;
  authority: string;
  realmIndex: number;
  spiritualEnergy: number;
  spiritStones: number;
  meditationCount: number;
  realms: RealmStage[];
  artifacts: ArtifactItem[];
  techniques: TechniqueItem[];
  decrees: DecreeItem[];
}

export type SystemTab =
  | 'roleplay'
  | 'char'
  | 'gallery'
  | 'system'
  | 'my-character';

export interface FirstMessageData {
  locationContext: string;
  situation: string;
  openingAction: string;
  openingDialogue: string;
  interactionPrompt: string;
}

export interface RoleplayCharacter {
  id: string;
  name: string;
  title: string;
  shortDesc: string;
  worldId?: string;
  worldName?: string;
  worldDescription?: string;
  faction: string;
  genres: string[];
  age: string;
  gender: string;
  race: string;
  appearance: string;
  personality: string;
  biography: string;
  abilitiesAndSkills: string;
  relationships: string;
  storyRole: string;
  imageUrl?: string;
  auraColor?:
    | 'gold'
    | 'red'
    | 'orange-red'
    | 'yellow-orange'
    | 'blue-white'
    | 'blue-orange'
    | 'green-yellow'
    | 'green-red'
    | 'white-blue'
    | 'brown-red'
    | 'blue'
    | 'indigo-black'
    | 'red-orange-yellow'
    | 'white-purple';
  firstMessage: FirstMessageData;
  dossier?: CharacterDossier;
}

export interface CharacterDossier {
  colorPalette?: string[];
  outfitPalette?: string[];
  sections?: Record<string, Record<string, string>>;
  mediaSlots?: Record<string, string>;
  stats?: Record<string, number | null>;
}

export interface UserCharacter {
  id: string;
  slotNumber: 1 | 2 | 3;
  slotLabel: string;
  name: string;
  title: string;
  shortDesc: string;
  worldId?: string;
  worldName?: string;
  worldDescription?: string;
  faction?: string;
  genres?: string[];
  age: string;
  gender: string;
  race: string;
  appearance: string;
  personality: string;
  biography: string;
  abilitiesAndSkills: string;
  relationships: string;
  storyRole: string;
  imageUrl?: string;
  dossier?: CharacterDossier;
}

export interface UserRoleplayTurn {
  id: string;
  characterId: string;
  speakerName: string;
  actionText: string;
  dialogueText: string;
  createdAt: string;
}

export interface WorldItem {
  id: string;
  name: string;
  atmosphere: string;
  rulerOrGuardian: string;
  description: string;
  laws: string;
  imageUrl?: string;
}

export interface FactionItem {
  id: string;
  name: string;
  symbolType: 'moon' | 'star' | 'academy' | 'butterfly' | 'islands';
  leader: string;
  members: string[];
  territory: string;
  relationships: string;
  history: string;
  traits: string;
}

export interface RaceItem {
  id: string;
  name: string;
  origin: string;
  lifespan: string;
  appearanceTraits: string;
  innateAbilities: string;
  lore: string;
}

export interface LocationItem {
  id: string;
  name: string;
  worldName: string;
  dangerLevel: string;
  guardian: string;
  description: string;
}

export interface RelationshipItem {
  id: string;
  fromName: string;
  toName: string;
  bondType: string;
  summary: string;
}

export interface WorldRegion {
  id: string;
  name: string;
  atmosphere: string;
  description: string;
}

export interface WorldEvent {
  id: string;
  era: string;
  title: string;
  summary: string;
}

export interface GenreItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  imageUrl: string;
  storyThreads: string[];
}

export type GalleryCategory =
  | 'character'
  | 'world'
  | 'faction'
  | 'artwork'
  | 'memory';

export interface GalleryEntry {
  id: string;
  category: GalleryCategory;
  title: string;
  subtitle: string;
  description: string;
  imageUrl?: string;
  symbolType?: FactionItem['symbolType'];
  createdAt?: string;
}

export interface SystemAbilityItem {
  id: string;
  name: string;
  school: string;
  tier: string;
  cost: string;
  description: string;
}

export interface SystemItemEntry {
  id: string;
  name: string;
  type: string;
  rarity: string;
  owner: string;
  effect: string;
}

export interface SystemMechanicSection {
  id: string;
  title: string;
  summary: string;
  details: string[];
}

export interface RoleplayGuideData {
  systemWelcome: string;
  storyIntro: string;
  roleplayRules: string[];
  interactionRules: string[];
  beforeYouStart: string[];
}
