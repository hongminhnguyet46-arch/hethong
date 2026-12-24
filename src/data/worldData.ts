import lanhHanBangPortrait from '../assets/images/rp_char_lanh_han_bang_1797998211513.jpg';
import gothicRomanceArtwork from '../assets/images/genre_gothic_romance_1797998211450.jpg';
import arcaneActionArtwork from '../assets/images/genre_arcane_action_1797998211020.jpg';
import type {
  FactionItem,
  GalleryEntry,
  GenreItem,
  LocationItem,
  RaceItem,
  RelationshipItem,
  RoleplayCharacter,
  RoleplayGuideData,
  SystemAbilityItem,
  SystemItemEntry,
  SystemMechanicSection,
  UserCharacter,
  WorldEvent,
  WorldItem,
  WorldRegion,
} from '../types/system';

export const CITADEL_BACKDROP_SRC = '/assets/aistudio/Ph_o___i_huy_n__o_d__i_tr_ng_t_m_4c670280.png';
export const WORLD_SANCTUARY_SRC = '/assets/aistudio/Th_nh_tr__huy_n__o_d__i_tr_ng_t_m_713d662e.png';
export const ROLEPLAY_COSMIC_BACKDROP_SRC = '/assets/aistudio/Gemini_Generated_Image_0cbacf0a4b4da1ed_74de4feb.png';
export const MAGIC_GATE_FRAME_SRC = '/assets/aistudio/02_MAIN_GATE_FRAME.png_24d8ad00.png';
export const PURPLE_SKY_GATE_SRC = '/assets/aistudio/C_ng_tr_i_t_m_huy_n__o_r_ng_m__611027ad.png';
export const KORO_SENSEI_PORTRAIT_SRC =
  '/assets/aistudio/Koro-sensei_ph_p_s__h_c_thu_t_huy_n_b__97754a5e.png';

export const ROLEPLAY_HOME_INTRO =
  'Chào mừng bước vào Hắc Lãnh Nguyệt — thế giới Gothic Fantasy huyền bí dưới ánh trăng tím vĩnh cửu. Hãy chọn một nhân vật để đọc hồ sơ, lắng nghe lời mở đầu của họ và tự do viết nên lời thoại cùng hành động của riêng bạn.';

