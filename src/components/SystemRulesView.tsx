import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  Flame,
  Plus,
  Search,
  Shield,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import { playClickChime } from '../utils/sound';
import type {
  RoleplayGuideData,
  SystemAbilityItem,
  SystemItemEntry,
  SystemMechanicSection,
} from '../types/system';

type SystemSectionTab =
  | 'realms'
  | 'abilities'
  | 'items'
  | 'combat'
  | 'rules'
  | 'special';

interface SystemRulesViewProps {
  realmTiers: { tier: string; name: string; aura: string; description: string }[];
  abilities: SystemAbilityItem[];
  items: SystemItemEntry[];
  combatMechanics: SystemMechanicSection[];
  guide: RoleplayGuideData;
  specialMechanics: SystemMechanicSection[];
  onAddAbility: (ability: SystemAbilityItem) => void;
  onAddItem: (item: SystemItemEntry) => void;
  onFlashNotice: (msg: string) => void;
}

const SYSTEM_TABS: { id: SystemSectionTab; label: string }[] = [
  { id: 'realms', label: 'Cấp bậc & Sức mạnh' },
  { id: 'abilities', label: 'Kỹ năng & Năng lực' },
  { id: 'items', label: 'Vật phẩm & Trang bị' },
  { id: 'combat', label: 'Hệ thống chiến đấu' },
  { id: 'rules', label: 'Quy tắc vận hành' },
  { id: 'special', label: 'Cơ chế đặc biệt' },
];

