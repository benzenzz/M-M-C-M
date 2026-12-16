import imgBepNang from '../assets/kitchens/bep-nang.webp';
import imgBepXanh from '../assets/kitchens/bep-xanh.webp';
import imgBepPho from '../assets/kitchens/bep-pho.webp';
import imgBepMaNau from '../assets/kitchens/bep-ma-nau.webp';
import imgBepHue from '../assets/kitchens/bep-hue.webp';
/**
 * @typedef {'demo'} SourceType
 * @typedef {'terracotta' | 'green' | 'yellow' | 'brown'} AccentTone
 * @typedef {{
 *   id: string,
 *   name: string,
 *   slug: string,
 *   cuisineStyle: string,
 *   areaLabel: string,
 *   summary: string,
 *   hours: string,
 *   prepTime: string,
 *   categories: string[],
 *   accent: AccentTone,
 *   motif: string,
 *   imageAlt: string,
 *   sourceType: SourceType,
 *   demoDisclosure: string
 * }} Kitchen
 *
 * @typedef {{
 *   id: string,
 *   kitchenId: string,
 *   categoryId: string,
 *   name: string,
 *   slug: string,
 *   description: string,
 *   priceVnd: number,
 *   isAvailable: boolean,
 *   tags: string[],
 *   motif: string,
 *   imageAlt: string,
 *   sourceType: SourceType,
 *   demoDisclosure: string
 * }} Product
 */

export const DEMO_BADGE_TEXT = '';
export const DEMO_DELIVERY_FEE_TEXT = 'Báo khi bếp nhận đơn';

/** @type {{ id: string, label: string, shortDesc: string, accent: AccentTone }[]} */
export const categories = [
  { id: 'all', label: 'Tất cả', shortDesc: 'Toàn bộ các món từ nhiều căn bếp.' },
  { id: 'mon-kho', label: 'Mâm Kho', shortDesc: 'Các món kho đậm vị, ăn kèm cơm nóng.' },
  { id: 'mon-chien', label: 'Mâm Chiên & Rim', shortDesc: 'Món rim gừng, sườn ram, chả trứng thơm bùi.' },
  { id: 'mon-rau', label: 'Mâm Rau & Chay', shortDesc: 'Đậu hũ, nấm và rau xanh thanh nhẹ hằng ngày.' },
  { id: 'mon-canh', label: 'Mâm Canh', shortDesc: 'Canh chua, canh bí và canh rau nấu ngọt.' },
];