export const INITIAL_ROLEPLAY_CHARACTERS: RoleplayCharacter[] = [
  {
    id: 'koro-sensei',
    name: 'Koro-sensei',
    title: 'Đại Giáo Sư Cổ Thư Trăng Khuyết · Chủ Nhiệm Ngoại Giới',
    shortDesc:
      'Thực thể bí ẩn mang nụ cười bất biến khoác áo lễ phục tốt nghiệp trăng khuyết, nắm giữ pho cổ thư ánh vàng tím và tốc độ siêu việt.',
    worldId: 'world-hoc-vien',
    worldName: 'Học Viện Ma Pháp & Thư Viện Mật Ấn',
    worldDescription:
      'Khu điện đường Gothic trang nghiêm lưu giữ hàng vạn cổ thư bay lơ lửng dưới ánh nến vàng tím và phong ấn băng tinh.',
    faction: 'Học Viện Ma Pháp Huyền Nguyệt',
    genres: ['Fantasy', 'Mystery', 'Action', 'Supernatural', 'Dark Fantasy'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Thực Thể Siêu Nhiên',
    appearance:
      'Gương mặt tròn màu vàng rực với nụ cười bất biến, đội mũ tốt nghiệp đen gắn tua vàng. Khoác bộ pháp bào đại pháp sư đen tím chạm khắc hoa văn vàng kim và đá thạch anh tím lấp lánh, cà vạt đen in biểu tượng trăng khuyết vàng; một xúc tu nâng bút lông tím ánh kim, tay kia mở cuốn ma đạo thư cổ đang bùng cháy ngọn lửa tím.',
    personality:
      'Hài hước, chu đáo, uyên bác nhưng ẩn giấu sự nghiêm túc và quyền năng đáng kinh ngạc khi bảo vệ học trò. Luôn lắng nghe, quan sát tỉ mỉ từng điểm mạnh của người đối diện và dẫn dắt họ bằng những bài thử thách bất ngờ.',
    biography:
      'Từ một vết nứt cổ xưa dẫn qua Cổng Thần Giới, Koro-sensei xuất hiện tại sảnh lớn của Học Viện Ma Pháp Huyền Nguyệt với pho cổ thư Trăng Khuyết trong tay. Thay vì gây náo loạn, vị thực thể siêu tốc này nhanh chóng trở thành người cố vấn đặc biệt cho những lữ khách vừa bước vào thế giới Hắc Lãnh Nguyệt.',
    abilitiesAndSkills:
      'Di chuyển với tốc độ Mach 20 tạo dư ảnh, điều khiển đa xúc tu linh hoạt, giải mã cổ thư Trăng Khuyết, dựng kết giới bảo hộ tức thời và truyền thụ kiến thức ma pháp đa hệ.',
    relationships:
      'Giữ mối liên hệ học thuật đặc biệt với Học Viện Ma Pháp Huyền Nguyệt và luôn sẵn lòng đón tiếp mọi lữ khách hay nhân vật User mới bước qua cánh cổng.',
    storyRole:
      'Nhân vật mở màn đầu tiên đứng sau cánh cổng 01 ROLEPLAY — người dẫn đường, vị thầy bí ẩn và đối tác nhập vai giàu chiều sâu cho mọi tuyến truyện học viện, hành động hoặc giải mã bí ẩn.',
    imageUrl: KORO_SENSEI_PORTRAIT_SRC,
    firstMessage: {
      locationContext:
        'Giữa đại sảnh Thư Viện Mật Ấn dưới ánh đèn pha lê tím và những giá sách cổ cao chạm vòm đá Gothic.',
      situation:
        'Hai cánh cổng phép thuật vừa khép lại phía sau lưng bạn; ngay trước bàn đọc sách cổ, vị giáo sư áo choàng đen viền trăng khuyết đã đứng chờ sẵn từ bao giờ.',
      openingAction:
        'Koro-sensei khẽ khép một nửa cuốn cổ thư bìa đen khắc ấn ký trăng khuyết vàng trên tay, ngón xúc tu còn lại chỉnh nhẹ chiếc mũ tốt nghiệp rồi nghiêng đầu nhìn bạn với nụ cười quen thuộc.',
      openingDialogue:
        '“Nurufufu~ Chào mừng em đã bước qua cánh cổng đến với Học Viện Huyền Nguyệt. Ta vừa lật xong trang đầu của cuốn cổ thư hôm nay đấy… Nào, vị lữ khách mới, em muốn bắt đầu buổi học đầu tiên bằng câu hỏi gì về thế giới này đây?”',
      interactionPrompt:
        'Hãy bước tới giới thiệu bản thân, hỏi về cuốn sách Trăng Khuyết trên tay thầy hoặc đề xuất một thử thách nhập vai ngay lúc này.',
    },
  },
];

export const INITIAL_USER_CHARACTERS: UserCharacter[] = [
  {
    id: 'user-char-1',
    slotNumber: 1,
    slotLabel: 'Nhân vật của tôi 01',
    name: 'Nhân Vật User 01',
    title: 'Người Mang Dấu Ấn Trăng Tím',
    shortDesc: 'Hồ sơ nhân vật thứ nhất của bạn — hãy gắn ảnh gốc và viết câu chuyện nhập vai riêng.',
    age: '20',
    gender: 'Tùy chỉnh',
    race: 'Nhân Tộc',
    appearance:
      'Chờ bạn gắn hình ảnh gốc và mô tả trang phục, ánh mắt, khí chất riêng của nhân vật này.',
    personality: 'Điềm tĩnh, giàu lòng tò mò trước những bí ẩn cổ xưa.',
    biography:
      'Tỉnh dậy ngay trước thềm Cổng Thần Giới vào đêm trăng tròn, mang theo một mảnh ký ức chưa hoàn chỉnh về lý do mình được triệu hồi.',
    abilitiesAndSkills: 'Cảm ứng dòng chảy ma lực cổ và mở khóa những cánh cửa đã bị niêm phong.',
    relationships: 'Người lữ hành mới đối diện lần đầu với các nhân vật tại Pháo Đài Huyền Nguyệt.',
    storyRole: 'Nhân vật chính do bạn điều khiển khi bắt đầu hành trình khám phá thế giới Roleplay.',
  },
  {
    id: 'user-char-2',
    slotNumber: 2,
    slotLabel: 'Nhân vật của tôi 02',
    name: 'Nhân Vật User 02',
    title: 'Học Đồ Học Viện Đêm Tối',
    shortDesc: 'Hồ sơ nhân vật thứ hai của bạn — sẵn sàng cho các tuyến truyện học viện hoặc hành động.',
    age: '21',
    gender: 'Tùy chỉnh',
    race: 'Bán Tinh Linh',
    appearance:
      'Chờ bạn gắn hình ảnh gốc và bổ sung chi tiết ngoại hình cho nhân vật thứ hai.',
    personality: 'Sắc sảo, độc lập, giữ bình tĩnh ngay cả giữa tình huống căng thẳng.',
    biography:
      'Từng đặt chân qua nhiều hòn đảo lơ lửng bên ngoài ranh giới trước khi nhận được mật thư mời vào Học Viện Ma Pháp Huyền Nguyệt.',
    abilitiesAndSkills: 'Phép thuật hộ thân tầm trung và sử dụng vũ khí nhẹ linh hoạt.',
    relationships: 'Có thể kết giao cùng các pháp sư học viện hoặc nhận ủy thác từ Ám Nguyệt Mật Các.',
    storyRole: 'Nhân vật linh hoạt dành cho các tuyến truyện điều tra, hành động hoặc đồng hành.',
  },
  {
    id: 'user-char-3',
    slotNumber: 3,
    slotLabel: 'Nhân vật của tôi 03',
    name: 'Nhân Vật User 03',
    title: 'Khách Bộ Hành Giữa Biển Sao',
    shortDesc: 'Hồ sơ nhân vật thứ ba của bạn — tự do định hình thân phận và lời thoại riêng.',
    age: '19',
    gender: 'Tùy chỉnh',
    race: 'Mộng Tộc',
    appearance:
      'Chờ bạn gắn hình ảnh gốc từ thiết bị để hoàn thiện diện mạo nhân vật thứ ba.',
    personality: 'Nhạy cảm với âm thanh và ký ức, giàu trực giác và sâu sắc.',
    biography:
      'Bị cuốn hút bởi truyền thuyết về ánh trăng tím và đàn Dạ Điệp, tự mình vượt qua màn sương để tìm kiếm một người hoặc một lời hứa cũ.',
    abilitiesAndSkills: 'Đọc dấu vết ký ức còn sót lại trên đồ vật và giao tiếp với sinh vật linh ảnh.',
    relationships: 'Dễ dàng tạo liên kết sâu sắc trong các tuyến truyện bí ẩn hoặc lãng mạn.',
    storyRole: 'Hóa thân chuyên biệt cho các màn nhập vai giàu cảm xúc và chiều sâu nội tâm.',
  },
];

export const WORLD_LORE_HISTORY = {
  intro:
    'Hắc Lãnh Nguyệt là vùng đất Gothic Fantasy trôi nổi tách biệt khỏi thế giới phàm trần dưới vòm trời đêm tím vĩnh hằng. Nơi đây kết hợp giữa những tòa pháo đài đá đen nguy nga, học viện cổ ngữ ma pháp và những hòn đảo bay lơ lửng giữa biển sương.',
  history:
    'Hàng nghìn năm trước, khi một mặt trăng tím khổng lồ xuất hiện trên bầu trời rạn nứt, phép thuật từ ánh trăng đã kết tinh những tàn tích cổ thành Pháo Đài Huyền Nguyệt và Thánh Trì sao đêm. Một cánh cổng phong ấn được dựng lên để bảo vệ vùng đất này — chỉ mở ra khi tìm thấy linh hồn có sự cộng hưởng thật sự.',
  powerLaws:
    'Mọi phép thuật trong Hắc Lãnh Nguyệt đều bắt nguồn từ ba quy luật lớn: Ma lực Ánh trăng (càng về đêm trăng tròn sức mạnh càng dồi dào), Giao ước Cổ ngữ (mọi lời thề nói ra trong đại điện đều mang ràng buộc thực sự) và Dấu ấn Linh hồn (chìa khóa mở cửa các khu vực bị niêm phong).',
};

export const WORLD_REGIONS: WorldRegion[] = [
  {
    id: 'phao-dai-trang-tim',
    name: 'Pháo Đài Trăng Tím',
    atmosphere: 'Uy nghiêm · Tĩnh lặng · Trung tâm quyền lực',
    description:
      'Tòa thành trì đá đen sừng sững với hàng trăm ngọn tháp nhọn vươn lên dưới mặt trăng tím khổng lồ, nơi đặt ngai vàng của Hắc Lãnh Nguyệt.',
  },
  {
    id: 'quang-truong-cong-troi',
    name: 'Quảng Trường Cổng Trời & Thánh Trì',
    atmosphere: 'Cổ xưa · Ánh sáng pháp trận · Ranh giới tiếp đón',
    description:
      'Sân đá rộng phản chiếu ánh trăng với vòng tròn pháp trận lớn khắc chìm dưới mặt đất, dẫn thẳng lên bậc thềm dài tiến vào điện chính.',
  },
  {
    id: 'hoc-vien-huyen-nguyet',
    name: 'Học Viện Ma Pháp & Thư Viện Mật Ấn',
    atmosphere: 'Huyền bí · Ánh nến vàng tím · Tri thức cổ đại',
    description:
      'Khu giảng đường và thư viện đồ sộ lưu giữ hàng vạn cuốn cổ thư bay lơ lửng, nơi Lãnh Hàn Băng khảo nghiệm những học đồ tinh anh.',
  },
  {
    id: 'thien-khong-quan-dao',
    name: 'Thiên Không Quần Đảo & Vực Sương Đêm',
    atmosphere: 'Phiêu lưu · Sương mù tím · Đàn Dạ Điệp',
    description:
      'Chuỗi hòn đảo đá lơ lửng nối với nhau bằng những cây cầu mảnh và thác nước đổ xuống khoảng không, địa bàn hoạt động của Ám Nguyệt Mật Các.',
  },
];

export const INITIAL_FACTIONS: FactionItem[] = [
  {
    id: 'toi-cao-dien',
    name: 'Tối Cao Điện Huyền Nguyệt',
    symbolType: 'moon',
    leader: 'Hắc Lãnh Nguyệt',
    members: ['Hắc Lãnh Nguyệt', 'Các Trưởng lão Hộ Điện', 'Đội Cận Vệ Trăng Tím'],
    territory: 'Đỉnh tháp và Đại điện trung tâm Pháo Đài Trăng Tím',
    relationships: 'Nắm quyền điều phối cao nhất; mọi tổ chức trong pháo đài đều tuân theo sắc lệnh của điện.',
    history:
      'Thành lập ngay từ thuở Pháo Đài Trăng Tím hình thành, lưu giữ ngai vàng và những giao ước lâu đời nhất của thế giới.',
    traits: 'Uy nghiêm tuyệt đối, biểu tượng là vầng trăng khuyết ôm lấy ngọn tháp cổ.',
  },
  {
    id: 'hoi-dong-tinh-tu',
    name: 'Hội Đồng Tinh Tú',
    symbolType: 'star',
    leader: 'Tử Vi Tinh Sứ',
    members: ['Tử Vi Tinh Sứ', 'Thất Tinh Kỵ Sĩ', 'Các Người Canh Đèn'],
    territory: 'Quảng Trường Cổng Trời & Tường thành bao quanh pháo đài',
    relationships: 'Giữ thế trung lập công tâm, phối hợp chặt chẽ cùng Học viện để kiểm soát khách vãng lai.',
    history:
      'Đội ngũ kỵ sĩ bảo vệ cánh cổng từ những ngày đầu tiên, đảm bảo không có thế lực bóng tối ngoại lai xâm phạm thành trì.',
    traits: 'Kỷ luật thép, giáp bạc phối tím, chiến đấu bằng ánh sáng sao và kết giới bảo hộ.',
  },
  {
    id: 'hoc-vien-ma-phap',
    name: 'Học Viện Ma Pháp Huyền Nguyệt',
    symbolType: 'academy',
    leader: 'Lãnh Hàn Băng',
    members: ['Viện trưởng Lãnh Hàn Băng', 'Các Giáo sư Cổ ngữ', 'Học viên tinh anh'],
    territory: 'Cánh Đông Pháo Đài & Thư Viện Mật Ấn',
    relationships: 'Hợp tác nghiên cứu cổ sử với Tối Cao Điện; trao đổi bản thảo bí mật với Ám Nguyệt Mật Các.',
    history:
      'Nơi bồi dưỡng các thế hệ pháp sư, học giả và những người sử dụng cổ ngữ ánh trăng.',
    traits: 'Trang trọng theo phong cách Gothic học viện, đề cao tri thức và kỷ luật phép thuật.',
  },
  {
    id: 'am-nguyet-mat-cac',
    name: 'Ám Nguyệt Mật Các',
    symbolType: 'butterfly',
    leader: 'Nguyệt Ảnh Ly',
    members: ['Nguyệt Ảnh Ly', 'Các Sứ giả Dạ Điệp', 'Ảnh Vệ Màn Sương'],
    territory: 'Ẩn hiện giữa biển mây và các hòn đảo ngoại vi',
    relationships: 'Hoạt động độc lập ngoài ánh sáng, cung cấp tin tức tình báo cho Chủ nhân tối cao.',
    history:
      'Tập hợp những pháp sư ảo ảnh giữ vai trò tai mắt thầm lặng bảo vệ pháo đài từ phía ngoài ranh giới.',
    traits: 'Bí ẩn, dùng đàn bướm phát sáng tím làm tín hiệu truyền tin trong đêm.',
  },
  {
    id: 'lien-minh-quan-dao',
    name: 'Liên Minh Thiên Không Quần Đảo',
    symbolType: 'islands',
    leader: 'Hội Đồng Đảo Chủ',
    members: ['Các Thủ lĩnh Đảo bay', 'Thợ chế tác Đá Ánh Trăng', 'Người Dẫn Đường Sương Mù'],
    territory: 'Các hòn đảo lơ lửng phía ngoài cổng lớn',
    relationships: 'Giao thương cổ vật và bản đồ cùng Học viện; tôn trọng chủ quyền của Pháo Đài.',
    history:
      'Cộng đồng cư dân tự do sống rải rác trên những vách đảo trôi nổi từ trước khi cánh cổng được phong ấn.',
    traits: 'Tự do, phóng khoáng, nắm giữ nhiều truyền thuyết dân gian về thế giới cũ.',
  },
];

export const WORLD_MAJOR_EVENTS: WorldEvent[] = [
  {
    id: 'event-1',
    era: 'Thiên niên kỷ thứ nhất',
    title: 'Đêm Trăng Tím Đầu Tiên & Sự Hình Thành Pháo Đài',
    summary:
      'Vầng trăng tím thay thế bầu trời cũ, nâng Pháo Đài Huyền Nguyệt lên giữa tầng mây và thiết lập giao ước cổ ngữ.',
  },
  {
    id: 'event-2',
    era: '400 năm trước',
    title: 'Cuộc Thanh Trừng Thung Lũng Bóng Tối & Lập Hội Đồng Tinh Tú',
    summary:
      'Sau biến cố rạn nứt không gian ở rìa nam quần đảo, Tử Vi Tinh Sứ lập nên đội cận vệ để canh giữ cánh cổng vĩnh viễn.',
  },
  {
    id: 'event-3',
    era: 'Hiện tại · Đêm mở màn Roleplay',
    title: 'Cổng Thần Giới Tự Động Mở Lối Sau Nhiều Thế Kỷ',
    summary:
      'Dưới ánh trăng viên mãn nhất ngàn năm, hai cánh cổng mở ra đón chính bạn — kéo theo sự chú ý của cả bốn thế lực lớn trong pháo đài.',
  },
];

export const ROLEPLAY_GENRES: GenreItem[] = [
  {
    id: 'fantasy',
    name: 'Fantasy',
    tagline: 'Phép thuật cổ đại, pháo đài trên mây và những thế lực huyền bí',
    description:
      'Đắm chìm trong thế giới giả tưởng giàu chiều sâu với hệ thống ma pháp ánh trăng, học viện cổ ngữ và những chuyến du hành qua các hòn đảo bay.',
    imageUrl: CITADEL_BACKDROP_SRC,
    storyThreads: [
      'Khám phá các tầng tháp và đại sảnh của Pháo Đài Trăng Tím',
      'Tiếp xúc với phép thuật cổ ngữ tại Học Viện Ma Pháp Huyền Nguyệt',
      'Vượt qua bài kiểm tra dấu ấn linh hồn tại Quảng Trường Cổng Trời',
    ],
  },
  {
    id: 'dark-fantasy',
    name: 'Dark Fantasy',
    tagline: 'Bóng tối Gothic, giao ước đắt giá và những bí mật bị chôn vùi',
    description:
      'Không khí nặng trĩu sương đêm và ánh trăng lạnh, nơi quyền lực luôn đi kèm cái giá tương xứng và ranh giới thiện ác trở nên mong manh.',
    imageUrl: WORLD_SANCTUARY_SRC,
    storyThreads: [
      'Đối diện trực tiếp cùng Hắc Lãnh Nguyệt trong đại điện đá đen',
      'Khám phá những cấm địa bị phong ấn nhiều thế kỷ dưới chân pháo đài',
      'Đối đầu với những vết nứt bóng tối lan tràn từ ngoài biển sương',
    ],
  },
  {
    id: 'romance',
    name: 'Romance',
    tagline: 'Cuộc gặp gỡ định mệnh dưới giàn hoa tím và ánh trăng khuyết',
    description:
      'Những cuộc trò chuyện chậm rãi bên ban công đá, sự rung động âm thầm giữa hai tâm hồn mang bí mật riêng dưới bầu trời đầy sao.',
    imageUrl: gothicRomanceArtwork,
    storyThreads: [
      'Lời hẹn nửa đêm dưới ánh trăng khuyết trên ban công Pháo Đài',
      'Những lần vô tình chạm mặt giữa thư viện nến vàng hoặc rìa đảo mây',
      'Lập khế ước gắn kết giữa nhân vật của bạn và chủ nhân hoặc sứ giả bóng đêm',
    ],
  },
  {
    id: 'mystery',
    name: 'Mystery',
    tagline: 'Thư tịch mất tích, ký ức đứt đoạn và những lời nói dối ngọt ngào',
    description:
      'Lần theo manh mối từ đàn Dạ Điệp tím hoặc các trang sách cổ bị xé rách để vén màn chân tướng phía sau sự kiện Cổng Thần Giới mở lại.',
    imageUrl: '/assets/aistudio/01_COSMIC_BACKGROUND_74de4feb.png',
    storyThreads: [
      'Truy tìm nguồn gốc thật sự của dấu ấn mà nhân vật bạn đang mang',
      'Giải mã bộ mật thư thất lạc trong Thư Viện Mật Ấn cùng Lãnh Hàn Băng',
      'Theo chân Nguyệt Ảnh Ly điều tra tin đồn tại Thiên Không Quần Đảo',
    ],
  },
  {
    id: 'action',
    name: 'Action',
    tagline: 'Đấu kiếm ánh bạc, tia sét ma pháp và những trận chiến bảo vệ cổng thành',
    description:
      'Nhịp độ dồn dập giữa những nhát kiếm giao phong, kết giới va chạm trong sân đá cổ và các pha rượt đuổi giữa những tầng tháp đổ nát.',
    imageUrl: arcaneActionArtwork,
    storyThreads: [
      'Tham gia bài thử thách thực chiến cùng Đại Thủ Vệ Tử Vi Tinh Sứ',
      'Ngăn chặn sinh vật bóng tối đột nhập qua khe nứt không gian',
      'Hộ tống đoàn thám hiểm vượt qua vùng bão ma lực ngoài đảo bay',
    ],
  },
  {
    id: 'supernatural',
    name: 'Supernatural',
    tagline: 'Linh hồn, ảo ảnh mộng cảnh và những tồn tại vượt ngoài thời gian',
    description:
      'Tương tác với các chủng tộc siêu nhiên như Nguyệt Tộc, Tinh Linh cổ đại và Huyễn Ảnh Tộc cùng những hiện tượng kỳ bí chỉ xuất hiện lúc nửa đêm.',
    imageUrl: '/assets/aistudio/C_ng_tr_i_t_m_huy_n__o_r_ng_m__611027ad.png',
    storyThreads: [
      'Giải mã thông điệp từ đàn bướm phát sáng của Huyễn Ảnh Tộc',
      'Nghe tiếng vọng ký ức từ quá khứ lưu lại trên các bức tường thánh điện',
      'Chứng kiến hiện tượng nguyệt thực tím làm biến đổi quy luật thời gian',
    ],
  },
  {
    id: 'historical',
    name: 'Historical',
    tagline: 'Nghi lễ cung đình cổ trang, gia tộc lâu đời và biên niên sử ngàn năm',
    description:
      'Nét cổ điển trang trọng của lễ nghi hoàng cung phương Đông hòa quyện kiến trúc Gothic cổ kính, đề cao gia phả, lễ phục và danh dự tổ tiên.',
    imageUrl: lanhHanBangPortrait,
    storyThreads: [
      'Tham dự buổi thiết triều trang trọng tại Tối Cao Điện Huyền Nguyệt',
      'Tìm hiểu lịch sử bốn thế kỷ giữ cổng của Hội Đồng Tinh Tú',
      'Khôi phục danh dự cho một huyết mạch cổ xưa từng biến mất khỏi sử sách',
    ],
  },
];

export const ROLEPLAY_GUIDE: RoleplayGuideData = {
  systemWelcome:
    'Chào mừng bạn bước qua cánh cổng tiến vào Thế Giới Roleplay Hắc Lãnh Nguyệt. Toàn bộ nhân vật, bối cảnh và câu chuyện nơi đây được thiết kế để trở thành sân khấu nhập vai tự do của riêng bạn — nơi mọi lời thoại bạn viết đều có thể làm thay đổi dòng chảy cốt truyện.',
  storyIntro:
    'Trong đêm trăng tím viên mãn nhất sau hàng trăm năm ngủ yên, Cổng Thần Giới đã tự mình mở lối. Bạn đặt chân vào Pháo Đài Huyền Nguyệt giữa thời khắc nhạy cảm: bốn thế lực lớn đang quan sát từng bước đi của vị khách mới, trong khi những bí ẩn từ Thiên Không Quần Đảo dần lộ diện sau màn sương.',
  roleplayRules: [
    'Giữ đúng tính cách, bối cảnh và giới hạn năng lực của nhân vật bạn chọn để mạch truyện chân thực và có chiều sâu.',
    'Thể hiện rõ ràng hành động trong dấu sao (*ví dụ: *bước lên bậc thềm đá và khẽ cúi chào**) và lời thoại trong dấu ngoặc kép (“…”).',
    'Không tự ý điều khiển hành động hoặc quyết định kết cục thay cho nhân vật đối thoại khác trong cùng một lượt.',
    'Khuyến khích mô tả thêm cảm xúc, ánh nhìn và tương tác với khung cảnh trăng tím xung quanh để tạo không khí Gothic Fantasy sống động.',
  ],
  interactionRules: [
    'Khi chọn bất kỳ nhân vật nào tại mục 01. ROLEPLAY, nhân vật AI sẽ gửi trước Tin nhắn mở đầu kèm bối cảnh, vị trí và câu hỏi dành cho bạn.',
    'Khung nhập liệu bên dưới hoàn toàn thuộc quyền điều khiển của bạn — hệ thống sẽ không tự ý viết lời thoại hay hành động thay User.',
    'Bạn có thể nhập vai bằng bất kỳ ai trong 3 nhân vật của mình tại mục USER hoặc tự do tùy chỉnh cách xưng hô.',
    'Mọi lựa chọn hợp tác, đối đầu, chất vấn hay giữ im lặng đều mở ra hướng phát triển riêng cho câu chuyện.',
  ],
  beforeYouStart: [
    'Ghé thăm mục MY CHARACTER để gắn 3 hình ảnh gốc của bạn và hoàn thiện tiểu sử cho 3 nhân vật User.',
    'Tra cứu mục CHAR để nắm rõ toàn bộ nhân vật, thế giới, phe phái, chủng tộc, địa điểm và mạng lưới quan hệ.',
    'Tham quan GALLERY để chiêm ngưỡng tranh minh họa, huy hiệu và lưu lại các khoảnh khắc Roleplay đáng nhớ.',
    'Mỗi thay đổi trên hệ thống đều được lưu tự động ngay trên trình duyệt để bạn quay lại bất kỳ lúc nào.',
  ],
};

export const INITIAL_WORLDS: WorldItem[] = [
  {
    id: 'world-phao-dai',
    name: 'Pháo Đài Trăng Tím',
    atmosphere: 'Uy nghiêm · Tĩnh lặng · Trung tâm quyền lực',
    rulerOrGuardian: 'Hắc Lãnh Nguyệt',
    description:
      'Tòa thành trì đá đen sừng sững với hàng trăm ngọn tháp nhọn vươn lên dưới mặt trăng tím khổng lồ, nơi đặt ngai vàng tối cao.',
    laws: 'Mọi lời thề nói ra trong đại điện đều chịu ràng buộc bởi Giao Ước Cổ Ngữ.',
    imageUrl: CITADEL_BACKDROP_SRC,
  },
  {
    id: 'world-cong-troi',
    name: 'Quảng Trường Cổng Trời & Thánh Trì',
    atmosphere: 'Cổ xưa · Ánh sáng pháp trận · Ranh giới tiếp đón',
    rulerOrGuardian: 'Tử Vi Tinh Sứ',
    description:
      'Sân đá rộng phản chiếu ánh trăng với vòng tròn pháp trận lớn khắc chìm dưới mặt đất, dẫn thẳng lên bậc thềm dài tiến vào điện chính.',
    laws: 'Lữ khách bước qua cổng phải trải qua soi chiếu Dấu Ấn Linh Hồn từ Đèn Pha Lê Tinh Tú.',
    imageUrl: WORLD_SANCTUARY_SRC,
  },
  {
    id: 'world-hoc-vien',
    name: 'Học Viện Ma Pháp & Thư Viện Mật Ấn',
    atmosphere: 'Huyền bí · Ánh nến vàng tím · Tri thức cổ đại',
    rulerOrGuardian: 'Lãnh Hàn Băng',
    description:
      'Khu giảng đường và thư viện đồ sộ lưu giữ hàng vạn cuốn cổ thư bay lơ lửng, nơi khảo nghiệm các học đồ tinh anh và giải mã bí thuật.',
    laws: 'Tuyệt đối cấm mở phong ấn tầng sách cấm khi chưa có ấn lệnh của Viện Trưởng.',
    imageUrl: gothicRomanceArtwork,
  },
  {
    id: 'world-quan-dao',
    name: 'Thiên Không Quần Đảo & Vực Sương Đêm',
    atmosphere: 'Phiêu lưu · Sương mù tím · Đàn Dạ Điệp',
    rulerOrGuardian: 'Nguyệt Ảnh Ly',
    description:
      'Chuỗi hòn đảo đá lơ lửng nối với nhau bằng những cây cầu mảnh và thác nước đổ xuống khoảng không giữa biển sương.',
    laws: 'Khu vực ngoài kết giới chính — nơi luật lệ thay đổi theo dòng chảy mộng cảnh và ảo ảnh.',
    imageUrl: PURPLE_SKY_GATE_SRC,
  },
];

export const INITIAL_RACES: RaceItem[] = [
  {
    id: 'race-nguyet-toc',
    name: 'Nguyệt Tộc Cổ Đại',
    origin: 'Sinh ra cùng kỷ nguyên Trăng Tím đầu tiên tại Thần Giới',
    lifespan: 'Vĩnh hằng theo chu kỳ mặt trăng tím',
    appearanceTraits: 'Tóc đen tuyền hoặc ánh bạc, đồng tử tím phát quang nhẹ trong đêm.',
    innateAbilities: 'Điều khiển ma lực ánh trăng, kết giới bóng tối và cảm nhận dao động linh hồn.',
    lore: 'Chủng tộc tối cao hiếm hoi mang huyết mạch nguyên thủy của vầng trăng tím, số lượng còn lại cực kỳ ít.',
  },
  {
    id: 'race-tinh-linh',
    name: 'Tinh Linh Hộ Vệ',
    origin: 'Hội tụ từ ánh sao rơi trên Quảng Trường Cổng Trời',
    lifespan: 'Hàng nghìn năm',
    appearanceTraits: 'Khí chất điềm tĩnh, tóc ánh bạc phản quang, thể chất bền bỉ trước hắc ám.',
    innateAbilities: 'Triệu hồi kết giới sao đêm, kiếm thuật ánh bạc và xua tan ảo ảnh.',
    lore: 'Những chiến binh trung thành đảm nhận trọng trách gác cổng và duy trì trật tự tại ranh giới các thế giới.',
  },
  {
    id: 'race-nhan-toc-co',
    name: 'Nhân Tộc Huyết Mạch Cổ',
    origin: 'Các đại gia tộc giữ sách trên Thiên Không Quần Đảo',
    lifespan: '300 – 500 năm nhờ tu luyện cổ ngữ',
    appearanceTraits: 'Thanh tú, trang phục cổ điển tinh xảo, ấn ký phép thuật ẩn trên cổ tay.',
    innateAbilities: 'Giải mã cổ ngữ thất truyền, ma pháp băng tinh tím và điều khiển cổ thư.',
    lore: 'Chủng tộc đặt nền móng cho Học Viện Ma Pháp Huyền Nguyệt và lưu truyền toàn bộ biên niên sử.',
  },
  {
    id: 'race-huyen-anh',
    name: 'Huyễn Ảnh Tộc',
    origin: 'Vực Sương Đêm phía rìa quần đảo mây',
    lifespan: 'Hơn 800 năm',
    appearanceTraits: 'Bước đi không tiếng động, thân ảnh dễ hòa vào sương tím và đàn bướm phát sáng.',
    innateAbilities: 'Ảo ảnh mộng cảnh, truyền tin qua Dạ Điệp Tím và dịch chuyển trong sương đêm.',
    lore: 'Chủng tộc bí ẩn đứng giữa ánh sáng và bóng tối, nắm giữ mạng lưới tình báo khắp Thần Giới.',
  },
];

export const INITIAL_LOCATIONS: LocationItem[] = [
  {
    id: 'loc-ngai-vang',
    name: 'Ban Công Trăng Khuyết & Đại Điện Đá Đen',
    worldName: 'Pháo Đài Trăng Tím',
    dangerLevel: 'Cấm Địa Cấp Cao',
    guardian: 'Hắc Lãnh Nguyệt',
    description: 'Tầng cao nhất của Pháo Đài Huyền Nguyệt nhìn thẳng ra vầng trăng tím khổng lồ và toàn bộ biển mây.',
  },
  {
    id: 'loc-thanh-tri',
    name: 'Vòng Tròn Pháp Trận Thánh Trì',
    worldName: 'Quảng Trường Cổng Trời & Thánh Trì',
    dangerLevel: 'Ranh Giới Kiểm Tra',
    guardian: 'Tử Vi Tinh Sứ',
    description: 'Nơi đón tiếp mọi linh hồn bước qua Cổng Thần Giới, phát sáng tím mỗi khi có lữ khách mới đặt chân tới.',
  },
  {
    id: 'loc-thu-vien',
    name: 'Đại Thư Viện Mật Ấn Arcanum',
    worldName: 'Học Viện Ma Pháp & Thư Viện Mật Ấn',
    dangerLevel: 'Phong Ấn Tri Thức',
    guardian: 'Lãnh Hàn Băng',
    description: 'Sảnh sách Gothic cao vút với hàng trăm cổ thư lơ lửng và bàn khảo nghiệm cổ ngữ.',
  },
  {
    id: 'loc-mom-da-suong',
    name: 'Mỏm Đá Thác Bạc & Rừng Sương Tím',
    worldName: 'Thiên Không Quần Đảo & Vực Sương Đêm',
    dangerLevel: 'Biến Động Ảo Ảnh',
    guardian: 'Nguyệt Ảnh Ly',
    description: 'Điểm hẹn bí mật bên rìa vực mây nơi đàn Dạ Điệp tụ hội và trao đổi mật tin.',
  },
];

export const INITIAL_RELATIONSHIPS: RelationshipItem[] = [
  {
    id: 'rel-1',
    fromName: 'Hắc Lãnh Nguyệt',
    toName: 'Tử Vi Tinh Sứ',
    bondType: 'Quân Chủ – Đại Thủ Vệ',
    summary: 'Niềm tin tuyệt đối kéo dài hơn bốn thế kỷ trong việc canh giữ ranh giới Pháo Đài Trăng Tím.',
  },
  {
    id: 'rel-2',
    fromName: 'Hắc Lãnh Nguyệt',
    toName: 'Lãnh Hàn Băng',
    bondType: 'Sư Phụ – Viện Trưởng Kế Thừa',
    summary: 'Hắc Lãnh Nguyệt từng truyền thụ những cổ ngữ đầu tiên giúp Lãnh Hàn Băng lập nên Thư Viện Mật Ấn.',
  },
  {
    id: 'rel-3',
    fromName: 'Nguyệt Ảnh Ly',
    toName: 'Hắc Lãnh Nguyệt',
    bondType: 'Mật Sứ Tối Cao',
    summary: 'Chỉ nhận ủy thác bí mật trực tiếp từ chủ nhân tối cao, báo cáo mọi dị biến ngoài rìa biển mây.',
  },
  {
    id: 'rel-4',
    fromName: 'Tử Vi Tinh Sứ',
    toName: 'Nguyệt Ảnh Ly',
    bondType: 'Kỷ Luật – Tinh Quái',
    summary: 'Tử Vi Tinh Sứ thường xuyên nhắc nhở Nguyệt Ảnh Ly giữ quy tắc mỗi khi nàng trêu đùa lữ khách mới.',
  },
];

export const INITIAL_GALLERY_ENTRIES: GalleryEntry[] = [
  {
    id: 'gal-world-1',
    category: 'world',
    title: 'Pháo Đài Huyền Nguyệt Dưới Trăng Tím',
    subtitle: 'Pháo Đài Trăng Tím · Cảnh quan chủ đạo',
    description: 'Kiến trúc Gothic đá đen uy nghiêm sừng sững giữa đêm trăng tím vĩnh hằng.',
    imageUrl: CITADEL_BACKDROP_SRC,
  },
  {
    id: 'gal-world-2',
    category: 'world',
    title: 'Thánh Trì Sao Đêm & Quảng Trường Cổ',
    subtitle: 'Quảng Trường Cổng Trời · Nơi tiếp đón lữ khách',
    description: 'Mặt nước phản chiếu bầu trời sao tím cùng hàng cột đá cổ chạy thẳng vào thánh điện.',
    imageUrl: WORLD_SANCTUARY_SRC,
  },
  {
    id: 'gal-world-3',
    category: 'world',
    title: 'Bầu Trời Đêm Tím & Quần Đảo Bay',
    subtitle: 'Thiên Không Quần Đảo · Không gian Thần Giới',
    description: 'Dải lụa ma lực tím cùng những hòn đảo cổ trôi nổi giữa biển mây phát sáng.',
    imageUrl: ROLEPLAY_COSMIC_BACKDROP_SRC,
  },
  {
    id: 'gal-art-1',
    category: 'artwork',
    title: 'Cổng Ma Thuật Hoa Sen & Đèn Pha Lê Tím',
    subtitle: 'Cổng Đa Thế Giới · Artwork Gốc',
    description: 'Cánh cổng vòm Gothic điểm hoa sen tím và dải lụa phép thuật dẫn lối sang nhiều thế giới.',
    imageUrl: MAGIC_GATE_FRAME_SRC,
  },
  {
    id: 'gal-art-2',
    category: 'artwork',
    title: 'Cổng Trời Tím Giữa Rừng Mây',
    subtitle: 'Supernatural · Concept Art',
    description: 'Không gian huyền ảo ranh giới nơi linh hồn ngoại giới chạm ngưỡng thế giới cổ đại.',
    imageUrl: PURPLE_SKY_GATE_SRC,
  },
  {
    id: 'gal-art-3',
    category: 'artwork',
    title: 'Đêm Hẹn Dưới Ánh Trăng Khuyết',
    subtitle: 'Gothic Romance · Tranh minh họa',
    description: 'Khung cảnh ban công đá và giàn hoa tím mang âm hưởng lãng mạn đầy bí ẩn.',
    imageUrl: gothicRomanceArtwork,
  },
  {
    id: 'gal-art-4',
    category: 'artwork',
    title: 'Giao Phong Pháp Trận Ánh Tím',
    subtitle: 'Arcane Action · Tranh minh họa',
    description: 'Khoảnh khắc kết giới và tia sét ma lực tím bùng nổ giữa sân thềm pháo đài cổ.',
    imageUrl: arcaneActionArtwork,
  },
  {
    id: 'gal-mem-1',
    category: 'memory',
    title: 'Khoảnh Khắc Cổng Thần Giới Mở Lối',
    subtitle: 'Hắc Lãnh Nguyệt · Kỷ nguyên hiện tại',
    description: 'Sau hàng thế kỷ tĩnh lặng, cánh cổng đá cổ phát ra ánh sáng tím đón bước chân đầu tiên của bạn vào Pháo Đài Trăng Tím.',
    imageUrl: CITADEL_BACKDROP_SRC,
    createdAt: 'Đêm Trăng Viên Mãn',
  },
];

export const SYSTEM_REALM_TIERS = [
  {
    tier: 'Cảnh Giới I',
    name: 'Khởi Nguyên Ấn Ký',
    aura: 'Bạch Tím Sơ Khai',
    description: 'Lữ khách vừa bước qua Cổng Thần Giới, bắt đầu cảm ứng được luồng ma lực từ ánh trăng tím.',
  },
  {
    tier: 'Cảnh Giới II',
    name: 'Nguyệt Ảnh Sơ Cấp',
    aura: 'Tím Lavender Nhẹ',
    description: 'Có thể ngưng tụ kết giới phòng thân cơ bản và đọc hiểu các ký tự cổ ngữ sơ khai.',
  },
  {
    tier: 'Cảnh Giới III',
    name: 'Tinh Tú Thủ Vệ',
    aura: 'Tím Ánh Bạc',
    description: 'Thành thạo vũ khí kết hợp ma lực, đủ tư cách tham gia tuần tra cùng Hội Đồng Tinh Tú.',
  },
  {
    tier: 'Cảnh Giới IV',
    name: 'Huyền Nguyệt Pháp Sư',
    aura: 'Tử Quang Rực Sáng',
    description: 'Điều khiển thuần thục ma pháp nguyên tố hoặc ảo ảnh sương đêm trên phạm vi rộng.',
  },
  {
    tier: 'Cảnh Giới V',
    name: 'Cổ Ngữ Tông Sư',
    aura: 'Hắc Tử Kết Tinh',
    description: 'Đủ quyền năng mở khóa các phong ấn cổ xưa tại Thư Viện Mật Ấn và lập Giao Ước Linh Hồn.',
  },
  {
    tier: 'Cảnh Giới VI',
    name: 'Chủ Nhân Thần Giới',
    aura: 'Vĩnh Hằng Trăng Tím',
    description: 'Cảnh giới tối thượng, có thể mở và điều phối trực tiếp Cổng Đa Thế Giới Hắc Lãnh Nguyệt.',
  },
];

export const INITIAL_SYSTEM_ABILITIES: SystemAbilityItem[] = [
  {
    id: 'abi-1',
    name: 'Nguyệt Thực Kết Giới',
    school: 'Ma Pháp Ánh Trăng',
    tier: 'Tối Cao',
    cost: '40 Ma Lực Trăng',
    description: 'Dựng màn chắn bóng tối ánh tím bao phủ phạm vi rộng, hấp thụ đòn đánh phép thuật từ bên ngoài.',
  },
  {
    id: 'abi-2',
    name: 'Tinh Tú Phán Quyết',
    school: 'Kiếm Thuật Ánh Bạc',
    tier: 'Thủ Vệ Cấp Cao',
    cost: '25 Ma Lực Sao',
    description: 'Tụ ánh sáng sao vào lưỡi kiếm tạo nhát chém xuyên phá ảo ảnh và đẩy lùi thực thể bóng tối.',
  },
  {
    id: 'abi-3',
    name: 'Băng Tinh Phong Ấn',
    school: 'Cổ Ngữ Thư Viện',
    tier: 'Tông Sư',
    cost: '35 Ma Lực Cổ',
    description: 'Khắc phù văn tím đóng băng không gian xung quanh mục tiêu hoặc niêm phong một cổ vật nguy hiểm.',
  },
  {
    id: 'abi-4',
    name: 'Dạ Điệp Mộng Ảnh',
    school: 'Huyễn Ảnh Sương Đêm',
    tier: 'Mật Sứ',
    cost: '15 Ma Lực Sương',
    description: 'Phân tán thân ảnh thành đàn bướm phát sáng tím để ẩn thân, do thám hoặc dịch chuyển cự ly ngắn.',
  },
];

export const INITIAL_SYSTEM_ITEMS: SystemItemEntry[] = [
  {
    id: 'item-1',
    name: 'Ngọn Đèn Pha Lê Tinh Tú',
    type: 'Pháp Bảo Hộ Vệ',
    rarity: 'Truyền Thuyết',
    owner: 'Tử Vi Tinh Sứ',
    effect: 'Soi chiếu Dấu Ấn Linh Hồn, xua tan mọi tà ảnh và mở khóa kết giới Quảng Trường Cổng Trời.',
  },
  {
    id: 'item-2',
    name: 'Trâm Hoa Sen Thạch Anh Tím',
    type: 'Trang Bị Học Viện',
    rarity: 'Sử Thi',
    owner: 'Lãnh Hàn Băng',
    effect: 'Gia tăng 35% tốc độ giải mã cổ ngữ và giữ tâm trí tỉnh táo trước ảo giác cấm thư.',
  },
  {
    id: 'item-3',
    name: 'Bản Thảo Arcanum Noctis',
    type: 'Cổ Thư Niêm Phong',
    rarity: 'Bí Truyền',
    owner: 'Thư Viện Mật Ấn',
    effect: 'Chứa ghi chép về nguồn gốc Cổng Thần Giới và nghi thức triệu hồi các thế giới song song.',
  },
  {
    id: 'item-4',
    name: 'Trượng Dạ Điệp Tím',
    type: 'Pháp Trượng Truyền Tin',
    rarity: 'Hiếm',
    owner: 'Nguyệt Ảnh Ly',
    effect: 'Triệu gọi đàn bướm ánh tím mang thông điệp xuyên qua màn sương giữa Thiên Không Quần Đảo.',
  },
];

export const SYSTEM_COMBAT_MECHANICS: SystemMechanicSection[] = [
  {
    id: 'combat-turn',
    title: 'Nhịp Lượt & Định Hình Hành Động',
    summary: 'Giao tranh trong Roleplay vận hành theo lượt mô tả cân bằng, ưu tiên logic cảnh và giới hạn cảnh giới.',
    details: [
      'Mỗi lượt gồm hai phần: Hành động (*...*) thể hiện thế công, phòng ngự hoặc di chuyển và Lời thoại (“...”).',
      'Không tự ý kết liễu hoặc áp đặt chấn thương vĩnh viễn lên nhân vật đối phương khi chưa có sự đồng thuận.',
    ],
  },
  {
    id: 'combat-mana',
    title: 'Thước Đo Ma Lực Ánh Trăng',
    summary: 'Mọi kỹ năng đều tiêu hao Ma Lực Trăng; ban đêm trăng tròn hồi phục nhanh gấp đôi.',
    details: [
      'Thi triển liên tiếp kỹ năng cấp Tông Sư sẽ để lại dấu hiệu suy kiệt ma lực, cần thời gian điều tức.',
      'Kết giới phòng thủ có thể phá giải bằng Cổ Ngữ tương khắc hoặc tấn công dồn vào tâm trận.',
    ],
  },
];

export const SYSTEM_SPECIAL_MECHANICS: SystemMechanicSection[] = [
  {
    id: 'spec-portal',
    title: 'Cổng Đa Thế Giới (Multi-World Portal)',
    summary: 'Mỗi nhân vật đại diện tại khu vực 01 ROLEPLAY mở ra một chiều không gian riêng phía sau cánh cổng.',
    details: [
      'Khi chuyển nhân vật hoặc thế giới, không gian sau cánh cổng tự động đồng bộ theo dữ liệu từ kho CHAR.',
      'Nhấn nút BƯỚC VÀO THẾ GIỚI để kích hoạt cửa xoay 3D tiến thẳng vào bối cảnh mở đầu tương ứng.',
    ],
  },
  {
    id: 'spec-sync',
    title: 'Tách Biệt User & Đồng Bộ CHAR',
    summary: 'Dữ liệu ba nhân vật trong 05 MY CHARACTER tách biệt hoàn toàn khỏi kho dữ liệu chung 02 CHAR.',
    details: [
      'Bạn có thể nhập vai bằng bất kỳ nhân vật nào trong 3 hồ sơ User mà không làm xáo trộn nhân vật hệ thống.',
      'Các khoảnh khắc hay trong khi nhập vai có thể lưu trực tiếp sang Memory Gallery tại 03 GALLERY.',
    ],
  },
];

