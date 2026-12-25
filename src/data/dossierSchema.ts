import type { RoleplayCharacter } from '../types/system';

export interface DossierFieldDef {
  key: string;
  label: string;
  multiline?: boolean;
  /** Optional safe mapping ONLY from fields that genuinely exist on RoleplayCharacter. Never fabricates data. */
  getDefault?: (c: RoleplayCharacter) => string;
}

export interface DossierMediaSlotDef {
  key: string;
  label: string;
  aspect: 'portrait' | 'landscape' | 'square';
  note?: string;
}

export interface DossierSectionDef {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  fields: DossierFieldDef[];
  mediaSlots?: DossierMediaSlotDef[];
  hasColorPalette?: boolean;
  hasOutfitPalette?: boolean;
  hasStats?: boolean;
  defaultOpen?: boolean;
}

export const DOSSIER_STAT_DEFS: { key: string; label: string }[] = [
  { key: 'strength', label: 'Sức mạnh' },
  { key: 'speed', label: 'Tốc độ' },
  { key: 'intelligence', label: 'Trí tuệ' },
  { key: 'endurance', label: 'Thể lực / Bền bỉ' },
  { key: 'energy', label: 'Năng lượng / Ma lực' },
  { key: 'charisma', label: 'Ảnh hưởng / Thần thái' },
];

export const DOSSIER_MEDIA_SLOTS: DossierMediaSlotDef[] = [
  { key: 'fullBody', label: 'Ảnh toàn thân', aspect: 'portrait' },
  { key: 'portrait', label: 'Ảnh chân dung / Cận mặt', aspect: 'portrait' },
  { key: 'eyes', label: 'Chi tiết đôi mắt', aspect: 'landscape' },
  { key: 'hair', label: 'Chi tiết mái tóc', aspect: 'landscape' },
  { key: 'sideProfile', label: 'Góc nghiêng', aspect: 'portrait' },
  { key: 'backView', label: 'Góc nhìn phía sau', aspect: 'portrait' },
  { key: 'outfit', label: 'Ảnh trang phục', aspect: 'portrait' },
  { key: 'accessories', label: 'Ảnh phụ kiện', aspect: 'square' },
  { key: 'symbol', label: 'Ảnh biểu tượng / Dấu ấn', aspect: 'square' },
  { key: 'mascot', label: 'Động vật / Linh vật', aspect: 'square' },
  { key: 'poses', label: 'Ảnh tư thế', aspect: 'landscape' },
  { key: 'expressions', label: 'Ảnh biểu cảm', aspect: 'landscape' },
];

const MEDIA_SLOT_BY_KEY = Object.fromEntries(
  DOSSIER_MEDIA_SLOTS.map((s) => [s.key, s])
) as Record<string, DossierMediaSlotDef>;

const cleanExisting = (val?: string): string => {
  if (!val) return '';
  const trimmed = val.trim();
  if (!trimmed || trimmed.toLowerCase() === 'không rõ') return '';
  return trimmed;
};