/** @type {Kitchen[]} */
export const kitchens = [
  {
    id: 'bep-nang',
    name: 'Bếp Nắng',
    slug: 'bep-nang',
    cuisineStyle: 'Cơm nhà miền Tây Nam Bộ',
    areaLabel: '78 Trần Hưng Đạo, TP. Hồ Chí Minh',
    hours: 'Thứ Hai–Chủ nhật: 09:00–20:00',
    prepTime: '25–35 phút',
    summary:
      'Bếp Nắng gợi nhớ bữa cơm miền Tây với cá kho, canh chua và rau ăn kèm. Bếp dành cho người thích vị đậm đà, món quen và thực đơn thay đổi theo ngày.',
    categories: ['mon-kho', 'mon-canh', 'mon-rau'],
    accent: 'terracotta',
    motif: 'kitchen-nang',
    image: imgBepNang,
    imageAlt: 'Gian bếp Bếp Nắng với mâm cơm món kho và canh',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-xanh',
    name: 'Bếp Xanh',
    slug: 'bep-xanh',
    cuisineStyle: 'Cơm nhà thanh đạm, món chay',
    areaLabel: '56 Trần Hưng Đạo, TP. Hồ Chí Minh',
    hours: 'Thứ Hai–Thứ Bảy: 09:00–19:30; Chủ nhật nghỉ',
    prepTime: '20–35 phút',
    summary:
      'Một bữa cơm nhà không nhất thiết phải có nhiều thịt mới đủ đầy. Bếp Xanh mang đến những món ăn thanh đạm, nhiều rau củ, đậu hũ và món chay quen thuộc, phù hợp với những ngày muốn ăn nhẹ nhàng mà vẫn ngon miệng.',
    categories: ['mon-rau', 'mon-canh', 'mon-chien'],
    accent: 'green',
    motif: 'kitchen-xanh',
    image: imgBepXanh,
    imageAlt: 'Gian bếp Bếp Xanh với mâm rau củ và đậu hũ',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-pho',
    name: 'Bếp Phố',
    slug: 'bep-pho',
    cuisineStyle: 'Cơm gia đình, cơm văn phòng',
    areaLabel: '68 Võ Văn Tần, TP. Hồ Chí Minh',
    hours: 'Thứ Hai–Chủ nhật: 09:30–20:30',
    prepTime: '15–25 phút',
    summary:
      'Bếp Phố chuẩn bị bữa cơm văn phòng dễ ăn, có món chính, rau và canh. Bếp phù hợp cho người muốn đổi món mỗi ngày, chọn theo khẩu vị và giữ ngân sách ổn định.',
    categories: ['mon-chien', 'mon-canh', 'mon-kho'],
    accent: 'yellow',
    motif: 'kitchen-pho',
    image: imgBepPho,
    imageAlt: 'Gian bếp Bếp Phố với món rim và canh nóng',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-ma-nau',
    name: 'Bếp Má Nấu',
    slug: 'bep-ma-nau',
    cuisineStyle: 'Cơm nhà miền Nam',
    areaLabel: '45 Nguyễn Thị Minh Khai, TP. Hồ Chí Minh',
    hours: 'Thứ Hai–Thứ Bảy: 09:00–20:00; Chủ nhật: 09:00–14:00',
    prepTime: '20–40 phút',
    summary:
      'Bữa cơm của Má không cầu kỳ, chỉ có món kho đậm vị, canh nóng và chút rau xanh quen thuộc. Bếp Má Nấu mang những bữa cơm giản dị, đủ đầy như bữa cơm gia đình miền Nam đến tận bàn ăn của bạn.',
    categories: ['mon-kho', 'mon-chien', 'mon-rau'],
    accent: 'brown',
    motif: 'kitchen-ma-nau',
    image: imgBepMaNau,
    imageAlt: 'Gian bếp Bếp Má Nấu với nồi kho và chén cơm',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-hue',
    name: 'Bếp Quê Xứ Huế',
    slug: 'bep-hue',
    cuisineStyle: 'Cơm nhà miền Trung',
    areaLabel: '112 Lê Văn Sỹ, TP. Hồ Chí Minh',
    hours: 'Thứ Hai–Thứ Bảy: 10:00–19:30; Chủ nhật nghỉ',
    prepTime: '20–35 phút',
    summary:
      'Bếp Quê Xứ Huế mang đến món cơm nhà đậm vị, thơm gia vị và có chút cay. Thực đơn kết hợp món kho, món rim và canh rau; người mua có thể ghi chú mức cay khi đặt.',
    categories: ['mon-kho', 'mon-chien', 'mon-canh'],
    accent: 'terracotta',
    motif: 'kitchen-hue',
    image: imgBepHue,
    imageAlt: 'Gian bếp Bếp Quê Xứ Huế với món rim đậm vị',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
];

/** @type {Product[]} */
export const products = [
  {
    id: 'ca-kho',
    kitchenId: 'bep-nang',
    categoryId: 'mon-kho',
    name: 'Cá kho tiêu',
    slug: 'ca-kho',
    description: 'Phần cá kho tiêu thơm nhẹ dùng kèm cơm nóng.',
    priceVnd: 54000,
    isAvailable: true,
    tags: ['Món chính', 'Vị đậm vừa'],
    motif: 'ca-kho',
    imageAlt: 'Cá kho tiêu',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-chua',
    kitchenId: 'bep-nang',
    categoryId: 'mon-canh',
    name: 'Canh chua rau củ',
    slug: 'canh-chua',
    description: 'Canh nấu vị chua thanh cùng rau củ quen thuộc.',
    priceVnd: 32000,
    isAvailable: true,
    tags: ['Canh nóng', 'Thanh vị'],
    motif: 'canh-chua',
    imageAlt: 'Canh chua rau củ',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'cai-thia-nam',
    kitchenId: 'bep-nang',
    categoryId: 'mon-rau',
    name: 'Cải thìa xào nấm đông cô',
    slug: 'cai-thia-nam',
    description: 'Phần rau xanh kèm nấm dùng bổ sung chất xơ cho mâm cơm trưa.',
    priceVnd: 31000,
    isAvailable: true,
    tags: ['Rau xanh', 'Ăn kèm'],
    motif: 'rau-xao',
    imageAlt: 'Cải thìa xào nấm đông cô',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'dau-hu',
    kitchenId: 'bep-xanh',
    categoryId: 'mon-rau',
    name: 'Đậu hũ sốt cà chua',
    slug: 'dau-hu',
    description: 'Đậu hũ chiên vàng rim trong sốt cà chua, hành lá cho bữa chay gia đình.',
    priceVnd: 48000,
    isAvailable: true,
    tags: ['Thuần chay', 'Món chính'],
    motif: 'dau-hu',
    imageAlt: 'Đậu hũ sốt cà chua',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'rau-xao',
    kitchenId: 'bep-xanh',
    categoryId: 'mon-rau',
    name: 'Rau theo mùa xào tỏi',
    slug: 'rau-xao',
    description: 'Rau muống theo mùa xào tỏi giòn xanh, thơm mùi tỏi phi.',
    priceVnd: 29000,
    isAvailable: false,
    tags: ['Rau theo mùa', 'Tạm hết'],
    motif: 'rau-xao',
    imageAlt: 'Rau theo mùa xào tỏi',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'nam-kho-tieu',
    kitchenId: 'bep-xanh',
    categoryId: 'mon-kho',
    name: 'Đậu hũ kho tiêu',
    slug: 'nam-kho-tieu',
    description: 'Đậu hũ kho tiêu đậm đà nhẹ cay, phù hợp ăn cùng cơm trắng.',
    priceVnd: 46000,
    isAvailable: true,
    tags: ['Món chay', 'Món kho'],
    motif: 'ca-kho',
    imageAlt: 'Đậu hũ kho tiêu',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-rong-bien',
    kitchenId: 'bep-xanh',
    categoryId: 'mon-canh',
    name: 'Canh rong biển đậu hũ non',
    slug: 'canh-rong-bien',
    description: 'Tô canh thanh mát nấu từ rong biển và đậu hũ non.',
    priceVnd: 30000,
    isAvailable: true,
    tags: ['Thanh nhẹ', 'Món chay'],
    motif: 'canh-bi',
    imageAlt: 'Canh rong biển đậu hũ non',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'ga-rim',
    kitchenId: 'bep-pho',
    categoryId: 'mon-chien',
    name: 'Gà rim gừng',
    slug: 'ga-rim',
    description: 'Phần gà rim thơm gừng ấm vị, phù hợp cho bữa trưa công sở.',
    priceVnd: 59000,
    isAvailable: true,
    tags: ['Món chính', 'Thơm gừng'],
    motif: 'ga-rim',
    imageAlt: 'Gà rim gừng',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-bi',
    kitchenId: 'bep-pho',
    categoryId: 'mon-canh',
    name: 'Canh bí đao',
    slug: 'canh-bi',
    description: 'Canh bí đao nấu trong, vị ngọt thanh cho bữa trưa cân bằng.',
    priceVnd: 30000,
    isAvailable: true,
    tags: ['Canh nóng', 'Dễ ăn'],
    motif: 'canh-bi',
    imageAlt: 'Canh bí đao',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'cha-trung-hap',
    kitchenId: 'bep-pho',
    categoryId: 'mon-chien',
    name: 'Chả trứng hấp thịt bằm',
    slug: 'cha-trung-hap',
    description: 'Miếng chả trứng vàng mềm quen thuộc của bữa cơm trưa Việt Nam.',
    priceVnd: 45000,
    isAvailable: true,
    tags: ['Gọn nhẹ', 'Cơm phần'],
    motif: 'cha-trung',
    imageAlt: 'Chả trứng hấp thịt bằm',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'thit-kho-trung',
    kitchenId: 'bep-ma-nau',
    categoryId: 'mon-kho',
    name: 'Thịt kho trứng',
    slug: 'thit-kho-trung',
    description: 'Món cơm nhà quen thuộc với thịt ba rọi kho mềm và trứng vịt.',
    priceVnd: 62000,
    isAvailable: true,
    tags: ['Món đặc trưng', 'Vị gia đình'],
    motif: 'thit-kho',
    imageAlt: 'Thịt kho trứng',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'suon-ram-man',
    kitchenId: 'bep-ma-nau',
    categoryId: 'mon-chien',
    name: 'Sườn non ram mặn ngọt',
    slug: 'suon-ram-man',
    description: 'Sườn non rim vàng vừa vị mặn ngọt, dọn kèm rau củ nhẹ.',
    priceVnd: 65000,
    isAvailable: true,
    tags: ['Món chính', 'Đậm vị'],
    motif: 'suon-ram',
    imageAlt: 'Sườn non ram mặn ngọt',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'rau-luoc-kho-quet',
    kitchenId: 'bep-ma-nau',
    categoryId: 'mon-rau',
    name: 'Rau củ luộc chấm kho quẹt',
    slug: 'rau-luoc-kho-quet',
    description: 'Rau củ luộc giữ độ giòn ăn cùng chén kho quẹt kiểu miền Nam.',
    priceVnd: 35000,
    isAvailable: true,
    tags: ['Rau củ', 'Truyền thống'],
    motif: 'rau-xao',
    imageAlt: 'Rau củ luộc chấm kho quẹt',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'ca-loc-kho-to-hue',
    kitchenId: 'bep-hue',
    categoryId: 'mon-kho',
    name: 'Cá kho tộ sả ớt nhẹ',
    slug: 'ca-loc-kho-to-hue',
    description: 'Cá kho tộ mang hương sả ớt ấm nồng vừa phải.',
    priceVnd: 58000,
    isAvailable: true,
    tags: ['Vị miền Trung', 'Hơi cay'],
    motif: 'ca-kho',
    imageAlt: 'Cá kho tộ sả ớt nhẹ',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'tom-rim-thit',
    kitchenId: 'bep-hue',
    categoryId: 'mon-chien',
    name: 'Tôm rim ba rọi',
    slug: 'tom-rim-thit',
    description: 'Tôm rim săn cùng thịt ba rọi, hợp ăn với cơm nóng.',
    priceVnd: 64000,
    isAvailable: false,
    tags: ['Món rim', 'Tạm hết'],
    motif: 'ga-rim',
    imageAlt: 'Tôm rim ba rọi',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-rau-tap-tang',
    kitchenId: 'bep-hue',
    categoryId: 'mon-canh',
    name: 'Canh măng',
    slug: 'canh-rau-tap-tang',
    description: 'Tô canh măng nấu ngọt, thêm ớt và rau thơm cho bữa cơm trưa.',
    priceVnd: 33000,
    isAvailable: true,
    tags: ['Canh nóng', 'Dịu vị'],
    motif: 'canh-chua',
    imageAlt: 'Canh măng',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
];

export const HERO_DIRECTION = {
  eyebrow: 'MÂM NHÀ',
  headline: 'Ăn ngon khỏi nghĩ, gom đủ vị nhà.',
  description: 'Nhiều bếp góp vị, một Mâm kết nối - Trưa nay ăn cơm nhà!',
  primaryCta: 'Khám phá thực đơn',
  secondaryCta: 'Xem các căn bếp',
  rationale:
    'Kết hợp thông điệp cốt lõi từ Copywriting - Quin với cấu trúc Marketplace-Discovery để người dùng nhận ra ngay mô hình sàn nhiều bếp thay vì một quán ăn đơn lẻ.',
};

// Big idea, key message and the meanings of MÂM: word for word from the team's final content.
export const BRAND_STORY = {
  eyebrow: 'Câu chuyện thương hiệu',
  bigIdea: 'Đơn giản hóa chuyện ăn uống, giữ trọn trải nghiệm cơm nhà.',
  keyMessage: ['Ăn ngon khỏi nghĩ, gom đủ vị nhà.', 'Bữa ăn tiện lợi, MÂM NHÀ chẳng vơi.'],
  body: 'MÂM NHÀ không tự đứng bếp nấu mọi món ăn. Nền tảng kết nối nhiều gian bếp cơm nhà có hương vị riêng với người đi làm bận rộn. Nhờ vậy, mỗi bữa trưa vừa quen thuộc như cơm gia đình, vừa đa dạng lựa chọn mà không mất công tìm kiếm.',
  meanings: [
    {
      title: 'Nhiều bếp, một nền tảng.',
      text: 'Mỗi nhà bán là một căn bếp với phong cách nấu ăn riêng. MÂM tập hợp nhiều nhà bán và thực đơn trên cùng một nền tảng, mang đến đa dạng lựa chọn cho bạn.',
    },
    {
      title: 'Nhiều món, nhiều vị.',
      text: 'Một chiếc mâm có thể có nhiều món ăn, cũng như MÂM mang đến nhiều khẩu vị, mức giá và phong cách cơm khác nhau.',
    },
    {
      title: 'Sẻ chia, gần gũi.',
      text: 'Mâm cơm không chỉ là nơi hội tụ món ăn mà còn là biểu tượng của sự sẻ chia, gần gũi. MÂM mong muốn kết nối người bán và người ăn qua những bữa cơm thân thuộc.',
    },
    {
      title: 'Măm măm.',
      text: 'MÂM cũng gần đồng âm với “măm măm” mỗi khi ăn.',
    },
  ],
};

export const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    title: 'Khám phá món hoặc ghé từng căn bếp',
    description:
      'Tìm theo tên món, nhóm Mâm Kho / Chiên / Rau-Chay / Canh hoặc lọc trực tiếp theo từng căn bếp để xem phong cách nấu riêng.',
  },
  {
    step: '02',
    title: 'Dọn một mâm gọn từ một căn bếp',
    description:
      'Mỗi giỏ hàng giữ trọn món từ một căn bếp duy nhất. Nếu bạn chọn món từ bếp khác, hệ thống sẽ hỏi xác nhận rõ ràng trước khi thay đổi.',
  },
  {
    step: '03',
    title: 'Xác nhận đơn trong vài bước',
    description:
      'Kiểm tra lại món và ghi chú, để lại tên, số điện thoại và địa chỉ, bếp sẽ gọi xác nhận.',
  },
];

