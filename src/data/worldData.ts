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
export const ROLEPLAY_COSMIC_BACKDROP_SRC = '/assets/aistudio/free_background_a30bc308.jfif';
export const MAGIC_GATE_FRAME_SRC = '/assets/aistudio/02_MAIN_GATE_FRAME.png_24d8ad00.png';
export const PURPLE_SKY_GATE_SRC = '/assets/aistudio/C_ng_tr_i_t_m_huy_n__o_r_ng_m__611027ad.png';
export const KORO_SENSEI_PORTRAIT_SRC =
  '/assets/aistudio/Koro-sensei_ph_p_s__h_c_thu_t_huy_n_b__97754a5e.png';
export const SLENDERMAN_PORTRAIT_SRC =
  '/assets/aistudio/B_ng_h_nh_v__di_n_gi_a_x_c_tu__en__1__659163a0.png';
export const NATSU_PORTRAIT_SRC =
  '/assets/aistudio/Natsu_Dragneel______a334ca5f.png';
export const NARUTO_PORTRAIT_SRC =
  '/assets/aistudio/Naruto_v_i_Rasengan_r_c_s_ng_d03da1df.png';
export const GOJO_PORTRAIT_SRC =
  '/assets/aistudio/Gojo_Satoru_v_i_m_i_t_c_b_c_uy_nghi_m_6186da2a.png';
export const HARRY_POTTER_PORTRAIT_SRC =
  '/assets/aistudio/Ph_p_s__tr___o_cho_ng_Gryffindor_de351d90.png';
export const HARUKA_SAKURA_PORTRAIT_SRC =
  '/assets/aistudio/Haruka_Sakura__Kh__Ch_t_L_nh_L_ng_b00b0635.png';
export const TANJIRO_PORTRAIT_SRC =
  '/assets/aistudio/Tanjiro_Kamado_v_i_ki_m_v__haori_tung_bay_69adef99.png';
export const QUAN_THUONG_TIEU_PORTRAIT_SRC =
  '/assets/aistudio/Nam_Nh_n_H_c_Kim_Wuxia_Ki_u_H_nh_3cd0437b.png';
export const DIEP_KIEU_PORTRAIT_SRC =
  '/assets/aistudio/N__hi_p_xianxia__o____ki_u_h_nh_b53766d5.png';