export const DOSSIER_SECTIONS: DossierSectionDef[] = [
  {
    id: 'section-a',
    code: 'A',
    title: 'Phần giới thiệu',
    subtitle: 'Định danh, câu nói đặc trưng, bảng màu và biểu tượng đại diện',
    defaultOpen: true,
    hasColorPalette: true,
    fields: [
      { key: 'displayName', label: 'Tên nhân vật', getDefault: (c) => cleanExisting(c.name) },
      { key: 'aliases', label: 'Tên khác / biệt danh', getDefault: (c) => cleanExisting(c.title) },
      {
        key: 'signatureQuote',
        label: 'Câu nói đặc trưng',
        multiline: true,
      },
      { key: 'emblemName', label: 'Biểu tượng đại diện' },
    ],
    mediaSlots: [MEDIA_SLOT_BY_KEY.fullBody, MEDIA_SLOT_BY_KEY.portrait],
  },
  {
    id: 'section-b',
    code: 'B',
    title: 'Thông tin cơ bản',
    subtitle: 'Hồ sơ lý lịch và phân loại gốc của nhân vật',
    defaultOpen: true,
    fields: [
      { key: 'fullName', label: 'Họ và tên', getDefault: (c) => cleanExisting(c.name) },
      { key: 'gender', label: 'Giới tính', getDefault: (c) => cleanExisting(c.gender) },
      { key: 'age', label: 'Tuổi', getDefault: (c) => cleanExisting(c.age) },
      { key: 'birthday', label: 'Ngày sinh' },
      { key: 'zodiac', label: 'Cung hoàng đạo' },
      { key: 'nationality', label: 'Quốc tịch' },
      { key: 'height', label: 'Chiều cao' },
      { key: 'weight', label: 'Cân nặng' },
      { key: 'occupation', label: 'Nghề nghiệp' },
      { key: 'education', label: 'Học vấn' },
      { key: 'race', label: 'Chủng tộc', getDefault: (c) => cleanExisting(c.race) },
      { key: 'identity', label: 'Thân phận', getDefault: (c) => cleanExisting(c.faction) },
      { key: 'currentStatus', label: 'Tình trạng hiện tại' },
    ],
  },
  {
    id: 'section-c',
    code: 'C',
    title: 'Ngoại hình',
    subtitle: 'Mô tả diện mạo và các khung hình cận cảnh tham chiếu',
    defaultOpen: true,
    fields: [
      {
        key: 'faceOverall',
        label: 'Tổng thể gương mặt',
        multiline: true,
        getDefault: (c) => cleanExisting(c.appearance),
      },
      { key: 'eyes', label: 'Đôi mắt' },
      { key: 'hair', label: 'Mái tóc' },
      { key: 'skin', label: 'Làn da' },
      { key: 'build', label: 'Vóc dáng' },
      { key: 'distinguishingMarks', label: 'Đặc điểm nhận dạng' },
      { key: 'auraPresence', label: 'Thần thái' },
      { key: 'commonExpression', label: 'Biểu cảm thường thấy' },
    ],
    mediaSlots: [
      MEDIA_SLOT_BY_KEY.portrait,
      MEDIA_SLOT_BY_KEY.eyes,
      MEDIA_SLOT_BY_KEY.hair,
      MEDIA_SLOT_BY_KEY.sideProfile,
      MEDIA_SLOT_BY_KEY.backView,
    ],
  },
  {
    id: 'section-d',
    code: 'D',
    title: 'Tính cách',
    subtitle: 'Bản tính tổng thể và cách phản ứng theo từng hoàn cảnh',
    defaultOpen: true,
    fields: [
      {
        key: 'overall',
        label: 'Tính cách tổng thể',
        multiline: true,
        getDefault: (c) => cleanExisting(c.personality),
      },
      { key: 'withStrangers', label: 'Khi ở cùng người lạ', multiline: true },
      { key: 'withLovedOnes', label: 'Khi ở cùng người thân', multiline: true },
      { key: 'strengths', label: 'Ưu điểm', multiline: true },
      { key: 'weaknesses', label: 'Khuyết điểm', multiline: true },
      { key: 'emotionalStates', label: 'Khi vui, buồn, tức giận, ngại ngùng', multiline: true },
      { key: 'underStress', label: 'Khi căng thẳng', multiline: true },
      { key: 'dislikes', label: 'Những điều không thích', multiline: true },
    ],
  },
  {
    id: 'section-e',
    code: 'E',
    title: 'Sở thích và đam mê',
    subtitle: 'Những điều nuôi dưỡng cảm hứng và đời sống tinh thần',
    fields: [
      { key: 'mainHobbies', label: 'Sở thích chính', multiline: true },
      { key: 'favoriteActivities', label: 'Hoạt động yêu thích', multiline: true },
      { key: 'freeTime', label: 'Thú vui lúc rảnh', multiline: true },
      { key: 'passions', label: 'Đam mê', multiline: true },
      { key: 'interests', label: 'Lĩnh vực quan tâm', multiline: true },
      { key: 'hiddenHobbies', label: 'Sở thích ít người biết', multiline: true },
    ],
  },
  {
    id: 'section-f',
    code: 'F',
    title: 'Động vật và sinh vật',
    subtitle: 'Thú cưng, linh vật và sinh vật đặc trưng gắn với nhân vật',
    fields: [
      { key: 'favoriteAnimal', label: 'Động vật yêu thích nhất' },
      { key: 'otherLikedAnimals', label: 'Các loài động vật yêu thích khác', multiline: true },
      { key: 'pet', label: 'Thú cưng', multiline: true },
      { key: 'dislikedAnimals', label: 'Động vật không thích hoặc sợ' },
      { key: 'mascot', label: 'Linh vật đại diện' },
      { key: 'signatureCreature', label: 'Sinh vật đặc trưng gắn với nhân vật', multiline: true },
    ],
    mediaSlots: [MEDIA_SLOT_BY_KEY.mascot],
  },
  {
    id: 'section-g',
    code: 'G',
    title: 'Biểu tượng và dấu ấn riêng',
    subtitle: 'Ký hiệu cá nhân, hình xăm, họa tiết và ý nghĩa biểu trưng',
    hasColorPalette: true,
    fields: [
      { key: 'personalSymbol', label: 'Biểu tượng cá nhân' },
      { key: 'signatureSign', label: 'Ký hiệu đặc trưng' },
      { key: 'tattoo', label: 'Hình xăm' },
      { key: 'favoritePattern', label: 'Họa tiết yêu thích' },
      { key: 'symbolMeaning', label: 'Ý nghĩa biểu tượng', multiline: true },
      { key: 'signatureColorText', label: 'Màu sắc đại diện' },
      { key: 'crestOrMark', label: 'Huy hiệu hoặc dấu ấn riêng' },
    ],
    mediaSlots: [MEDIA_SLOT_BY_KEY.symbol],
  },
  {
    id: 'section-h',
    code: 'H',
    title: 'Phụ kiện',
    subtitle: 'Trang sức, vật bất ly thân và các phụ kiện nhận diện',
    fields: [
      { key: 'jewelry', label: 'Trang sức' },
      { key: 'watch', label: 'Đồng hồ' },
      { key: 'rings', label: 'Nhẫn' },
      { key: 'necklace', label: 'Dây chuyền' },
      { key: 'earrings', label: 'Khuyên tai' },
      { key: 'glasses', label: 'Kính' },
      { key: 'bag', label: 'Túi xách / balo' },
      { key: 'essentialItem', label: 'Vật bất ly thân' },
      { key: 'otherAccessories', label: 'Những phụ kiện đặc trưng khác', multiline: true },
    ],
    mediaSlots: [MEDIA_SLOT_BY_KEY.accessories],
  },
  {
    id: 'section-i',
    code: 'I',
    title: 'Trang phục',
    subtitle: 'Phong cách phục trang theo từng bối cảnh và bảng màu',
    hasOutfitPalette: true,
    fields: [
      { key: 'mainStyle', label: 'Phong cách chủ đạo' },
      { key: 'casualOutfit', label: 'Trang phục thường ngày', multiline: true },
      { key: 'schoolWorkOutfit', label: 'Trang phục đi học / đi làm', multiline: true },
      { key: 'formalOutfit', label: 'Trang phục dự tiệc', multiline: true },
      { key: 'specialOutfit', label: 'Trang phục đặc biệt', multiline: true },
      { key: 'footwear', label: 'Giày dép' },
      { key: 'outfitPaletteNote', label: 'Bảng màu trang phục' },
    ],
    mediaSlots: [MEDIA_SLOT_BY_KEY.outfit],
  },
  {
    id: 'section-j',
    code: 'J',
    title: 'Năng lực và kỹ năng',
    subtitle: 'Khả năng đặc biệt, sở trường, giới hạn và chỉ số tùy chọn',
    defaultOpen: true,
    hasStats: true,
    fields: [
      {
        key: 'specialAbility',
        label: 'Năng lực đặc biệt',
        multiline: true,
        getDefault: (c) => cleanExisting(c.abilitiesAndSkills),
      },
      { key: 'personalSkills', label: 'Kỹ năng cá nhân', multiline: true },
      { key: 'coreStrengths', label: 'Thế mạnh', multiline: true },
      { key: 'talents', label: 'Tài năng', multiline: true },
      { key: 'combatAbility', label: 'Khả năng chiến đấu', multiline: true },
      { key: 'weakness', label: 'Điểm yếu', multiline: true },
      { key: 'limits', label: 'Giới hạn năng lực', multiline: true },
    ],
  },
  {
    id: 'section-k',
    code: 'K',
    title: 'Học tập và công việc',
    subtitle: 'Chuyên môn, thành tích và những lĩnh vực nổi bật',
    fields: [
      { key: 'educationLevel', label: 'Trình độ học vấn' },
      { key: 'major', label: 'Chuyên ngành' },
      { key: 'achievements', label: 'Thành tích', multiline: true },
      { key: 'professionalSkills', label: 'Kỹ năng chuyên môn', multiline: true },
      { key: 'goodAt', label: 'Lĩnh vực giỏi', multiline: true },
      { key: 'badAt', label: 'Lĩnh vực không giỏi', multiline: true },
    ],
  },
  {
    id: 'section-l',
    code: 'L',
    title: 'Khẩu vị',
    subtitle: 'Món ăn, đồ uống, tráng miệng và nguyên liệu không thích',
    fields: [
      { key: 'favoriteFood', label: 'Món ăn yêu thích' },
      { key: 'favoriteDrink', label: 'Đồ uống yêu thích' },
      { key: 'sweets', label: 'Bánh ngọt' },
      { key: 'fruits', label: 'Trái cây' },
      { key: 'dislikedFood', label: 'Món ăn không thích' },
      { key: 'dislikedIngredients', label: 'Nguyên liệu không thích' },
    ],
  },
  {
    id: 'section-m',
    code: 'M',
    title: 'Thói quen sinh hoạt',
    subtitle: 'Nhịp sống thường ngày và các cử chỉ đặc trưng',
    fields: [
      { key: 'dailyRoutines', label: 'Thói quen thường ngày', multiline: true },
      { key: 'whenFree', label: 'Khi rảnh', multiline: true },
      { key: 'whenAlone', label: 'Khi ở một mình', multiline: true },
      { key: 'whenStressed', label: 'Khi căng thẳng', multiline: true },
      { key: 'whenAngry', label: 'Khi tức giận', multiline: true },
      { key: 'signatureGestures', label: 'Những cử chỉ đặc trưng', multiline: true },
    ],
  },
  {
    id: 'section-n',
    code: 'N',
    title: 'Gia thế và quan hệ',
    subtitle: 'Xuất thân, quá khứ, liên kết nhân vật và bí mật riêng',
    defaultOpen: true,
    fields: [
      { key: 'family', label: 'Gia đình', multiline: true },
      { key: 'origin', label: 'Xuất thân', multiline: true },
      {
        key: 'past',
        label: 'Quá khứ',
        multiline: true,
        getDefault: (c) => cleanExisting(c.biography),
      },
      {
        key: 'friends',
        label: 'Quan hệ bạn bè',
        multiline: true,
        getDefault: (c) => cleanExisting(c.relationships),
      },
      { key: 'romance', label: 'Quan hệ tình cảm', multiline: true },
      { key: 'allies', label: 'Đồng minh', multiline: true },
      { key: 'rivals', label: 'Đối thủ', multiline: true },
      { key: 'secrets', label: 'Những bí mật riêng', multiline: true },
    ],
  },
  {
    id: 'section-o',
    code: 'O',
    title: 'Vật dụng cá nhân',
    subtitle: 'Đồ mang theo thường xuyên, vật kỷ niệm và bộ sưu tập',
    fields: [
      { key: 'carriedItems', label: 'Những món đồ thường mang theo', multiline: true },
      { key: 'favoriteObjects', label: 'Đồ vật yêu thích', multiline: true },
      { key: 'sentimentalItems', label: 'Vật có giá trị tinh thần', multiline: true },
      { key: 'collection', label: 'Bộ sưu tập cá nhân', multiline: true },
      { key: 'memoryItems', label: 'Những món đồ gắn với kỷ niệm', multiline: true },
    ],
  },
  {
    id: 'section-p',
    code: 'P',
    title: 'Sức khỏe và đặc điểm cơ thể',
    subtitle: 'Thể trạng, dị ứng và những giới hạn thể chất nếu có',
    fields: [
      { key: 'healthStatus', label: 'Tình trạng sức khỏe' },
      { key: 'allergies', label: 'Dị ứng' },
      { key: 'stamina', label: 'Thể lực' },
      { key: 'physicalTraits', label: 'Đặc điểm cơ thể', multiline: true },
      { key: 'physicalLimits', label: 'Những giới hạn thể chất', multiline: true },
    ],
  },
  {
    id: 'section-q',
    code: 'Q',
    title: 'Tư thế và biểu cảm',
    subtitle: 'Các tư thế chuyển động và bảng biểu cảm tham chiếu',
    fields: [
      { key: 'standingPose', label: 'Tư thế đứng', multiline: true },
      { key: 'sittingPose', label: 'Tư thế ngồi', multiline: true },
      { key: 'actionPose', label: 'Tư thế hoạt động', multiline: true },
      { key: 'normalExpression', label: 'Biểu cảm bình thường', multiline: true },
      { key: 'signatureExpression', label: 'Biểu cảm đặc trưng', multiline: true },
    ],
    mediaSlots: [
      MEDIA_SLOT_BY_KEY.fullBody,
      MEDIA_SLOT_BY_KEY.sideProfile,
      MEDIA_SLOT_BY_KEY.backView,
      MEDIA_SLOT_BY_KEY.poses,
      MEDIA_SLOT_BY_KEY.expressions,
    ],
  },
  {
    id: 'section-r',
    code: 'R',
    title: 'Tổng kết nhân vật',
    subtitle: 'Chân dung tinh thần và dấu ấn tạo nên bản sắc riêng',
    defaultOpen: true,
    fields: [
      {
        key: 'shortSummary',
        label: 'Giới thiệu ngắn gọn',
        multiline: true,
        getDefault: (c) => cleanExisting(c.shortDesc),
      },
      { key: 'essence', label: 'Bản chất nhân vật', multiline: true },
      { key: 'definingTrait', label: 'Đặc điểm nổi bật nhất', multiline: true },
      {
        key: 'identityCore',
        label: 'Những điều tạo nên bản sắc riêng',
        multiline: true,
        getDefault: (c) => cleanExisting(c.storyRole),
      },
    ],
  },
];