export const TRUST_DISCLOSURES = [
  {
    title: 'Minh bạch nguồn bếp trên từng món',
    description:
      'Mọi thẻ món luôn hiển thị tên căn bếp cung cấp và liên kết trực tiếp về hồ sơ của căn bếp đó.',
  },
  {
    title: 'Giá rõ ràng trên từng món',
    description:
      'Giá món hiển thị ngay trên thẻ, không phụ thu ẩn.',
  },
  {
    title: 'Phí giao báo trước khi nhận món',
    description:
      'Bếp báo phí giao khi gọi xác nhận đơn, bạn thanh toán khi nhận món.',
  },
];

export const money = (value) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(value);

export const getKitchen = (id) => kitchens.find((item) => item.id === id) ?? null;
export const WEEK_DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'];
/** A weekly combo is at least this many lunches, picked from Thứ 2 – Thứ 7 (some buyers work Saturdays). */
export const COMBO_MIN_DAYS = 3;
export const COMBO_DEFAULT_DAYS = [0, 1, 2, 3, 4, 5]; // the whole week, Thứ 2 – Thứ 7
export const NOTE_PRESETS = ['Ít cay', 'Cay nhiều', 'Không cay', 'Ít cơm', 'Không hành', 'Không ngò', 'Tách nước sốt'];

