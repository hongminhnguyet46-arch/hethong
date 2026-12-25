import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  Edit3,
  Globe,
  ImagePlus,
  Link2,
  MapPin,
  Plus,
  Search,
  Shield,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { CharacterEditorModal } from './CharacterEditorModal';
import { countTotalDossierProgress } from '../data/dossierSchema';
import { CHARACTER_BACKDROP_MAP } from '../data/worldData';
import { readFileAsDataUrl } from '../utils/characterStore';
import { playClickChime } from '../utils/sound';
import type {
  FactionItem,
  LocationItem,
  RaceItem,
  RelationshipItem,
  RoleplayCharacter,
  WorldItem,
} from '../types/system';

type CharCategory =
  | 'characters'
  | 'worlds'
  | 'factions'
  | 'races'
  | 'locations'
  | 'relationships';

interface CharVaultViewProps {
  characters: RoleplayCharacter[];
  worlds: WorldItem[];
  factions: FactionItem[];
  races: RaceItem[];
  locations: LocationItem[];
  relationships: RelationshipItem[];
  onSaveCharacters: (next: RoleplayCharacter[]) => void;
  onSaveSharedCharacter: (char: RoleplayCharacter, ensureWorld?: WorldItem) => void;
  onSaveWorlds: (next: WorldItem[]) => void;
  onSaveFactions: (next: FactionItem[]) => void;
  onSaveRaces: (next: RaceItem[]) => void;
  onSaveLocations: (next: LocationItem[]) => void;
  onSaveRelationships: (next: RelationshipItem[]) => void;
  onOpenCharacterDetail: (charId: string) => void;
  onFlashNotice: (msg: string) => void;
}

const CHAR_TABS: { id: CharCategory; label: string }[] = [
  { id: 'characters', label: 'Characters' },
  { id: 'worlds', label: 'Worlds' },
  { id: 'factions', label: 'Factions' },
  { id: 'races', label: 'Races' },
  { id: 'locations', label: 'Locations' },
  { id: 'relationships', label: 'Relationships' },
];