/**
 * Resolves the exact displayed value for a dossier field without ever fabricating data.
 * Priority: explicit dossier value (including "Không áp dụng" or "" cleared explicitly) -> existing RoleplayCharacter field -> "".
 */
export function resolveDossierFieldValue(
  character: RoleplayCharacter,
  sectionId: string,
  field: DossierFieldDef
): string {
  const sectionData = character.dossier?.sections?.[sectionId];
  if (sectionData && Object.prototype.hasOwnProperty.call(sectionData, field.key)) {
    return sectionData[field.key] ?? '';
  }
  return field.getDefault ? field.getDefault(character) : '';
}

export function resolveDossierMediaSlot(
  character: RoleplayCharacter,
  slotKey: string
): string {
  const explicit = character.dossier?.mediaSlots?.[slotKey];
  if (explicit) return explicit;
  if (slotKey === 'fullBody' && character.imageUrl) {
    return character.imageUrl;
  }
  return '';
}

export function countSectionFilled(
  character: RoleplayCharacter,
  section: DossierSectionDef
): { filled: number; total: number } {
  const total = section.fields.length;
  let filled = 0;
  for (const field of section.fields) {
    const val = resolveDossierFieldValue(character, section.id, field).trim();
    if (val && val !== 'Chưa cập nhật') filled += 1;
  }
  return { filled, total };
}

export function countTotalDossierProgress(character: RoleplayCharacter): {
  filled: number;
  total: number;
} {
  let filled = 0;
  let total = 0;
  for (const sec of DOSSIER_SECTIONS) {
    const c = countSectionFilled(character, sec);
    filled += c.filled;
    total += c.total;
  }
  return { filled, total };
}