/** Paid extras per portion (report: "Tùy chọn thêm"). Taste presets above are free; these change the price. */
export const ADD_ONS = [
  { id: 'them-com', label: 'Thêm cơm', priceVnd: 5000 },
  { id: 'them-trung', label: 'Thêm trứng', priceVnd: 7000 },
  { id: 'them-rau', label: 'Thêm rau', priceVnd: 8000 },
];
/** Known add-on ids only, in list order, so the same choice always gives the same cart line. */
export const cleanAddOns = (ids) => ADD_ONS.filter((a) => Array.isArray(ids) && ids.includes(a.id)).map((a) => a.id);
export const addOnsVnd = (ids) => ADD_ONS.reduce((sum, a) => sum + (ids?.includes(a.id) ? a.priceVnd : 0), 0);
export const addOnsLabel = (ids) => ADD_ONS.filter((a) => ids?.includes(a.id)).map((a) => a.label).join(', ');
/** A cart line is one dish with one set of add-ons: same dish, other add-ons = another line. */
export const lineKey = (item) => [item.productId, ...(item.addOns ?? [])].join('+');

// Weekly lunch menus (Mon–Sat), built like the team report: each day the buyer picks one of three mains;
// the vegetable and the soup are set by the kitchen for that day.
const COMBO_MENUS = {
  'bep-nang': { mealVnd: 65000, days: [
    [['Cá kho tiêu', 'Thịt kho trứng', 'Đậu hũ kho nấm'], 'Rau luộc', 'Canh chua rau củ'],
    [['Cá lóc chiên sả', 'Gà kho gừng', 'Đậu hũ chiên sả'], 'Rau muống xào tỏi', 'Canh bí đao'],
    [['Cá kho tộ', 'Thịt rim nước mắm', 'Nấm kho tiêu'], 'Cải thìa xào nấm', 'Canh chua cá'],
    [['Tôm rim', 'Sườn ram', 'Đậu hũ sốt cà'], 'Bắp cải xào', 'Canh rau ngót'],
    [['Cá kho tiêu', 'Gà rô ti', 'Nấm kho'], 'Rau theo mùa', 'Canh bí đỏ'],
    [['Gà kho gừng', 'Cá lóc kho tộ', 'Đậu hũ sốt nấm'], 'Rau luộc', 'Canh chua cá'],
  ] },
  'bep-xanh': { mealVnd: 59000, days: [
    [['Đậu hũ sốt cà chua', 'Nấm kho tiêu', 'Cà tím kho'], 'Cải thìa luộc', 'Canh bí đỏ chay'],
    [['Đậu hũ kho tiêu', 'Nấm xào rau củ', 'Đậu hũ chiên sả'], 'Bắp cải xào', 'Canh rong biển đậu hũ non'],
    [['Nấm rim tương', 'Đậu hũ sốt nấm', 'Rau củ kho'], 'Rau muống luộc', 'Canh bầu chay'],
    [['Đậu hũ kho nấm', 'Nấm xào sả', 'Cà tím sốt nấm'], 'Đậu que xào', 'Canh rau ngót chay'],
    [['Nấm kho gừng', 'Đậu hũ rim mè', 'Đậu hũ sốt rau củ'], 'Rau củ luộc', 'Canh cải xanh chay'],
    [['Nấm kho tiêu', 'Đậu hũ sốt cà chua', 'Cà tím kho'], 'Rau muống luộc', 'Canh bí đỏ chay'],
  ] },
  'bep-pho': { mealVnd: 62000, days: [
    [['Gà rim gừng', 'Chả trứng hấp thịt bằm', 'Đậu hũ sốt cà'], 'Rau luộc', 'Canh bí đao'],
    [['Thịt kho trứng', 'Cá chiên', 'Đậu hũ chiên sả'], 'Rau muống xào', 'Canh rau củ'],
    [['Thịt rim', 'Bò xào rau củ', 'Nấm kho tiêu'], 'Cải luộc', 'Canh chua'],
    [['Cá kho tộ', 'Gà rô ti', 'Đậu hũ sốt cà'], 'Bắp cải xào', 'Canh rau ngót'],
    [['Gà rim gừng', 'Trứng hấp', 'Nấm kho'], 'Rau theo mùa', 'Canh bí đỏ'],
    [['Thịt kho trứng', 'Gà rim gừng', 'Đậu hũ sốt cà'], 'Rau luộc', 'Canh chua'],
  ] },
  'bep-ma-nau': { mealVnd: 69000, days: [
    [['Thịt kho trứng', 'Cá kho', 'Đậu hũ kho nấm'], 'Rau luộc chấm kho quẹt', 'Canh bí xanh'],
    [['Sườn non ram mặn ngọt', 'Cá thác lác chiên', 'Đậu hũ chiên giòn'], 'Cải thìa xào', 'Canh bí đỏ'],
    [['Gà kho gừng', 'Cá kho tiêu', 'Đậu hũ sốt cà'], 'Rau muống xào tỏi', 'Canh chua'],
    [['Tôm rim', 'Thịt kho trứng', 'Nấm kho tiêu'], 'Bông cải xào', 'Canh rau ngót'],
    [['Cá kho tộ', 'Sườn ram', 'Đậu hũ sốt nấm'], 'Rau củ luộc', 'Canh khổ qua'],
    [['Thịt kho trứng', 'Sườn ram', 'Đậu hũ kho nấm'], 'Rau luộc chấm kho quẹt', 'Canh bí xanh'],
  ] },
  'bep-hue': { mealVnd: 75000, days: [
    [['Cá kho tộ sả ớt', 'Gà kho rô ti', 'Đậu hũ kho lá quế'], 'Rau muống xào tỏi', 'Canh măng'],
    [['Tôm rim ba rọi', 'Cá chiên', 'Đậu hũ sốt me'], 'Cải thìa xào nấm', 'Canh chua cá'],
    [['Bò kho', 'Gà kho rô ti', 'Đậu hũ kho lá quế'], 'Rau luộc kho quẹt', 'Canh khế nấu hến'],
    [['Cá kho tộ sả ớt', 'Thịt heo ram', 'Đậu hũ sốt sả'], 'Rau muống xào tỏi', 'Canh bầu nấu tôm'],
    [['Cá lóc chiên', 'Tôm rim ba rọi', 'Đậu hũ sốt me'], 'Rau củ luộc', 'Canh chua cá'],
    [['Cá kho tộ sả ớt', 'Thịt heo ram', 'Đậu hũ kho lá quế'], 'Rau muống xào tỏi', 'Canh chua cá'],
  ] },
};