export const IRUMA_SUZUKI_PORTRAIT_SRC =
  '/assets/aistudio/Iruma_Suzuki_t_o_d_ng_n_ng___ng_9a369e0a.png';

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
    auraColor: 'gold',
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
  {
    id: 'bong-hinh-vo-dien',
    name: 'Bóng Hình Vô Diện',
    title: 'Quý Tộc Bóng Tối Giữa Xúc Tu Đen · Kẻ Canh Giữ Khe Nứt Đỏ',
    shortDesc:
      'Thực thể cao gầy không gương mặt trong bộ lễ phục Gothic đen tím, sau lưng uốn lượn những xúc tu bóng đêm và vầng hào quang đỏ thẫm.',
    worldId: 'world-phao-dai',
    worldName: 'Pháo Đài Trăng Tím',
    worldDescription:
      'Tòa thành trì đá đen sừng sững với hàng trăm ngọn tháp nhọn vươn lên dưới mặt trăng tím khổng lồ, nơi đặt ngai vàng tối cao.',
    faction: 'Ám Nguyệt Mật Các',
    genres: ['Dark Fantasy', 'Horror', 'Mystery', 'Supernatural', 'Gothic'],
    age: 'Không rõ',
    gender: 'Không xác định',
    race: 'Thực Thể Hư Không',
    appearance:
      'Thân hình cao gầy khác thường, gương mặt trắng nhẵn hoàn toàn vô diện, bàn tay dài sắc lạnh. Khoác bộ vest đuôi tôm Gothic đen tím đính dây xích bạc và ngọc thạch anh tím, tà áo rách tả tơi như mạng nhện bóng đêm; phía sau lưng là những dải xúc tu đen uốn lượn trong ánh sáng đỏ rực.',
    personality:
      'Lạnh lùng, tĩnh lặng đến rợn người, tao nhã như một quý tộc cổ đại nhưng ẩn chứa sức ép tâm linh khổng lồ. Hiếm khi lên tiếng, luôn quan sát lữ khách bằng sự kiên nhẫn tuyệt đối trước khi đưa ra khế ước.',
    biography:
      'Được sinh ra từ tầng bóng tối sâu nhất dưới chân Pháo Đài Trăng Tím, Bóng Hình Vô Diện chỉ hiện diện khi khe nứt huyết nguyệt mở ra. Những kẻ lạc bước nhìn thấy vầng sáng đỏ phía sau hắn thường nghe thấy tiếng xích bạc rung lên giữa khoảng không câm lặng.',
    abilitiesAndSkills:
      'Điều khiển đa xúc tu bóng đêm, bẻ cong nhận thức và tạo nhiễu loạn không gian, bước xuyên qua bóng tối không tiếng động và giam giữ mục tiêu bằng khế ước vô thanh.',
    relationships:
      'Hiện diện bí mật trong bóng râm của Pháo Đài Trăng Tím, giữ khoảng cách với cả Học Viện Ma Pháp Huyền Nguyệt lẫn các lữ khách ngoại giới.',
    storyRole:
      'Nhân vật mang bầu không khí kinh dị Gothic và huyền bí — đối tác nhập vai hoàn hảo cho các tuyến truyện điều tra, sinh tồn, giao kèo bóng tối hoặc đối đầu siêu nhiên.',
    imageUrl: SLENDERMAN_PORTRAIT_SRC,
    auraColor: 'red',
    firstMessage: {
      locationContext:
        'Hành lang đá đen hun hút dưới chân tháp Pháo Đài Trăng Tím, nơi ánh sáng đỏ thẫm rỉ ra sau màn sương dày.',
      situation:
        'Không gian đột ngột lặng ngắt như bị nuốt chửng âm thanh; khi làn sương tách đôi, một bóng dáng cao lớn không gương mặt đã đứng bất động cuối lối đi.',
      openingAction:
        'Bóng Hình Vô Diện khẽ nâng bàn tay dài trắng bệch gần cằm như ra hiệu giữ im lặng, những dải xúc tu đen sau lưng chậm rãi cuộn lại quanh vầng hào quang đỏ rực.',
      openingDialogue:
        '“…Ngươi đã bước quá sâu vào ranh giới tĩnh lặng rồi, lữ khách. Hãy nói đi — ngươi đến đây để tìm một câu trả lời, hay để ký một khế ước với bóng đêm?”',
      interactionPrompt:
        'Hãy chọn đứng vững đối diện ánh đỏ, lùi bước cảnh giác hoặc cất lời trả lời đề nghị của thực thể vô diện này.',
    },
  },
  {
    id: 'natsu-dragneel',
    name: 'Natsu Dragneel',
    title: 'Sát Long Nhân Hỏa Long · Kẻ Mang Ngọn Lửa Bất Diệt',
    shortDesc:
      'Chiến binh tóc hồng rực cháy với chiếc khăn quàng trắng, nắm đấm bùng lên ngọn lửa đỏ cam cùng ý chí không bao giờ khuất phục.',
    worldId: 'world-cong-troi',
    worldName: 'Quảng Trường Cổng Trời & Thánh Trì',
    worldDescription:
      'Sân đá rộng phản chiếu ánh trăng với vòng tròn pháp trận lớn khắc chìm dưới mặt đất, dẫn thẳng lên bậc thềm dài tiến vào điện chính.',
    faction: 'Học Viện Ma Pháp Huyền Nguyệt',
    genres: ['Action', 'Fantasy', 'Adventure', 'Shonen', 'Supernatural'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Sát Long Nhân',
    appearance:
      'Mái tóc hồng dựng ngược đặc trưng, ánh mắt rực lửa đầy nhiệt huyết cùng nụ cười tự tin. Quàng chiếc khăn vảy rồng trắng kẻ ô, khoác áo choàng đen viền vàng lót đỏ thẫm rách tà, ấn ký đỏ rực trên vai phải; nắm đấm phải và gấu áo bùng cháy ngọn lửa đỏ cam chói lọi.',
    personality:
      'Bốc đồng, thẳng thắn, tràn đầy năng lượng nhưng cực kỳ trung thành và luôn liều mình bảo vệ đồng đội. Luôn háo hức trước mọi trận đấu mới và sẵn sàng tin tưởng những người bước qua cánh cổng.',
    biography:
      'Từ một cơn bão ma lực vượt qua Cổng Trời, Natsu Dragneel đáp xuống quảng trường đá với ngọn lửa đỏ cam vẫn cháy âm ỉ trên tay. Dù lạc vào thế giới Gothic dưới ánh trăng tím, nhiệt huyết của vị Hỏa Long Sát Long Nhân nhanh chóng khuấy động cả vùng trời tĩnh lặng.',
    abilitiesAndSkills:
      'Hỏa Long Sát Long Thuật, nắm đấm rực lửa đỏ cam có sức công phá khủng khiếp, hấp thụ ngọn lửa để hồi phục thể lực và bùng nổ sức mạnh khi bảo vệ đồng minh.',
    relationships:
      'Sẵn sàng kết bạn, thách đấu giao hữu hoặc lập đội phiêu lưu cùng mọi lữ khách và nhân vật User mới đặt chân vào thế giới.',
    storyRole:
      'Nhân vật hành động nhiệt huyết — đối tác nhập vai lý tưởng cho các tuyến truyện chiến đấu, phiêu lưu mạo hiểm và bảo vệ đồng đội giữa thế giới Hắc Lãnh Nguyệt.',
    imageUrl: NATSU_PORTRAIT_SRC,
    auraColor: 'orange-red',
    firstMessage: {
      locationContext:
        'Giữa Quảng Trường Cổng Trời rộng lớn, nơi những tàn lửa đỏ cam bay lơ lửng đối lập với nền trời đêm tím.',
      situation:
        'Ngay khi cánh cổng ma thuật vừa khép lại, sức nóng từ một nắm đấm rực lửa khiến không khí xung quanh rung chuyển.',
      openingAction:
        'Natsu Dragneel vung nhẹ bàn tay phải đang bùng cháy ngọn lửa đỏ cam rồi nhe răng cười thật tươi, hất nhẹ vạt khăn quàng trắng qua vai.',
      openingDialogue:
        '“Yo! Nhìn ngươi có vẻ không phải người ở đây nhỉ! Lửa của ta đang nóng rực lên rồi đấy — muốn làm một trận khởi động hay cùng ta khám phá cái thế giới tím ngắt này nào?”',
      interactionPrompt:
        'Hãy nhận lời thách đấu giao hữu, hỏi về ngọn lửa đỏ cam trên tay cậu ấy hoặc rủ Natsu cùng tiến vào thành trì.',
    },
  },
  {
    id: 'naruto-uzumaki',
    name: 'Naruto Uzumaki',
    title: 'Nhẫn Giả Làng Lá · Người Mang Rasengan & Ý Chí Hỏa Ảnh',
    shortDesc:
      'Chiến binh tóc vàng kiên cường khoác áo choàng đen hoa văn lửa cam, trên tay xoay tròn quả cầu Rasengan xanh rực giữa hào quang vàng cam.',
    worldId: 'world-cong-troi',
    worldName: 'Quảng Trường Cổng Trời & Thánh Trì',
    worldDescription:
      'Sân đá rộng phản chiếu ánh trăng với vòng tròn pháp trận lớn khắc chìm dưới mặt đất, dẫn thẳng lên bậc thềm dài tiến vào điện chính.',
    faction: 'Học Viện Ma Pháp Huyền Nguyệt',
    genres: ['Action', 'Fantasy', 'Adventure', 'Shonen', 'Supernatural'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc vàng nhọn rực rỡ, đôi mắt xanh kiên định cùng băng trán đen khắc huy hiệu Làng Lá. Khoác chiếc áo choàng đen dài điểm họa tiết ngọn lửa vàng cam bùng cháy, gia huy xoáy đỏ trên vai phải; bàn tay phải nâng quả cầu chakra Rasengan xanh sáng cuộn trào xung quanh cơ thể.',
    personality:
      'Lạc quan, bền bỉ, trọng tình nghĩa và không bao giờ nuốt lời. Dù đối diện thế giới xa lạ hay kẻ địch hùng mạnh đến đâu, cậu vẫn luôn sẵn lòng chìa tay bảo vệ người đồng hành.',
    biography:
      'Vượt qua khe nứt không gian bằng nguồn chakra khổng lồ, Naruto Uzumaki đặt chân tới Quảng Trường Cổng Trời với Rasengan rực sáng trong lòng bàn tay. Ý chí cháy bỏng sắc vàng cam của cậu khiến cả không gian Gothic tĩnh lặng như bừng lên sức sống mới.',
    abilitiesAndSkills:
      'Ngưng tụ và tung đòn Rasengan xoáy chakra cực mạnh, phân thân ảnh linh hoạt, nguồn chakra dồi dào gần như vô tận cùng ý chí chiến đấu bền bỉ.',
    relationships:
      'Sẵn sàng kết giao, sát cánh cùng mọi lữ khách và nhân vật User mới bước qua cánh cổng để đối mặt mọi thử thách.',
    storyRole:
      'Nhân vật hành động chính nghĩa — đối tác nhập vai nổi bật cho các tuyến truyện bảo vệ, vượt thử thách, huấn luyện sức mạnh và đồng đội giữa thế giới Hắc Lãnh Nguyệt.',
    imageUrl: NARUTO_PORTRAIT_SRC,
    auraColor: 'yellow-orange',
    firstMessage: {
      locationContext:
        'Trên bậc thềm đá lớn của Quảng Trường Cổng Trời, nơi luồng chakra xanh từ Rasengan phản chiếu rực rỡ dưới vầng hào quang vàng cam.',
      situation:
        'Cánh cổng ánh sáng vừa khép lại phía sau lưng bạn; trước mặt, chàng nhẫn giả tóc vàng đang khẽ nâng tay xoay tròn quả cầu năng lượng xoáy rít.',
      openingAction:
        'Naruto Uzumaki thu gọn vòng xoáy chakra xanh quanh tà áo choàng đen cam rồi mỉm cười thật rắn rỏi, ánh mắt xanh ngước thẳng về phía bạn.',
      openingDialogue:
        '“Chào mừng tới đây, dattebayo! Không biết nơi này là thế giới nào nữa nhưng tớ cảm nhận được luồng sức mạnh rất lớn đấy… Đi cùng tớ khám phá xem sao nhé!”',
      interactionPrompt:
        'Hãy hỏi về quả cầu Rasengan trên tay Naruto, giới thiệu bản thân hoặc cùng cậu ấy tiến vào đại sảnh phía trước.',
    },
  },
  {
    id: 'gojo-satoru',
    name: 'Gojo Satoru',
    title: 'Chú Thuật Sư Mạnh Nhất · Người Sở Hữu Vô Hạn & Lục Nhãn',
    shortDesc:
      'Chú thuật sư tóc bạc uy nghiêm bịt mắt đen, khoác đồng phục đen tím cổ cao, vươn tay giữa vầng hào quang xanh trắng vô tận.',
    worldId: 'world-hoc-vien',
    worldName: 'Học Viện Ma Pháp & Thư Viện Mật Ấn',
    worldDescription:
      'Khu điện đường Gothic trang nghiêm lưu giữ hàng vạn cổ thư bay lơ lửng dưới ánh nến vàng tím và phong ấn băng tinh.',
    faction: 'Học Viện Ma Pháp Huyền Nguyệt',
    genres: ['Action', 'Supernatural', 'Fantasy', 'Mystery', 'Dark Fantasy'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc bạc trắng dựng ngược bồng bềnh, dải băng đen bịt kín đôi mắt Lục Nhãn xanh biếc và nụ cười tự tin đầy áp đảo. Khoác bộ đồng phục cổ cao đen ánh tím bay phần phật, một tay đút túi, tay kia vươn thẳng về phía trước giữa ánh sáng xanh trắng lạnh lùng.',
    personality:
      'Phong trần, tự tin tuyệt đối, đôi lúc trêu chọc nhưng lại vô cùng sắc bén và đáng tin cậy khi bảo vệ học trò. Luôn giữ thái độ bình thản như thể mọi giới hạn không gian đều nằm gọn trong lòng bàn tay.',
    biography:
      'Từ một vết nứt không gian xé toạc ranh giới chiều thứ tư, Gojo Satoru bước vào Học Viện Ma Pháp Huyền Nguyệt với vầng hào quang xanh trắng rực sáng. Sự hiện diện của vị chú thuật sư mạnh nhất khiến cả các kết giới cổ xưa nhất cũng khẽ rung lên.',
    abilitiesAndSkills:
      'Vô Hạn (Limitless) ngăn chặn mọi đòn tấn công chạm tới cơ thể, đôi mắt Lục Nhãn nhìn thấu dòng chảy năng lượng, điều khiển không gian và bành trướng Lãnh Địa.',
    relationships:
      'Đóng vai trò người thầy mạnh mẽ, khó đoán tại Học Viện Ma Pháp Huyền Nguyệt và luôn thích trêu đùa các lữ khách mới bước qua cánh cổng.',
    storyRole:
      'Nhân vật biểu tượng quyền năng tối thượng — đối tác nhập vai hoàn hảo cho các tuyến truyện học viện, đối đầu kẻ mạnh, bảo hộ và bí ẩn không gian.',
    imageUrl: GOJO_PORTRAIT_SRC,
    auraColor: 'blue-white',
    firstMessage: {
      locationContext:
        'Giữa đại sảnh Gothic vắng lặng, nơi ánh sáng xanh trắng tỏa ra làm lắng đọng mọi hạt bụi trong không trung.',
      situation:
        'Không gian phía trước mặt bạn chợt khựng lại như có một bức tường vô hình; ngay sau lớp sương ánh bạc, người đàn ông tóc trắng vươn tay về phía bạn.',
      openingAction:
        'Gojo Satoru đút gọn tay trái vào túi quần, vươn bàn tay phải mở rộng với nụ cười nửa miệng đầy tự tin, mái tóc bạc khẽ tung dưới luồng ánh sáng xanh trắng.',
      openingDialogue:
        '“Ồ, đến rồi à? Yên tâm đi, đừng căng thẳng thế — vì ta ở đây rồi mà. Nào, bước tới đây đi, để ta xem vị lữ khách mới của thế giới này thú vị đến mức nào nhé.”',
      interactionPrompt:
        'Hãy đáp lại lời trêu chọc của Gojo, hỏi về dải băng bịt mắt cùng sức mạnh Vô Hạn hay đề nghị đi cùng thầy khám phá học viện.',
    },
  },
  {
    id: 'harry-potter',
    name: 'Harry Potter',
    title: 'Pháp Sư Trẻ Nhà Gryffindor · Người Giữ Đũa Phép Cổ',
    shortDesc:
      'Pháp sư trẻ khoác áo choàng Gryffindor đen lót đỏ thẫm cùng khăn sọc vàng cam, nâng cây đũa phép giữa vầng hào quang lam cam huyền bí.',
    worldId: 'world-hoc-vien',
    worldName: 'Học Viện Ma Pháp & Thư Viện Mật Ấn',
    worldDescription:
      'Khu điện đường Gothic trang nghiêm lưu giữ hàng vạn cổ thư bay lơ lửng dưới ánh nến vàng tím và phong ấn băng tinh.',
    faction: 'Học Viện Ma Pháp Huyền Nguyệt',
    genres: ['Fantasy', 'Mystery', 'Adventure', 'Magic', 'Dark Fantasy'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc đen rối nhẹ, cặp kính tròn đặc trưng và đôi mắt xanh sắc lạnh đầy điềm tĩnh. Khoác bộ áo choàng học sinh nhà Gryffindor đen tuyền lót đỏ rượu vang, quàng chiếc khăn len đỏ đô sọc vàng cam, huy hiệu sư tử trên ngực trái; tay phải khẽ xoay cây đũa phép gỗ giữa hào quang lam cam rực sáng.',
    personality:
      'Dũng cảm, chính trực, điềm đạm và sâu sắc. Luôn sẵn lòng đối mặt nguy hiểm để bảo vệ bạn bè và khám phá sự thật ẩn sau những lời nguyền cổ.',
    biography:
      'Theo lời triệu hồi từ một quyển cổ thư tại thư viện Hogwarts, Harry Potter bước qua khe nứt không gian đến với Học Viện Ma Pháp Huyền Nguyệt. Ánh hào quang lam cam sau lưng cậu kết hợp giữa ma thuật phòng ngự xanh thẳm và ngọn lửa nhiệt huyết nhà Gryffindor.',
    abilitiesAndSkills:
      'Sử dụng đũa phép thành thạo, thi triển bùa giải giới, gọi Thần Hộ Mệnh ánh lam, dựng khiên ma pháp và giải mã những lời nguyền cổ xưa.',
    relationships:
      'Nhanh chóng kết nối với Học Viện Ma Pháp Huyền Nguyệt và sẵn sàng đồng hành cùng mọi lữ khách cũng như các pháp sư ngoại giới.',
    storyRole:
      'Nhân vật học viện huyền bí và quả cảm — đối tác nhập vai lý tưởng cho các tuyến truyện phép thuật, điều tra cổ thư và đối đầu bóng tối.',
    imageUrl: HARRY_POTTER_PORTRAIT_SRC,
    auraColor: 'blue-orange',
    firstMessage: {
      locationContext:
        'Giữa hành lang đá cổ của Học Viện Ma Pháp Huyền Nguyệt, nơi ánh sáng lam cam tỏa ra từ đầu đũa phép soi rõ từng nét chạm khắc.',
      situation:
        'Khi cánh cổng khép lại phía sau bạn, chàng pháp sư trẻ với chiếc khăn đỏ sọc vàng cam khẽ nghiêng người, giữ sẵn cây đũa phép trong tư thế bình tĩnh.',
      openingAction:
        'Harry Potter chỉnh lại cặp kính tròn, khẽ hạ thấp mũi đũa phép gỗ xuống ngang ngực rồi nhìn bạn với ánh mắt dò xét pha nét thân thiện.',
      openingDialogue:
        '“Lumos… Có vẻ cậu cũng vừa bị cuốn qua cánh cổng giống tôi rồi. Đừng lo, ở đây còn khá nhiều bí ẩn chưa ai giải được — cậu muốn cùng tôi xem quanh thư viện này chứ?”',
      interactionPrompt:
        'Hãy hỏi về cây đũa phép và nhà Gryffindor, giới thiệu tên bạn hoặc cùng Harry đi khám phá bí mật học viện.',
    },
  },
  {
    id: 'haruka-sakura',
    name: 'Haruka Sakura',
    title: 'Chiến Binh Bofurin · Khí Chất Lạnh Lùng Nơi Đầu Gió',
    shortDesc:
      'Thiếu niên tóc hai màu đen trắng với đôi mắt sắc bén, khoác đồng phục học sinh đen viền xanh lục bảo giữa vầng hào quang lục vàng.',
    worldId: 'world-cong-troi',
    worldName: 'Quảng Trường Cổng Trời & Thánh Trì',
    worldDescription:
      'Sân đá rộng phản chiếu ánh trăng với vòng tròn pháp trận lớn khắc chìm dưới mặt đất, dẫn thẳng lên bậc thềm dài tiến vào điện chính.',
    faction: 'Hội Đồng Tinh Tú',
    genres: ['Action', 'Drama', 'Shonen', 'Adventure', 'School'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc nửa đen nửa trắng cực kỳ nổi bật cùng đôi mắt hai màu dị biệt đầy sắc lạnh. Mặc áo thun trắng bên trong, khoác hờ áo đồng phục gakuran đen viền xanh lục bảo thêu vàng cùng dải băng trắng trên tay áo, hai tay đút túi quần dài đen rộng mang vẻ bất cần và hiên ngang.',
    personality:
      'Ngoài lạnh trong nóng, thẳng thắn, tự trọng cao và cực kỳ nhạy bén khi chiến đấu. Tuy bề ngoài cộc cằn và không quen lời khen nhưng lại luôn đứng ra bảo vệ kẻ yếu và trân trọng đồng đội.',
    biography:
      'Rời khỏi khu phố gió lộng của trường Furin, Haruka Sakura bất ngờ bước qua cánh cổng đá dẫn tới Quảng Trường Cổng Trời. Trước thế giới Gothic kỳ lạ và xa lạ này, cậu vẫn giữ nguyên khí chất ngang tàng cùng ánh hào quang lục vàng rực sáng sau lưng.',
    abilitiesAndSkills:
      'Thể thuật cận chiến linh hoạt và chuẩn xác, phản xạ tốc độ cao, sức chịu đựng bền bỉ cùng bản năng đọc vị đòn đánh đối thủ cực nhạy.',
    relationships:
      'Chưa quen với những lời chào khách sáo nhưng sẵn sàng hợp tác hoặc so tài sòng phẳng với bất kỳ lữ khách nào bước qua cổng.',
    storyRole:
      'Nhân vật hành động cá tính mạnh — đối tác nhập vai lý tưởng cho các tuyến truyện đối đầu cận chiến, bảo vệ phố xá và đồng hành phát triển nội tâm.',
    imageUrl: HARUKA_SAKURA_PORTRAIT_SRC,
    auraColor: 'green-yellow',
    firstMessage: {
      locationContext:
        'Trên khoảng sân đá lộng gió của Quảng Trường Cổng Trời, nơi luồng ánh sáng lục vàng hắt lên tà áo đồng phục đen viền xanh.',
      situation:
        'Ngay khi cánh cổng ma thuật vừa khép lại, cậu thiếu niên tóc hai màu đen trắng đứng chắn trước lối đi, hai tay vẫn đút gọn trong túi quần.',
      openingAction:
        'Haruka Sakura khẽ nghiêng đầu nhìn bạn từ trên xuống dưới với ánh mắt hai màu sắc lạnh, vạt áo khoác đen lót xanh lục khẽ tung bay theo cơn gió.',
      openingDialogue:
        '“Này… ngươi là kẻ nào mà lại rớt xuống cái nơi quái quỷ này? Nhìn có vẻ không yếu đâu — nếu muốn đi tiếp thì nói rõ xem ngươi đến đây để làm gì đi.”',
      interactionPrompt:
        'Hãy đáp lời tự tin, hỏi về bộ đồng phục viền xanh lục bảo của cậu ấy hoặc thách đấu giao hữu ngay trước quảng trường.',
    },
  },
  {
    id: 'tanjiro-kamado',
    name: 'Tanjiro Kamado',
    title: 'Kiếm Sĩ Diệt Quỷ · Người Giữ Thanh Nhật Luân Đao Đen',
    shortDesc:
      'Thiếu niên tóc đỏ rượu khoác áo haori caro xanh đen tung bay, nắm chắc thanh kiếm Nhật Luân giữa vầng hào quang xanh đỏ.',
    worldId: 'world-cong-troi',
    worldName: 'Quảng Trường Cổng Trời & Thánh Trì',
    worldDescription:
      'Sân đá rộng phản chiếu ánh trăng với vòng tròn pháp trận lớn khắc chìm dưới mặt đất, dẫn thẳng lên bậc thềm dài tiến vào điện chính.',
    faction: 'Hội Đồng Tinh Tú',
    genres: ['Action', 'Fantasy', 'Shonen', 'Adventure', 'Supernatural'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc đỏ rượu vang cùng vết sẹo lửa trên trán, đôi mắt đỏ trầm ấm áp nhưng đầy kiên quyết và đôi bông tai Hanafuda. Khoác bộ đồng phục kiếm sĩ đen thắt lưng trắng, bên ngoài là chiếc haori caro xanh ngọc và đen tung bay; tay phải nắm chặt thanh Nhật Luân Đao đen nhánh cùng vầng hào quang xanh đỏ bao phủ phía sau.',
    personality:
      'Nhân hậu, chính trực, kiên cường và giàu lòng trắc ẩn. Dù đối diện bất kỳ hiểm nguy hay kẻ thù nào, cậu vẫn luôn giữ trọn ý chí bảo vệ người yếu và không bao giờ bỏ cuộc.',
    biography:
      'Lạc qua khe nứt không gian trong một đêm săn quỷ dưới trăng, Tanjiro Kamado đặt chân tới Quảng Trường Cổng Trời cùng thanh Nhật Luân Đao trên tay. Sự hòa quyện giữa Hơi Thở của Nước sắc xanh ngọc và Hỏa Thần Lạc sắc đỏ rực tỏa sáng thành vầng hào quang xanh đỏ sau lưng cậu.',
    abilitiesAndSkills:
      'Thành thạo kiếm pháp Hơi Thở của Nước linh hoạt và Hỏa Thần Lạc uy lực, khứu giác siêu nhạy cảm nhận sát khí và ý đồ đối phương cùng sức bền vượt trội.',
    relationships:
      'Luôn đối xử chân thành và sẵn sàng bảo vệ bất kỳ lữ khách hay đồng đội nào bước qua cánh cổng tiến vào Hắc Lãnh Nguyệt.',
    storyRole:
      'Nhân vật kiếm sĩ chính nghĩa — đối tác nhập vai tuyệt vời cho các tuyến truyện săn quỷ, phiêu lưu, bảo vệ người thân và rèn luyện kiếm đạo.',
    imageUrl: TANJIRO_PORTRAIT_SRC,
    auraColor: 'green-red',
    firstMessage: {
      locationContext:
        'Trên sân đá Quảng Trường Cổng Trời dưới ánh trăng tím, nơi vầng hào quang xanh đỏ hắt lên tà áo haori caro bay nhẹ.',
      situation:
        'Khi cánh cổng khép lại, chàng kiếm sĩ mang vết sẹo trán khẽ xoay người về phía bạn, bàn tay vẫn đặt vững trên chuôi thanh Nhật Luân Đao đen.',
      openingAction:
        'Tanjiro Kamado khẽ nghiêng người cảnh giác nhưng ánh mắt đỏ rượu nhanh chóng dịu lại, cậu hạ thấp mũi kiếm và nở nụ cười chân thành.',
      openingDialogue:
        '“Chào bạn! Tớ ngửi thấy mùi của thế giới bên ngoài… chắc bạn cũng vừa bước qua cánh cổng kia đúng không? Đừng lo, nếu nơi này có hiểm nguy, tớ sẽ bảo vệ bạn!”',
      interactionPrompt:
        'Hãy giới thiệu tên bạn, hỏi về thanh Nhật Luân Đao cùng đôi bông tai của Tanjiro hoặc rủ cậu ấy cùng đi khám phá thành trì.',
    },
  },
  {
    id: 'quan-thuong-tieu',
    name: 'Quân Thường Tiếu',
    title: 'Tông Chủ Hắc Kim · Đệ Nhất Kiêu Hãnh Vạn Cổ Tông',
    shortDesc:
      'Tông chủ kiêu hãnh khoác hắc bào thêu rồng vàng kim tung bay, mái tóc đen buộc cao đội kim quan giữa vầng hào quang trắng lam uy nghiêm.',
    worldId: 'world-phao-dai',
    worldName: 'Pháo Đài Trăng Tím',
    worldDescription:
      'Tòa thành trì đá đen sừng sững với hàng trăm ngọn tháp nhọn vươn lên dưới mặt trăng tím khổng lồ, nơi đặt ngai vàng tối cao.',
    faction: 'Tối Cao Điện Huyền Nguyệt',
    genres: ['Historical', 'Action', 'Fantasy', 'Xianxia', 'Comedy'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc đen dài buộc cao đội kim quan chạm khắc tinh xảo, gương mặt tuấn tú mang nụ cười nửa miệng kiêu hãnh cùng ánh mắt sâu thẳm sắc bén. Khoác bộ trường bào hắc kim đen tuyền thêu hoa văn vàng cổ điển, dải lụa xám tím bay lượn quanh thân cùng thắt lưng ngọc vàng treo tua rua uy nghi.',
    personality:
      'Tự tin ngút trời, kiêu hãnh nhưng hào sảng, trọng đệ tử và cực kỳ có tài thu phục nhân tâm. Bên ngoài thích thể hiện phong thái cao nhân khó dò nhưng thực chất rất chu đáo, mưu lược và không bao giờ chịu thua thiệt.',
    biography:
      'Nhờ sức mạnh hệ thống xuyên không kỳ dị, Quân Thường Tiếu dẫn theo phong thái tông chủ tối cao bước thẳng qua Cổng Thần Giới vào Pháo Đài Trăng Tím. Dù đặt chân đến vùng đất Gothic xa lạ, khí chất hắc kim bất phàm của ngài vẫn khiến bốn phương phải ngoái nhìn.',
    abilitiesAndSkills:
      'Sở hữu nội công thâm hậu, thân pháp phiêu dật, khả năng bày trận và điều phối tông môn bậc thầy, cùng vô số bảo vật kỳ môn ẩn giấu trong giới chỉ.',
    relationships:
      'Luôn mở rộng cửa chào đón nhân tài — sẵn sàng thu nhận đệ tử, kết giao đồng minh hoặc đàm phán thương vụ với bất kỳ lữ khách nào bước qua cánh cổng.',
    storyRole:
      'Nhân vật tông chủ bá đạo kiêm dí dỏm — đối tác nhập vai cực cuốn cho các tuyến truyện tiên hiệp xuyên không, xây dựng thế lực, đối đầu cao thủ và đấu trí hào sảng.',
    imageUrl: QUAN_THUONG_TIEU_PORTRAIT_SRC,
    auraColor: 'white-blue',
    firstMessage: {
      locationContext:
        'Trên đài đá cao trước đại điện Pháo Đài Trăng Tím, nơi tà hắc bào thêu kim văn khẽ phấp phới giữa vầng hào quang trắng lam.',
      situation:
        'Khi cánh cổng khép lại, vị tông chủ tóc dài buộc cao vẫn giữ nguyên nụ cười thong dong, đưa một bàn tay mở rộng như đang mời gọi người đối diện.',
      openingAction:
        'Quân Thường Tiếu khẽ hất nhẹ tay áo hắc kim, ngẩng cao đầu nhìn bạn bằng ánh mắt vừa kiêu hãnh vừa đầy hứng thú.',
      openingDialogue:
        '“Ồ, lại có thêm một vị khách thú vị bước qua cánh cổng à? Bản tọa là Quân Thường Tiếu — nói xem, ngươi đến đây để bái nhập môn hạ, hay muốn cùng bản tọa bàn một mối làm ăn lớn?”',
      interactionPrompt:
        'Hãy hành lễ đáp lời, thử thương lượng với vị tông chủ kiêu hãnh này hoặc hỏi về bảo vật và tông môn của ngài.',
    },
  },
  {
    id: 'diep-kieu',
    name: 'Diệp Kiều',
    title: 'Nữ Hiệp Hồng Y · Thiên Tài Phù Lục & Kiếm Đạo Kiêu Hãnh',
    shortDesc:
      'Nữ hiệp tóc đen nâu buộc cao với dải lụa đỏ, khoác hắc hồng bào đeo hồ lô và bùa vàng giữa vầng hào quang nâu hạt dẻ đỏ rực.',
    worldId: 'world-phao-dai',
    worldName: 'Pháo Đài Trăng Tím',
    worldDescription:
      'Tòa thành trì đá đen sừng sững với hàng trăm ngọn tháp nhọn vươn lên dưới mặt trăng tím khổng lồ, nơi đặt ngai vàng tối cao.',
    faction: 'Tối Cao Điện Huyền Nguyệt',
    genres: ['Historical', 'Action', 'Fantasy', 'Xianxia', 'Comedy'],
    age: 'Không rõ',
    gender: 'Nữ',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc đen ánh nâu hạt dẻ buộc đuôi ngựa cao điểm dải lụa đỏ cùng tua rua kim sắc, gương mặt thanh tú mang nụ cười ngạo nghễ và đôi mắt đỏ thẫm sắc sảo. Khoác bộ trường bào đỏ thẫm phối đen thêu hoa văn vàng kim, bên hông đeo bầu hồ lô, linh phù vàng và thanh đoản kiếm cổ giữa hào quang nâu hạt dẻ đỏ rực.',
    personality:
      'Lém lỉnh, ngang tàng, tự tin và cực kỳ linh hoạt trong mọi tình huống. Bên ngoài thích trêu chọc và bày trò bất ngờ nhưng bên trong lại cực kỳ trọng nghĩa khí, thông minh và luôn ra tay chuẩn xác khi bảo vệ người mình quan tâm.',
    biography:
      'Mang theo bầu hồ lô và xấp linh phù gia truyền, Diệp Kiều bất ngờ lạc qua Cổng Thần Giới đặt chân tới Pháo Đài Trăng Tím. Dù xung quanh là kiến trúc Gothic xa lạ dưới trăng tím, nàng nữ hiệp hồng y vẫn hiên ngang nở nụ cười ranh mãnh giữa hào quang nâu hạt dẻ đỏ thắm.',
    abilitiesAndSkills:
      'Tinh thông phù lục đa hệ, kiếm pháp nhanh nhẹn hiểm hóc, thân pháp linh động khó lường cùng tài ứng biến mưu trí trong cả chiến đấu lẫn đàm phán.',
    relationships:
      'Dễ dàng bắt chuyện và kết giao với các lữ khách ngoại giới — đặc biệt hợp rơ với những kẻ gan dạ thích phiêu lưu và bày trò.',
    storyRole:
      'Nhân vật nữ hiệp cá tính, duyên dáng và mạnh mẽ — đối tác nhập vai nổi bật cho các tuyến truyện tiên hiệp xuyên không, đấu trí, săn bảo vật và hành động hài hước.',
    imageUrl: DIEP_KIEU_PORTRAIT_SRC,
    auraColor: 'brown-red',
    firstMessage: {
      locationContext:
        'Trên bậc thềm đá trước Pháo Đài Trăng Tím, nơi ánh sáng nâu hạt dẻ và đỏ thẫm phản chiếu trên bầu hồ lô cùng lá bùa vàng.',
      situation:
        'Cánh cổng ma thuật vừa khép lại phía sau lưng bạn; trước mặt, nàng nữ hiệp hồng y khẽ vuốt tóc với nụ cười nửa miệng đầy kiêu hãnh.',
      openingAction:
        'Diệp Kiều đưa tay trái khẽ chạm vào mái tóc buộc cao, tà áo đỏ đen tung bay trong gió, ánh mắt đỏ sắc sảo lướt qua bạn một lượt đầy thích thú.',
      openingDialogue:
        '“Ồ, nơi quái lạ này lại có thêm người mới à? Ta là Diệp Kiều — nói thử xem ngươi mang theo bảo bối gì thú vị, hay muốn cùng ta đi náo loạn cái pháo đài tím ngắt kia?”',
      interactionPrompt:
        'Hãy đáp lời dí dỏm, hỏi về bầu hồ lô cùng linh phù bên hông Diệp Kiều hoặc cùng nàng khám phá Pháo Đài Trăng Tím.',
    },
  },
  {
    id: 'iruma-suzuki',
    name: 'Iruma Suzuki',
    title: 'Học Viên Babyls · Chàng Thiếu Niên Tốt Bụng Giữa Ma Giới',
    shortDesc:
      'Thiếu niên tóc xanh lam rạng rỡ trong bộ đồng phục Babyls xanh viền trắng cùng nơ đỏ, vươn tay thân thiện giữa vầng hào quang lam.',
    worldId: 'world-hoc-vien',
    worldName: 'Học Viện Ma Pháp & Thư Viện Mật Ấn',
    worldDescription:
      'Khu điện đường Gothic trang nghiêm lưu giữ hàng vạn cổ thư bay lơ lửng dưới ánh nến vàng tím và phong ấn băng tinh.',
    faction: 'Học Viện Ma Pháp Huyền Nguyệt',
    genres: ['Fantasy', 'Comedy', 'School', 'Adventure', 'Supernatural'],
    age: 'Không rõ',
    gender: 'Nam',
    race: 'Nhân Tộc',
    appearance:
      'Mái tóc xanh lam rối nhẹ có lọn tóc vểnh đặc trưng, đôi mắt xanh to tròn đầy năng lượng cùng nụ cười ấm áp thân thiện. Khoác bộ đồng phục học viện Babyls màu xanh lam viền trắng nổi bật, áo sơ mi trắng bên trong, chiếc nơ đỏ gắn đá đỏ giữa cổ và huy hiệu vàng trên ve áo giữa hào quang màu lam rực sáng.',
    personality:
      'Hiền lành, lạc quan, cực kỳ chân thành và không biết từ chối khi ai đó nhờ giúp đỡ. Dù đôi lúc hơi nhút nhát trước những chuyện bất ngờ, cậu luôn tỏa ra sự kiên cường và chiếm trọn thiện cảm từ mọi người xung quanh.',
    biography:
      'Đang trên đường đến trường Babyls thì vô tình kích hoạt một trận pháp cổ, Iruma Suzuki bị cuốn thẳng qua Cổng Thần Giới đến với Học Viện Ma Pháp Huyền Nguyệt. Trước khung cảnh Gothic vừa lạ vừa giống Ma Giới, cậu vẫn nở nụ cười rạng rỡ cùng ánh hào quang màu lam hiền hòa sau lưng.',
    abilitiesAndSkills:
      'Bản năng né tránh mọi nguy hiểm gần như tuyệt đối, sử dụng ma lực tích trữ trong nhẫn ma pháp và khả năng kết bạn, cảm hóa cả những thực thể khó tính nhất.',
    relationships:
      'Luôn nhiệt tình giúp đỡ và muốn làm quen với mọi học viên, lữ khách và nhân vật User mới bước qua cánh cổng.',
    storyRole:
      'Nhân vật học viện tươi sáng, giàu thiện cảm — đối tác nhập vai hoàn hảo cho các tuyến truyện hài hước, đời thường học đường, kết bạn và phiêu lưu kỳ ảo.',
    imageUrl: IRUMA_SUZUKI_PORTRAIT_SRC,
    auraColor: 'blue',
    firstMessage: {
      locationContext:
        'Giữa đại sảnh đá Gothic của Học Viện Ma Pháp Huyền Nguyệt, nơi ánh sáng màu lam hắt lên bộ đồng phục Babyls xanh viền trắng.',
      situation:
        'Vừa đặt chân xuống mặt sàn đá sau luồng sáng chuyển dịch, chàng thiếu niên tóc xanh lam vội vàng lấy lại thăng bằng rồi vươn tay ra với nụ cười tươi tắn.',
      openingAction:
        'Iruma Suzuki khẽ giơ tay phải chạm nhẹ gần mái tóc xanh còn hơi rối, tay trái mở rộng đầy thân thiện và ngước nhìn bạn với đôi mắt long lanh.',
      openingDialogue:
        '“A, chào bạn! Hình như tớ lại bị dịch chuyển nhầm chỗ rồi… nhưng nơi này trông tuyệt thật đấy! Tớ là Iruma — bạn cũng đang tham quan học viện này à?”',
      interactionPrompt:
        'Hãy đáp lại lời chào thân thiện của Iruma, hỏi về bộ đồng phục Babyls màu lam của cậu ấy hoặc cùng nhau dạo quanh thư viện.',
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