export function SystemRulesView({
  realmTiers,
  abilities,
  items,
  combatMechanics,
  guide,
  specialMechanics,
  onAddAbility,
  onAddItem,
  onFlashNotice,
}: SystemRulesViewProps) {
  const [section, setSection] = useState<SystemSectionTab>('realms');
  const [search, setSearch] = useState('');

  // Modal state for adding custom ability or item
  const [modalType, setModalType] = useState<'ability' | 'item' | null>(null);
  const [nameInput, setNameInput] = useState('');
  const [metaA, setMetaA] = useState('');
  const [metaB, setMetaB] = useState('');
  const [metaC, setMetaC] = useState('');
  const [descInput, setDescInput] = useState('');

  const q = search.trim().toLowerCase();

  const openModal = (type: 'ability' | 'item') => {
    playClickChime();
    setNameInput('');
    setMetaA('');
    setMetaB('');
    setMetaC('');
    setDescInput('');
    setModalType(type);
  };

  const handleSubmitModal = (e: FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    if (modalType === 'ability') {
      onAddAbility({
        id: `abi-${Date.now()}`,
        name: nameInput.trim(),
        school: metaA.trim() || 'Ma Pháp Ánh Trăng',
        tier: metaB.trim() || 'Phổ Thông',
        cost: metaC.trim() || '20 Ma Lực Trăng',
        description: descInput.trim() || 'Kỹ năng mới trong hệ thống Hắc Lãnh Nguyệt.',
      });
      setSection('abilities');
      onFlashNotice('Đã thêm kỹ năng vào hệ thống.');
    } else if (modalType === 'item') {
      onAddItem({
        id: `item-${Date.now()}`,
        name: nameInput.trim(),
        type: metaA.trim() || 'Pháp Bảo',
        rarity: metaB.trim() || 'Hiếm',
        owner: metaC.trim() || 'Kho Lưu Trữ Thần Giới',
        effect: descInput.trim() || 'Hiệu ứng ma thuật bổ trợ trong nhập vai.',
      });
      setSection('items');
      onFlashNotice('Đã thêm vật phẩm vào hệ thống.');
    }

    setModalType(null);
  };

  return (
    <section className="animate-panel-rise mt-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-purple-200/22 bg-[#080412]/84 p-6 backdrop-blur-xl sm:flex-row sm:items-end lg:p-7">
        <div>
          <p className="text-xs font-semibold tracking-wider text-purple-300">
            04 · SYSTEM · CƠ CHẾ &amp; QUY TẮC GAME
          </p>
          <h1 className="font-display mt-1 text-3xl font-semibold text-white sm:text-4xl">
            Hệ Thống Vận Hành Hắc Lãnh Nguyệt
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[#d4cae8]">
            Tra cứu thang cảnh giới sức mạnh, kho kỹ năng ma pháp, trang bị truyền thuyết, luật
            chiến đấu và cơ chế đặc biệt của Cổng Đa Thế Giới.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => openModal('ability')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-purple-200/30 bg-[#120826]/85 px-3.5 py-2 text-xs font-semibold text-purple-100 hover:border-purple-200/65"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Thêm kỹ năng</span>
          </button>
          <button
            type="button"
            onClick={() => openModal('item')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-3.5 py-2 text-xs font-semibold text-white hover:brightness-110"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Thêm vật phẩm</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-tabs + Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {SYSTEM_TABS.map((t) => {
            const active = section === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  playClickChime();
                  setSection(t.id);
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

        {(section === 'abilities' || section === 'items') && (
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9d90bc]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Lọc kỹ năng hoặc trang bị…"
              className="w-full rounded-xl border border-purple-200/20 bg-[#080412]/85 py-2 pl-9 pr-3 text-xs text-white placeholder:text-[#8679a6] focus:border-purple-300 focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* 1. CẤP BẬC & SỨC MẠNH */}
      {section === 'realms' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {realmTiers.map((r) => (
            <article
              key={r.tier}
              className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-5 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between gap-2 text-xs text-purple-200/90">
                <span className="font-semibold">{r.tier}</span>
                <span className="text-[#c8bde2]">{r.aura}</span>
              </div>
              <h3 className="font-display mt-1.5 text-2xl font-semibold text-white">{r.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#d7cee9]">{r.description}</p>
            </article>
          ))}
        </div>
      )}

      {/* 2. KỸ NĂNG & NĂNG LỰC */}
      {section === 'abilities' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {abilities
            .filter(
              (a) =>
                !q ||
                a.name.toLowerCase().includes(q) ||
                a.school.toLowerCase().includes(q) ||
                a.description.toLowerCase().includes(q)
            )
            .map((abi) => (
              <article
                key={abi.id}
                className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-5 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-purple-200/90">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Flame className="h-3.5 w-3.5" />
                    <span>{abi.school}</span>
                  </span>
                  <span>{abi.tier}</span>
                </div>
                <h3 className="font-display mt-1.5 text-2xl font-semibold text-white">
                  {abi.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#d7cee9]">{abi.description}</p>
                <p className="mt-3 border-t border-purple-200/12 pt-2.5 text-xs text-[#cfc6e4]">
                  <strong className="text-purple-200">Tiêu hao:</strong> {abi.cost}
                </p>
              </article>
            ))}
        </div>
      )}

      {/* 3. VẬT PHẨM & TRANG BỊ */}
      {section === 'items' && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items
            .filter(
              (it) =>
                !q ||
                it.name.toLowerCase().includes(q) ||
                it.type.toLowerCase().includes(q) ||
                it.effect.toLowerCase().includes(q)
            )
            .map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-5 backdrop-blur-xl"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-purple-200/90">
                  <span className="flex items-center gap-1.5 font-semibold">
                    <Shield className="h-3.5 w-3.5" />
                    <span>{item.type}</span>
                  </span>
                  <span>{item.rarity}</span>
                </div>
                <h3 className="font-display mt-1.5 text-2xl font-semibold text-white">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#d7cee9]">{item.effect}</p>
                <p className="mt-3 border-t border-purple-200/12 pt-2.5 text-xs text-[#cfc6e4]">
                  <strong className="text-purple-200">Sở hữu / Lưu giữ:</strong> {item.owner}
                </p>
              </article>
            ))}
        </div>
      )}

      {/* 4. HỆ THỐNG CHIẾN ĐẤU */}
      {section === 'combat' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {combatMechanics.map((sec) => (
            <article
              key={sec.id}
              className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-6 backdrop-blur-xl"
            >
              <p className="flex items-center gap-1.5 text-xs font-semibold text-purple-300">
                <Swords className="h-3.5 w-3.5" />
                <span>CƠ CHẾ GIAO TRANH</span>
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-white">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e6dff5]">{sec.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-purple-200/12 pt-3 text-sm text-[#cfc6e4]">
                {sec.details.map((d) => (
                  <li key={d}>· {d}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      {/* 5. QUY TẮC VẬN HÀNH */}
      {section === 'rules' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-6 backdrop-blur-xl">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-purple-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>HƯỚNG DẪN CHÀO MỪNG</span>
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#e6dff5]">{guide.systemWelcome}</p>
            <p className="mt-2 text-sm leading-relaxed text-[#cfc6e4]">{guide.storyIntro}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-6 backdrop-blur-xl">
              <h3 className="font-display text-2xl font-semibold text-white">
                Quy tắc nhập vai
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#d7cee9]">
                {guide.roleplayRules.map((r) => (
                  <li key={r}>· {r}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-6 backdrop-blur-xl">
              <h3 className="font-display text-2xl font-semibold text-white">
                Quy tắc tương tác User
              </h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#d7cee9]">
                {guide.interactionRules.map((r) => (
                  <li key={r}>· {r}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 6. CƠ CHẾ ĐẶC BIỆT */}
      {section === 'special' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {specialMechanics.map((sec) => (
            <article
              key={sec.id}
              className="rounded-2xl border border-purple-200/20 bg-[#090415]/86 p-6 backdrop-blur-xl"
            >
              <p className="flex items-center gap-1.5 text-xs font-semibold text-purple-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>CƠ CHẾ ĐẶC BIỆT</span>
              </p>
              <h3 className="font-display mt-1 text-2xl font-semibold text-white">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#e6dff5]">{sec.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-purple-200/12 pt-3 text-sm text-[#cfc6e4]">
                {sec.details.map((d) => (
                  <li key={d}>· {d}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}

      {/* Modal Add Ability or Item */}
      {modalType && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <form
            onSubmit={handleSubmitModal}
            className="w-full max-w-md space-y-4 rounded-2xl border border-purple-200/30 bg-[#0b0518] p-6"
          >
            <div className="flex items-center justify-between border-b border-purple-200/15 pb-3">
              <h2 className="font-display text-2xl font-semibold text-white">
                {modalType === 'ability' ? 'Thêm kỹ năng mới' : 'Thêm vật phẩm mới'}
              </h2>
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="text-purple-200 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">Tên gọi *</label>
              <input
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">
                {modalType === 'ability' ? 'Hệ phái ma pháp' : 'Loại trang bị'}
              </label>
              <input
                value={metaA}
                onChange={(e) => setMetaA(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#cfc6e4]">
                  {modalType === 'ability' ? 'Cấp bậc' : 'Độ hiếm'}
                </label>
                <input
                  value={metaB}
                  onChange={(e) => setMetaB(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#cfc6e4]">
                  {modalType === 'ability' ? 'Tiêu hao ma lực' : 'Chủ sở hữu'}
                </label>
                <input
                  value={metaC}
                  onChange={(e) => setMetaC(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#cfc6e4]">Mô tả chi tiết</label>
              <textarea
                rows={3}
                value={descInput}
                onChange={(e) => setDescInput(e.target.value)}
                className="mt-1 w-full rounded-lg border border-purple-200/25 bg-[#05020b] px-3 py-2 text-sm text-white focus:border-purple-300 focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 border-t border-purple-200/15 pt-4">
              <button
                type="button"
                onClick={() => setModalType(null)}
                className="rounded-lg border border-purple-200/20 px-4 py-2 text-xs text-[#cfc6e4]"
              >
                Hủy
              </button>
              <button
                type="submit"
                className="rounded-lg bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2 text-xs font-semibold text-white"
              >
                Lưu vào System
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