/**
 * Single-meal price of one main: the kitchen's meal price, +10.000 ₫ for prawn or beef, -8.000 ₫ for tofu or
 * mushroom plates (Bếp Xanh is all vegetarian, so it keeps its base price).
 */
const mainPrice = (kitchenId, mealVnd, main) => {
  if (/tôm|bò/i.test(main)) return mealVnd + 10000;
  return kitchenId !== 'bep-xanh' && /đậu hũ|nấm|cà tím|rau củ/i.test(main) ? mealVnd - 8000 : mealVnd;
};

/** Price of lunches whose single meals add up to `totalVnd`: 10% off, to the nearest 1.000 ₫. */
export const comboPrice = (totalVnd) => Math.round((totalVnd * 0.9) / 1000) * 1000;

/** Single-meal total of the chosen days with the picked main (index 0-2) of each, before the 10% off. */
export const comboTotal = (combo, chosen, picks) => chosen.reduce((sum, i) => sum + combo.days[i].prices[picks[i] ?? 0], 0);

/**
 * One weekly combo per kitchen: lunch Mon–Sat, one meal a day (a main of the buyer's choice + vegetable + soup),
 * 10% off six single meals. Cart-compatible (id, kitchenId, name, priceVnd, isAvailable); the chosen mains
 * travel in the cart line's note.
 */