export function CharVaultView({
  characters,
  worlds,
  factions,
  races,
  locations,
  relationships,
  onSaveCharacters,
  onSaveSharedCharacter,
  onSaveWorlds,
  onSaveFactions,
  onSaveRaces,
  onSaveLocations,
  onSaveRelationships,
  onOpenCharacterDetail,
  onFlashNotice,
}: CharVaultViewProps) {
  const [category, setCategory] = useState<CharCategory>('characters');
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('all');
  const [worldFilter, setWorldFilter] = useState('all');
  const [raceFilter, setRaceFilter] = useState('all');
  const [factionFilter, setFactionFilter] = useState('all');
  const [charEditorMode, setCharEditorMode] = useState<'create' | 'edit' | null>(null);
  const [editingCharRecord, setEditingCharRecord] = useState<
    RoleplayCharacter | undefined
  >(undefined);
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);

  // Generic modal form state across categories
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [fieldA, setFieldA] = useState('');
  const [fieldB, setFieldB] = useState('');
  const [fieldC, setFieldC] = useState('');
  const [fieldD, setFieldD] = useState('');
  const [fieldE, setFieldE] = useState('');
  const [imageField, setImageField] = useState<string>('');

  const q = search.trim().toLowerCase();
  const genderOptions = useMemo(
    () => Array.from(new Set(characters.map((c) => c.gender).filter(Boolean))),
    [characters]
  );
  const worldOptions = useMemo(
    () =>
      Array.from(
        new Set(characters.map((c) => c.worldName || '').filter(Boolean))
      ),
    [characters]
  );
  const raceOptions = useMemo(
    () => Array.from(new Set(characters.map((c) => c.race).filter(Boolean))),
    [characters]
  );
  const factionOptions = useMemo(
    () => Array.from(new Set(characters.map((c) => c.faction).filter(Boolean))),
    [characters]
  );
  const hasActiveFilters =
    genderFilter !== 'all' ||
    worldFilter !== 'all' ||
    raceFilter !== 'all' ||
    factionFilter !== 'all';

  const filteredCharacters = useMemo(
    () =>
      characters.filter((c) => {
        const matchesQuery =
          !q ||
          c.name.toLowerCase().includes(q) ||
          c.faction.toLowerCase().includes(q) ||
          c.race.toLowerCase().includes(q) ||
          (c.worldName || '').toLowerCase().includes(q) ||
          (c.title || '').toLowerCase().includes(q);
        const matchesGender = genderFilter === 'all' || c.gender === genderFilter;
        const matchesWorld = worldFilter === 'all' || (c.worldName || '') === worldFilter;
        const matchesRace = raceFilter === 'all' || c.race === raceFilter;
        const matchesFaction = factionFilter === 'all' || c.faction === factionFilter;
        return (
          matchesQuery &&
          matchesGender &&
          matchesWorld &&
          matchesRace &&
          matchesFaction
        );
      }),
    [characters, q, genderFilter, worldFilter, raceFilter, factionFilter]
  );

  const openModalForCreate = () => {
    playClickChime();
    if (category === 'characters') {
      setEditingCharRecord(undefined);
      setCharEditorMode('create');
      return;
    }
    setEditingId(null);
    setFieldA('');
    setFieldB('');
    setFieldC('');
    setFieldD('');
    setFieldE('');
    setImageField('');
    setModalOpen(true);
  };

  const openModalForEdit = (id: string) => {
    playClickChime();
    if (category === 'characters') {
      const item = characters.find((c) => c.id === id);
      if (!item) return;
      setEditingCharRecord(item);
      setCharEditorMode('edit');
      return;
    }

    setEditingId(id);

    if (category === 'worlds') {
      const item = worlds.find((w) => w.id === id);
      if (!item) return;
      setFieldA(item.name);
      setFieldB(item.atmosphere);
      setFieldC(item.rulerOrGuardian);
      setFieldD(item.laws);
      setFieldE(item.description);
      setImageField(item.imageUrl || '');
    } else if (category === 'factions') {
      const item = factions.find((f) => f.id === id);
      if (!item) return;
      setFieldA(item.name);
      setFieldB(item.leader);
      setFieldC(item.territory);
      setFieldD(item.traits);
      setFieldE(item.history);
    } else if (category === 'races') {
      const item = races.find((r) => r.id === id);
      if (!item) return;
      setFieldA(item.name);
      setFieldB(item.origin);
      setFieldC(item.lifespan);
      setFieldD(item.innateAbilities);
      setFieldE(item.lore);
    } else if (category === 'locations') {
      const item = locations.find((l) => l.id === id);
      if (!item) return;
      setFieldA(item.name);
      setFieldB(item.worldName);
      setFieldC(item.dangerLevel);
      setFieldD(item.guardian);
      setFieldE(item.description);
    } else if (category === 'relationships') {
      const item = relationships.find((r) => r.id === id);
      if (!item) return;
      setFieldA(item.fromName);
      setFieldB(item.toName);
      setFieldC(item.bondType);
      setFieldE(item.summary);
    }

    setModalOpen(true);
  };

  const handleUploadImage = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await readFileAsDataUrl(file);
      setImageField(url);
    } catch {
      onFlashNotice('Không thể đọc hình ảnh đã chọn.');
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fieldA.trim()) return;

    if (category === 'characters') {
      if (editingId) {
        onSaveCharacters(
          characters.map((c) =>
            c.id === editingId
              ? {
                  ...c,
                  name: fieldA.trim(),
                  title: fieldB.trim() || c.title,
                  worldName: fieldC.trim() || c.worldName,
                  race: fieldD.trim() || c.race,
                  biography: fieldE.trim() || c.biography,
                  imageUrl: imageField || c.imageUrl,
                }
              : c
          )
        );
      } else {
        const created: RoleplayCharacter = {
          id: `char-${Date.now()}`,
          name: fieldA.trim(),
          title: fieldB.trim() || 'Thực Thể Dữ Liệu Mới',
          shortDesc: fieldE.trim().slice(0, 110) || 'Nhân vật thuộc kho dữ liệu CHAR.',
          worldName: fieldC.trim() || 'Pháo Đài Trăng Tím',
          worldDescription: fieldE.trim() || 'Thế giới liên kết trong kho lưu trữ CHAR.',
          faction: fieldC.trim() || 'Tối Cao Điện Huyền Nguyệt',
          genres: ['Fantasy', 'Dark Fantasy'],
          age: 'Không rõ',
          gender: 'Tùy chỉnh',
          race: fieldD.trim() || 'Huyền Tộc',
          appearance: 'Hồ sơ được tạo trong Trung Tâm Dữ Liệu CHAR.',
          personality: 'Bí ẩn và sâu sắc.',
          biography: fieldE.trim() || 'Chưa có tiểu sử chi tiết.',
          abilitiesAndSkills: 'Ma lực ánh trăng.',
          relationships: 'Liên kết với các nhân vật cùng thế giới.',
          storyRole: 'Nhân vật trong hệ thống Hắc Lãnh Nguyệt.',
          imageUrl: imageField || undefined,
          firstMessage: {
            locationContext: fieldC.trim() || 'Pháo Đài Trăng Tím',
            situation: 'Cánh cổng vừa dẫn bạn đến gặp nhân vật này.',
            openingAction: `${fieldA.trim()} đứng lặng dưới ánh trăng tím và nhìn về phía cánh cổng.`,
            openingDialogue: `“Ta là ${fieldA.trim()}. Ngươi tìm đến thế giới này vì điều gì?”`,
            interactionPrompt: 'Hãy gửi hành động hoặc lời thoại của bạn để bắt đầu.',
          },
        };
        onSaveCharacters([...characters, created]);
      }
      onFlashNotice('Đã lưu dữ liệu Characters và đồng bộ sang 01 ROLEPLAY & 03 GALLERY.');
    } else if (category === 'worlds') {
      const nextItem: WorldItem = {
        id: editingId || `world-${Date.now()}`,
        name: fieldA.trim(),
        atmosphere: fieldB.trim() || 'Huyền bí · Gothic Fantasy',
        rulerOrGuardian: fieldC.trim() || 'Chủ Nhân Thần Giới',
        laws: fieldD.trim() || 'Tuân theo giao ước ánh trăng tím.',
        description: fieldE.trim() || 'Thế giới giả tưởng trong vũ trụ Hắc Lãnh Nguyệt.',
        imageUrl: imageField || undefined,
      };
      onSaveWorlds(
        editingId
          ? worlds.map((w) => (w.id === editingId ? nextItem : w))
          : [...worlds, nextItem]
      );
      onFlashNotice('Đã lưu dữ liệu Worlds.');
    } else if (category === 'factions') {
      const existing = editingId ? factions.find((f) => f.id === editingId) : undefined;
      const nextItem: FactionItem = {
        id: editingId || `fac-${Date.now()}`,
        name: fieldA.trim(),
        symbolType: existing?.symbolType || 'moon',
        leader: fieldB.trim() || 'Chưa xác định',
        territory: fieldC.trim() || 'Pháo Đài Trăng Tím',
        members: existing?.members || [fieldB.trim() || 'Thành viên nòng cốt'],
        relationships: existing?.relationships || 'Quan hệ đa chiều với các phe phái khác.',
        traits: fieldD.trim() || 'Tổ chức ma pháp bí ẩn.',
        history: fieldE.trim() || 'Lịch sử hình thành lâu đời.',
      };
      onSaveFactions(
        editingId
          ? factions.map((f) => (f.id === editingId ? nextItem : f))
          : [...factions, nextItem]
      );
      onFlashNotice('Đã lưu dữ liệu Factions.');
    } else if (category === 'races') {
      const nextItem: RaceItem = {
        id: editingId || `race-${Date.now()}`,
        name: fieldA.trim(),
        origin: fieldB.trim() || 'Thần Giới Cổ Đại',
        lifespan: fieldC.trim() || 'Hàng thế kỷ',
        appearanceTraits: 'Đặc trưng huyết mạch ánh trăng tím.',
        innateAbilities: fieldD.trim() || 'Cảm ứng ma lực cổ.',
        lore: fieldE.trim() || 'Chủng tộc lưu truyền từ kỷ nguyên đầu.',
      };
      onSaveRaces(
        editingId
          ? races.map((r) => (r.id === editingId ? nextItem : r))
          : [...races, nextItem]
      );
      onFlashNotice('Đã lưu dữ liệu Races.');
    } else if (category === 'locations') {
      const nextItem: LocationItem = {
        id: editingId || `loc-${Date.now()}`,
        name: fieldA.trim(),
        worldName: fieldB.trim() || 'Pháo Đài Trăng Tím',
        dangerLevel: fieldC.trim() || 'Trung Bình',
        guardian: fieldD.trim() || 'Chưa xác định',
        description: fieldE.trim() || 'Địa điểm quan trọng trong thế giới.',
      };
      onSaveLocations(
        editingId
          ? locations.map((l) => (l.id === editingId ? nextItem : l))
          : [...locations, nextItem]
      );
      onFlashNotice('Đã lưu dữ liệu Locations.');
    } else if (category === 'relationships') {
      const nextItem: RelationshipItem = {
        id: editingId || `rel-${Date.now()}`,
        fromName: fieldA.trim(),
        toName: fieldB.trim() || 'Nhân Vật Khác',
        bondType: fieldC.trim() || 'Liên Kết Định Mệnh',
        summary: fieldE.trim() || 'Mối quan hệ gắn kết giữa hai thực thể.',
      };
      onSaveRelationships(
        editingId
          ? relationships.map((r) => (r.id === editingId ? nextItem : r))
          : [...relationships, nextItem]
      );
      onFlashNotice('Đã lưu dữ liệu Relationships.');
    }

    setModalOpen(false);
  };

  /* ------------------------------------------------------------------------ */
  /* MAIN CHAR VAULT VIEW                                                     */
  /* ------------------------------------------------------------------------ */
  return (
    <section className="animate-panel-rise mt-6 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-200/22 bg-[#080412]/84 p-6 backdrop-blur-xl sm:flex-row sm:items-end lg:p-7">
        <div>
          <p className="text-xs font-semibold tracking-wider text-purple-300">
            02 · CHAR · TRUNG TÂM DỮ LIỆU CHUNG
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            Kho Lưu Trữ Vũ Trụ Hắc Lãnh Nguyệt
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#d4cae8]">
            Nơi lưu trữ, tra cứu và quản lý toàn bộ nhân vật, thế giới, phe phái, chủng tộc, địa
            điểm và mạng lưới quan hệ — tách biệt khỏi khu vực nhập vai và hồ sơ User.
          </p>
        </div>

        <button
          type="button"
          onClick={openModalForCreate}
          className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(168,85,247,0.35)] hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          <span>Thêm mục {CHAR_TABS.find((t) => t.id === category)?.label}</span>
        </button>
      </div>

      {/* Category Sub-Tabs & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {CHAR_TABS.map((t) => {
            const active = category === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playClickChime();
                  setCategory(t.id);
                  setConfirmDeleteKey(null);
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                  active
                    ? 'border-purple-300/70 bg-purple-900/50 text-white shadow-[0_0_16px_rgba(168,85,247,0.28)]'
                    : 'border-purple-200/18 bg-[#0b0518]/75 text-[#cfc6e4] hover:border-purple-200/45 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9d90bc]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm kiếm trong CHAR…"
            className="w-full rounded-xl border border-purple-200/20 bg-[#080412]/85 py-2 pl-9 pr-3 text-xs text-white placeholder:text-[#8679a6] focus:border-purple-300 focus:outline-none"
          />
        </div>
      </div>

      {/* 1. CHARACTERS FILTER BAR & GRID */}
      {category === 'characters' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={genderFilter}
              onChange={(e) => setGenderFilter(e.target.value)}
              aria-label="Lọc theo giới tính"
              className="rounded-lg border border-purple-200/20 bg-[#080412]/85 px-3 py-2 text-xs text-purple-100 focus:border-purple-300 focus:outline-none"
            >
              <option value="all">Giới tính: Tất cả</option>
              {genderOptions.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>

            <select
              value={worldFilter}
              onChange={(e) => setWorldFilter(e.target.value)}
              aria-label="Lọc theo thế giới"
              className="max-w-[210px] rounded-lg border border-purple-200/20 bg-[#080412]/85 px-3 py-2 text-xs text-purple-100 focus:border-purple-300 focus:outline-none"
            >
              <option value="all">Thế giới: Tất cả</option>
              {worldOptions.map((w) => (
                <option key={w} value={w}>
                  {w}
                </option>
              ))}
            </select>

            <select
              value={raceFilter}
              onChange={(e) => setRaceFilter(e.target.value)}
              aria-label="Lọc theo chủng tộc"
              className="rounded-lg border border-purple-200/20 bg-[#080412]/85 px-3 py-2 text-xs text-purple-100 focus:border-purple-300 focus:outline-none"
            >
              <option value="all">Chủng tộc: Tất cả</option>
              {raceOptions.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>

            <select
              value={factionFilter}
              onChange={(e) => setFactionFilter(e.target.value)}
              aria-label="Lọc theo nhóm hoặc phe phái"
              className="max-w-[210px] rounded-lg border border-purple-200/20 bg-[#080412]/85 px-3 py-2 text-xs text-purple-100 focus:border-purple-300 focus:outline-none"
            >
              <option value="all">Phe phái: Tất cả</option>
              {factionOptions.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setGenderFilter('all');
                  setWorldFilter('all');
                  setRaceFilter('all');
                  setFactionFilter('all');
                }}
                className="px-2 py-1.5 text-xs text-purple-200/90 underline-offset-4 hover:text-white hover:underline"
              >
                Xóa bộ lọc
              </button>
            )}

            <span className="font-mono-tabular ml-auto text-xs text-[#a596c7]">
              {filteredCharacters.length}/{characters.length} nhân vật
            </span>
          </div>

          {filteredCharacters.length === 0 ? (
            <div className="rounded-2xl border border-purple-200/15 bg-[#090415]/80 px-6 py-12 text-center text-sm text-[#bfb2da]">
              Không tìm thấy nhân vật phù hợp với bộ lọc hiện tại.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredCharacters.map((char) => {
                const delKey = `char-${char.id}`;
                const backdrop = CHARACTER_BACKDROP_MAP[char.id];
                const progress = countTotalDossierProgress(char);
                return (
                  <article
                    key={char.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-purple-200/20 bg-[#090415]/85 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-purple-300/55"
                  >
                  <button
                    type="button"
                    onClick={() => {
                      playClickChime();
                      onOpenCharacterDetail(char.id);
                    }}
                    className="relative aspect-[3/4] w-full overflow-hidden bg-[#05020c] text-left"
                  >
                    {backdrop && (
                      <>
                        <img
                          src={backdrop.src}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="absolute inset-0 h-full w-full origin-bottom scale-[1.20] object-cover object-center opacity-90 transition-transform duration-500 group-hover:scale-[1.25]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background: backdrop.glowGradient,
                            opacity: backdrop.cardGlowOpacity,
                          }}
                        />
                      </>
                    )}
                    {char.imageUrl ? (
                      <img
                        src={char.imageUrl}
                        alt={char.name}
                        referrerPolicy="no-referrer"
                        className={
                          backdrop
                            ? 'relative z-10 h-full w-full object-contain object-bottom pt-2 transition-transform duration-500 group-hover:scale-105'
                            : 'h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105'
                        }
                      />
                    ) : (
                      <div className="relative z-10 flex h-full items-center justify-center text-xs text-purple-200/60">
                        Chưa có ảnh
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#090415] via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 z-30 p-4">
                      <p className="text-[11px] font-medium text-purple-200/90">
                        {char.worldName || char.faction}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-white">
                        {char.name}
                      </h3>
                    </div>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <p className="text-[11px] text-[#a99bc9]">
                      {char.race}
                      <span aria-hidden="true"> · </span>
                      {char.gender}
                      <span aria-hidden="true"> · </span>
                      <span className="font-mono-tabular">
                        {progress.filled}/{progress.total} mục
                      </span>
                    </p>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#cfc6e4]">
                      {char.shortDesc}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-purple-200/12 pt-3 text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          playClickChime();
                          onOpenCharacterDetail(char.id);
                        }}
                        className="font-semibold text-purple-200 hover:text-white"
                      >
                        Xem hồ sơ →
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openModalForEdit(char.id)}
                          className="text-[#cfc6e4] hover:text-white"
                          aria-label={`Sửa ${char.name}`}
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        {confirmDeleteKey === delKey ? (
                          <button
                            type="button"
                            onClick={() => {
                              if (characters.length <= 1) {
                                onFlashNotice('Cần giữ lại ít nhất 1 nhân vật trong kho.');
                                setConfirmDeleteKey(null);
                                return;
                              }
                              onSaveCharacters(characters.filter((c) => c.id !== char.id));
                              setConfirmDeleteKey(null);
                            }}
                            className="text-[11px] font-semibold text-rose-300"
                          >
                            Xóa?
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="text-[#a596c7] hover:text-rose-300"
                            aria-label={`Xóa ${char.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
            </div>
          )}
        </div>
      )}

      {/* 2. WORLDS GRID */}
      {category === 'worlds' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {worlds
            .filter(
              (w) =>
                !q ||
                w.name.toLowerCase().includes(q) ||
                w.description.toLowerCase().includes(q)
            )
            .map((world) => (
              <article
                key={world.id}
                className="overflow-hidden rounded-2xl border border-purple-200/20 bg-[#090415]/85 backdrop-blur-xl"
              >
                {world.imageUrl && (
                  <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-purple-200/15">
                    <img
                      src={world.imageUrl}
                      alt={world.name}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090415] via-transparent to-transparent" />
                  </div>
                )}
                <div className="space-y-2.5 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs text-purple-200/85">
                        <Globe className="h-3.5 w-3.5" />
                        <span>{world.atmosphere}</span>
                      </p>
                      <h3 className="font-display mt-1 text-2xl font-semibold text-white">
                        {world.name}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openModalForEdit(world.id)}
                        className="rounded p-1 text-[#cfc6e4] hover:text-white"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (worlds.length <= 1) return;
                          onSaveWorlds(worlds.filter((w) => w.id !== world.id));
                        }}
                        className="rounded p-1 text-[#a596c7] hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed text-[#d7cee9]">{world.description}</p>
                  <div className="border-t border-purple-200/12 pt-2.5 text-xs text-[#cfc6e4]">
                    <p>
                      <strong className="text-purple-200">Người trấn giữ:</strong>{' '}
                      {world.rulerOrGuardian}
                    </p>
                    <p className="mt-1">
                      <strong className="text-purple-200">Quy luật:</strong> {world.laws}
                    </p>
                  </div>
                </div>
              </article>
            ))}
        </div>
      )}

      {/* 3. FACTIONS GRID */}
      {category === 'factions' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {factions
            .filter(
              (f) =>
                !q ||
                f.name.toLowerCase().includes(q) ||
                f.leader.toLowerCase().includes(q) ||
                f.history.toLowerCase().includes(q)
            )
            .map((fac) => (
              <article
                key={fac.id}
                className="flex flex-col justify-between rounded-2xl border border-purple-200/20 bg-[#090415]/85 p-5 backdrop-blur-xl"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-purple-200">
                      <Shield className="h-3.5 w-3.5" />
                      <span>Đứng đầu: {fac.leader}</span>
                    </p>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openModalForEdit(fac.id)}
                        className="text-[#cfc6e4] hover:text-white"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onSaveFactions(factions.filter((f) => f.id !== fac.id))
                        }
                        className="text-[#a596c7] hover:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-white">{fac.name}</h3>
                  <p className="text-xs text-purple-200/80">{fac.territory}</p>
                  <p className="text-sm leading-relaxed text-[#d7cee9]">{fac.history}</p>
                </div>
                <p className="mt-4 border-t border-purple-200/12 pt-3 text-xs text-[#cfc6e4]">
                  {fac.traits}
                </p>
              </article>
            ))}
        </div>
      )}

      {/* 4. RACES GRID */}
      {category === 'races' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {races
            .filter((r) => !q || r.name.toLowerCase().includes(q) || r.lore.toLowerCase().includes(q))
            .map((race) => (
              <article
                key={race.id}
                className="rounded-2xl border border-purple-200/20 bg-[#090415]/85 p-5 backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs text-purple-200/85">
                      <Users className="h-3.5 w-3.5" />
                      <span>{race.origin}</span>
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-white">
                      {race.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openModalForEdit(race.id)}
                      className="text-[#cfc6e4] hover:text-white"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSaveRaces(races.filter((r) => r.id !== race.id))}
                      className="text-[#a596c7] hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#d7cee9]">{race.lore}</p>
                <div className="mt-4 space-y-1 border-t border-purple-200/12 pt-3 text-xs text-[#cfc6e4]">
                  <p>
                    <strong className="text-purple-200">Tuổi thọ:</strong> {race.lifespan}
                  </p>
                  <p>
                    <strong className="text-purple-200">Thiên phú:</strong> {race.innateAbilities}
                  </p>
                </div>
              </article>
            ))}
        </div>
      )}

      {/* 5. LOCATIONS GRID */}
      {category === 'locations' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {locations
            .filter(
              (l) =>
                !q ||
                l.name.toLowerCase().includes(q) ||
                l.worldName.toLowerCase().includes(q)
            )
            .map((loc) => (
              <article
                key={loc.id}
                className="rounded-2xl border border-purple-200/20 bg-[#090415]/85 p-5 backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs text-purple-200/85">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>
                        {loc.worldName} · {loc.dangerLevel}
                      </span>
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-white">
                      {loc.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openModalForEdit(loc.id)}
                      className="text-[#cfc6e4] hover:text-white"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSaveLocations(locations.filter((l) => l.id !== loc.id))
                      }
                      className="text-[#a596c7] hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#d7cee9]">{loc.description}</p>
                <p className="mt-3 border-t border-purple-200/12 pt-3 text-xs text-[#cfc6e4]">
                  <strong className="text-purple-200">Người canh giữ:</strong> {loc.guardian}
                </p>
              </article>
            ))}
        </div>
      )}

      {/* 6. RELATIONSHIPS GRID */}
      {category === 'relationships' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {relationships
            .filter(
              (r) =>
                !q ||
                r.fromName.toLowerCase().includes(q) ||
                r.toName.toLowerCase().includes(q) ||
                r.bondType.toLowerCase().includes(q)
            )
            .map((rel) => (
              <article
                key={rel.id}
                className="rounded-2xl border border-purple-200/20 bg-[#090415]/85 p-5 backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-medium text-purple-200">
                      <Link2 className="h-3.5 w-3.5" />
                      <span>{rel.bondType}</span>
                    </p>
                    <h3 className="font-display mt-1 text-2xl font-semibold text-white">
                      {rel.fromName} ↔ {rel.toName}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openModalForEdit(rel.id)}
                      className="text-[#cfc6e4] hover:text-white"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onSaveRelationships(relationships.filter((r) => r.id !== rel.id))
                      }
                      className="text-[#a596c7] hover:text-rose-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#d7cee9]">{rel.summary}</p>
              </article>
            ))}
        </div>
      )}

      {/* Generic Modal for Creating / Editing CHAR Entries */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <form
            onSubmit={handleFormSubmit}
            className="max-h-[90vh] w-full max-w-lg space-y-4 overflow-y-auto rounded-2xl border border-purple-200/30 bg-[#0b0518] p-6"
          >
            <div className="flex items-center justify-between border-b border-purple-200/15 pb-3">
              <h2 className="font-display text-2xl font-semibold text-white">
                {editingId ? 'Chỉnh sửa dữ liệu' : 'Thêm mới vào CHAR'} ·{' '}
                {CHAR_TABS.find((t) => t.id === category)?.label}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-purple-200 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">
                {category === 'relationships' ? 'Nhân vật thứ nhất *' : 'Tên gọi *'}
              </label>
              <input
                required
                value={fieldA}
                onChange={(e) => setFieldA(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">
                {category === 'characters' && 'Danh hiệu'}
                {category === 'worlds' && 'Không khí / Chủ đề'}
                {category === 'factions' && 'Người đứng đầu'}
                {category === 'races' && 'Nguồn gốc'}
                {category === 'locations' && 'Thuộc thế giới'}
                {category === 'relationships' && 'Nhân vật thứ hai'}
              </label>
              <input
                value={fieldB}
                onChange={(e) => setFieldB(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">
                {category === 'characters' && 'Thế giới đại diện / Phe phái'}
                {category === 'worlds' && 'Người cai quản'}
                {category === 'factions' && 'Địa bàn'}
                {category === 'races' && 'Tuổi thọ'}
                {category === 'locations' && 'Mức độ / Trạng thái'}
                {category === 'relationships' && 'Loại quan hệ'}
              </label>
              <input
                value={fieldC}
                onChange={(e) => setFieldC(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            {category !== 'relationships' && (
              <div>
                <label className="block text-xs text-[#cfc6e4]">
                  {category === 'characters' && 'Chủng tộc'}
                  {category === 'worlds' && 'Quy luật thế giới'}
                  {category === 'factions' && 'Đặc trưng'}
                  {category === 'races' && 'Năng lực bẩm sinh'}
                  {category === 'locations' && 'Người canh giữ'}
                </label>
                <input
                  value={fieldD}
                  onChange={(e) => setFieldD(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="block text-xs text-[#cfc6e4]">Mô tả chi tiết</label>
              <textarea
                rows={3}
                value={fieldE}
                onChange={(e) => setFieldE(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            {(category === 'characters' || category === 'worlds') && (
              <div>
                <label className="block text-xs text-[#cfc6e4]">Hình ảnh</label>
                <div className="mt-1.5 flex items-center gap-3">
                  {imageField && (
                    <img
                      src={imageField}
                      alt="Xem trước"
                      className="h-14 w-14 rounded-lg border border-purple-200/25 object-cover"
                    />
                  )}
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-purple-200/30 bg-purple-900/30 px-3.5 py-2 text-xs font-medium text-purple-100 hover:bg-purple-800/45">
                    <ImagePlus className="h-4 w-4" />
                    <span>Tải ảnh lên</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadImage}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            )}

            <div className="flex justify-end gap-2 border-t border-purple-200/15 pt-4">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg border border-purple-200/20 px-4 py-2 text-xs text-[#cfc6e4]"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2 text-xs font-semibold text-white"
              >
                Lưu dữ liệu
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Shared Character Editor Modal (Synced with ROLEPLAY Portal) */}
      {charEditorMode && (
        <CharacterEditorModal
          mode={charEditorMode}
          initialCharacter={editingCharRecord}
          worlds={worlds}
          factions={factions}
          races={races}
          onClose={() => setCharEditorMode(null)}
          onSave={(savedChar, ensureWorld) => {
            onSaveSharedCharacter(savedChar, ensureWorld);
            setCharEditorMode(null);
            onFlashNotice(
              `Đã lưu "${savedChar.name}" và đồng bộ trực tiếp sang Cổng ROLEPLAY & Gallery.`
            );
          }}
          onErrorNotice={onFlashNotice}
        />
      )}
    </section>
  );
}