export const weeklyCombos = kitchens.map((kitchen) => {
  const menu = COMBO_MENUS[kitchen.id];
  const days = WEEK_DAYS.map((label, i) => {
    const [mains, side, soup] = menu.days[i];
    return { label, mains, prices: mains.map((m) => mainPrice(kitchen.id, menu.mealVnd, m)), side, soup };
  });
  const combo = { days };
  const fullPrice = comboTotal(combo, COMBO_DEFAULT_DAYS, []);
  return {
    id: `combo-tuan-${kitchen.id}`,
    kitchenId: kitchen.id,
    name: `Combo tuần ${kitchen.name}`,
    days,
    mealVnd: menu.mealVnd,
    fullPriceVnd: fullPrice,
    priceVnd: comboPrice(fullPrice),
    isAvailable: true,
    photoId: products.find((p) => p.kitchenId === kitchen.id && p.isAvailable).id,
  };
});

/** Cart note for a combo: the main picked for each chosen day, e.g. "Thứ 2: Cá kho tiêu; Thứ 3: …". */
export const comboNote = (combo, picks, chosen = COMBO_DEFAULT_DAYS) =>
  chosen.map((i) => `${combo.days[i].label}: ${combo.days[i].mains[picks[i]] ?? combo.days[i].mains[0]}`).join('; ');

const BUILT_IN_PRODUCTS = products.slice();

/**
 * Menus saved in Kênh người bán ({ [kitchenId]: dishes }) replace that kitchen's built-in dishes in `products`,
 * so dishes a seller adds, edits, photographs or switches off show on the buyer side too.
 * Mutates `products` in place: every page reads it on render.
 */
export function applySellerMenus(menus) {
  const next = kitchens.flatMap((k) =>
    Array.isArray(menus[k.id])
      ? menus[k.id].map((d) => ({
          slug: d.id,
          description: '',
          tags: [],
          motif: 'dish',
          imageAlt: d.name,
          sourceType: 'demo',
          demoDisclosure: '',
          ...d,
          kitchenId: k.id,
          isAvailable: d.isAvailable !== false,
        }))
      : BUILT_IN_PRODUCTS.filter((p) => p.kitchenId === k.id)
  );
  products.splice(0, products.length, ...next);
}

/**
 * Cart id of a combo: chosen days (0 = Thứ 2 … 5 = Thứ 7) and the main picked on each, e.g.
 * `combo-tuan-bep-nang~01245~01020` is Thứ 2, 3, 5, 6, 7 with mains 0, 1, 0, 2, 0. The picks are in the id because they set the price.
 */
export const comboVariantId = (combo, chosen, picks) => {
  const days = [...chosen].sort();
  return `${combo.id}~${days.join('')}~${days.map((d) => picks[d] ?? 0).join('')}`;
};

/** The combo as bought: only the chosen days, priced for that many lunches. Null when the id is not a valid choice. */
function comboVariant(id) {
  const [baseId, code = COMBO_DEFAULT_DAYS.join(''), pcode = '0'.repeat(code.length)] = id.split('~');
  const base = weeklyCombos.find((item) => item.id === baseId);
  const chosen = [...code].map(Number);
  const valid = chosen.length >= COMBO_MIN_DAYS && chosen.every((d, i) => d >= 0 && d < WEEK_DAYS.length && (i === 0 || d > chosen[i - 1]));
  if (!base || !valid || !/^[0-2]+$/.test(pcode) || pcode.length !== chosen.length) return null;
  const picks = [];
  chosen.forEach((d, i) => (picks[d] = Number(pcode[i])));
  const full = comboTotal(base, chosen, picks);
  return {
    ...base,
    id: `${base.id}~${code}~${pcode}`,
    comboId: base.id,
    days: chosen.map((d) => base.days[d]),
    name: `${base.name} · ${chosen.length} bữa`,
    priceVnd: comboPrice(full),
    fullPriceVnd: full,
  };
}

export const getProduct = (id) =>
  products.find((item) => item.id === id) ?? (typeof id === 'string' ? comboVariant(id) : null);
export const getCategory = (id) => categories.find((item) => item.id === id) ?? null;
export const getProductsForKitchen = (id) => products.filter((item) => item.kitchenId === id);
export const getProductsForCategory = (id) =>
  id === 'all' ? products : products.filter((item) => item.categoryId === id);

export const PAYMENT_METHODS = [
  { id: 'cash', label: 'Tiền mặt khi nhận món', hint: 'Trả shipper khi nhận mâm.' },
  { id: 'bank', label: 'Chuyển khoản ngân hàng', hint: 'Bếp gửi số tài khoản khi gọi xác nhận đơn. Chuyển sau khi bếp nhận đơn.' },
  { id: 'wallet', label: 'Ví MoMo / ZaloPay', hint: 'Bếp gửi mã QR qua Zalo khi gọi xác nhận đơn.' },
];

export const VOUCHERS = [
  { code: 'MAMNHA10', label: 'Giảm 10%, tối đa 30.000 ₫', minVnd: 0, rate: 0.1, maxVnd: 30000 },
  { code: 'COMTRUA20', label: 'Giảm 20.000 ₫ cho đơn từ 120.000 ₫', minVnd: 120000, flatVnd: 20000 },
  { code: 'NHOM15', label: 'Đơn nhóm từ 5 người: giảm 15%, tối đa 60.000 ₫', minVnd: 0, minGroup: 5, rate: 0.15, maxVnd: 60000 },
];

/** Customer-facing line for a voucher, e.g. "Giảm 10%, tối đa 30.000 ₫ cho đơn từ 100.000 ₫". */
export const voucherLabel = ({ rate, maxVnd, flatVnd, minVnd }) =>
  (flatVnd ? `Giảm ${money(flatVnd)}` : `Giảm ${Math.round(rate * 100)}%, tối đa ${money(maxVnd)}`) +
  (minVnd ? ` cho đơn từ ${money(minVnd)}` : '');

// Vouchers made on /quan-tri and the codes it stopped. VOUCHERS is rebuilt in place so every page reads the same list.
const VOUCHER_KEY = 'mam-nha-vouchers-v1';
const BUILT_IN_VOUCHERS = VOUCHERS.slice();
const isInt = (n, min, max) => Number.isInteger(n) && n >= min && n <= max;
export const validVoucher = (v) =>
  Boolean(v) && /^[A-Z0-9]{4,12}$/.test(v.code) && isInt(v.minVnd, 0, 1000000) &&
  (v.flatVnd ? isInt(v.flatVnd, 1000, 200000) : v.rate > 0 && v.rate <= 0.5 && isInt(v.maxVnd, 1000, 200000));

export function readVoucherStore() {
  try {
    const raw = JSON.parse(localStorage.getItem(VOUCHER_KEY));
    return {
      added: Array.isArray(raw?.added) ? raw.added.filter(validVoucher).map((v) => ({ ...v, label: voucherLabel(v) })) : [],
      off: Array.isArray(raw?.off) ? raw.off.filter((c) => typeof c === 'string') : [],
    };
  } catch {
    // no storage or unreadable: only the built-in vouchers, all running
    return { added: [], off: [] };
  }
}

function applyVouchers({ added, off }) {
  VOUCHERS.splice(0, VOUCHERS.length, ...[...BUILT_IN_VOUCHERS, ...added].map((v) => ({ ...v, off: off.includes(v.code) })));
}

/** Saves and applies; false when the browser refused to store it. */
export function saveVoucherStore(store) {
  try {
    localStorage.setItem(VOUCHER_KEY, JSON.stringify(store));
  } catch {
    return false;
  }
  applyVouchers(store);
  return true;
}

applyVouchers(readVoucherStore());

/** Vouchers a customer can pick: the ones admin has not stopped. */
export const liveVouchers = () => VOUCHERS.filter((v) => !v.off);

/** Why a voucher cannot be used, or '' when it can. */
export const voucherBlocker = (voucher, subtotal, groupSize) => {
  if (subtotal < voucher.minVnd) return `Cần thêm ${money(voucher.minVnd - subtotal)}`;
  if (voucher.minGroup && groupSize < voucher.minGroup) return `Chỉ cho đơn nhóm từ ${voucher.minGroup} người`;
  return '';
};

export const voucherDiscount = (voucher, subtotal, groupSize) => {
  if (!voucher || voucherBlocker(voucher, subtotal, groupSize)) return 0;
  if (voucher.flatVnd) return Math.min(voucher.flatVnd, subtotal);
  return Math.min(Math.round((subtotal * voucher.rate) / 1000) * 1000, voucher.maxVnd);
};

/** Mâm Xu: earn 1% of what you pay, spend 1 xu = 1 ₫, at most half of the order. */
export const XU_EARN_RATE = 0.01;
export const XU_WELCOME = 10000;
export const xuEarned = (paidVnd) => Math.floor(paidVnd * XU_EARN_RATE);
export const xuUsable = (balance, afterVoucher) => Math.min(balance, Math.floor(afterVoucher / 2));

export const SEED_REVIEWS = [
  { productId: 'ca-kho', author: 'Minh Thư', rating: 5, text: 'Cá kho vừa vị, tiêu thơm mà không gắt. Cơm trưa văn phòng như vậy là ổn.', date: '02/12/2026' },
  { productId: 'ca-kho', author: 'Quốc Bảo', rating: 4, text: 'Ngon, giao đúng giờ. Mong bếp cho thêm chút nước kho.', date: '28/11/2026' },
  { productId: 'ca-kho', author: 'Hải Yến', rating: 5, text: 'Cá thấm, nước kho sệt vừa, ăn hết chén cơm lúc nào không hay.', date: '09/12/2026' },
  { productId: 'canh-chua', author: 'Lan Anh', rating: 5, text: 'Canh chua chua thanh, nhiều rau. Gọi lần thứ ba rồi.', date: '05/12/2026' },
  { productId: 'canh-chua', author: 'Đức Huy', rating: 4, text: 'Nước canh ngọt rau, hơi ít thơm, lần sau chắc xin thêm.', date: '01/12/2026' },
  { productId: 'canh-chua', author: 'Thu Trang', rating: 5, text: 'Đi kèm cá kho của bếp là đúng bài, cả phòng khen.', date: '08/12/2026' },
  { productId: 'cai-thia-nam', author: 'Ngọc Hân', rating: 4, text: 'Cải giòn, nấm thơm. Món rau ăn trưa nhẹ bụng.', date: '04/12/2026' },
  { productId: 'cai-thia-nam', author: 'Tuấn Kiệt', rating: 4, text: 'Xào vừa lửa, không bị nhiều dầu.', date: '29/11/2026' },
  { productId: 'dau-hu', author: 'Phương Linh', rating: 5, text: 'Sốt cà chua đậm, đậu hũ mềm. Món chay mà ăn không thấy thiếu gì.', date: '06/12/2026' },
  { productId: 'dau-hu', author: 'Gia Bảo', rating: 4, text: 'Ngon, phần hơi ít với người ăn khỏe như mình.', date: '30/11/2026' },
  { productId: 'dau-hu', author: 'Mai Chi', rating: 5, text: 'Đặt cho cả nhóm ăn chay thứ Hai, ai cũng thích.', date: '09/12/2026' },
  { productId: 'rau-xao', author: 'Khánh Vy', rating: 4, text: 'Rau xanh, tỏi phi thơm. Tiếc là hay hết sớm.', date: '27/11/2026' },
  { productId: 'nam-kho-tieu', author: 'Minh Quân', rating: 4, text: 'Đậu hũ kho tiêu cay nhẹ, hợp cơm trắng.', date: '03/12/2026' },
  { productId: 'nam-kho-tieu', author: 'Thanh Hà', rating: 3, text: 'Vị ổn nhưng hơi mặn so với mình.', date: '26/11/2026' },
  { productId: 'canh-rong-bien', author: 'Bảo Ngọc', rating: 5, text: 'Canh thanh, đậu hũ non mềm. Trưa nóng ăn rất dễ chịu.', date: '07/12/2026' },
  { productId: 'canh-rong-bien', author: 'Hoàng Nam', rating: 5, text: 'Nước dùng trong và ngọt, không bị bột ngọt.', date: '02/12/2026' },
  { productId: 'ga-rim', author: 'Diễm My', rating: 5, text: 'Gà rim gừng thơm, thịt săn mà không khô.', date: '08/12/2026' },
  { productId: 'ga-rim', author: 'Văn Toàn', rating: 4, text: 'Ngon, mong bếp cho thêm ít nước rim để chan cơm.', date: '01/12/2026' },
  { productId: 'canh-bi', author: 'Thảo Nhi', rating: 4, text: 'Canh bí ngọt, nấu kỹ, ăn kèm món rim rất hợp.', date: '05/12/2026' },
  { productId: 'canh-bi', author: 'Quang Vinh', rating: 4, text: 'Giao tới vẫn còn ấm, phần vừa đủ một người.', date: '28/11/2026' },
  { productId: 'canh-bi', author: 'Kim Ngân', rating: 3, text: 'Hơi nhạt với mình, nêm thêm chút nước mắm là ổn.', date: '25/11/2026' },
  { productId: 'cha-trung-hap', author: 'Anh Thư', rating: 5, text: 'Chả trứng mềm, béo vừa, y như mẹ hấp ở nhà.', date: '09/12/2026' },
  { productId: 'cha-trung-hap', author: 'Trọng Nghĩa', rating: 5, text: 'Món này đặt lại nhiều nhất trong tuần của mình.', date: '04/12/2026' },
  { productId: 'cha-trung-hap', author: 'Yến Nhi', rating: 4, text: 'Ngon, giá hợp lý cho bữa trưa văn phòng.', date: '27/11/2026' },
  { productId: 'thit-kho-trung', author: 'Hồng Nhung', rating: 5, text: 'Thịt mềm, trứng thấm màu nước dừa. Đúng vị cơm nhà.', date: '10/12/2026' },
  { productId: 'thit-kho-trung', author: 'Đăng Khoa', rating: 5, text: 'Ba rọi nạc mỡ vừa phải, không ngấy.', date: '06/12/2026' },
  { productId: 'thit-kho-trung', author: 'Tường Vi', rating: 5, text: 'Nhớ nhà thì gọi món này của Bếp Má Nấu.', date: '02/12/2026' },
  { productId: 'thit-kho-trung', author: 'Thành Đạt', rating: 4, text: 'Ngon, chỉ mong có thêm một quả trứng.', date: '29/11/2026' },
  { productId: 'suon-ram-man', author: 'Cẩm Tú', rating: 4, text: 'Sườn ram mặn ngọt vừa miệng, thịt dễ róc.', date: '07/12/2026' },
  { productId: 'suon-ram-man', author: 'Minh Khang', rating: 5, text: 'Cả nhà mình đều thích, đặt thêm cho buổi tối.', date: '03/12/2026' },
  { productId: 'rau-luoc-kho-quet', author: 'Ngọc Ánh', rating: 4, text: 'Kho quẹt đậm đà, rau luộc vừa tới.', date: '05/12/2026' },
  { productId: 'rau-luoc-kho-quet', author: 'Hữu Phước', rating: 3, text: 'Kho quẹt ngon nhưng rau hơi ít loại.', date: '28/11/2026' },
  { productId: 'ca-loc-kho-to-hue', author: 'Thùy Dung', rating: 5, text: 'Cá lóc kho tộ thơm sả, cay nhẹ kiểu Huế.', date: '08/12/2026' },
  { productId: 'ca-loc-kho-to-hue', author: 'Bá Long', rating: 4, text: 'Đậm vị, ăn với cơm nóng là hết sạch.', date: '30/11/2026' },
  { productId: 'tom-rim-thit', author: 'Phương Thảo', rating: 5, text: 'Tôm rim ba rọi đậm đà, mong bếp mở bán lại sớm.', date: '24/11/2026' },
  { productId: 'canh-rau-tap-tang', author: 'Hà Vy', rating: 4, text: 'Canh măng thanh, măng giòn và không bị hăng.', date: '06/12/2026' },
];
