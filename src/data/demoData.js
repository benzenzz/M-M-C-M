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
 *   story: string,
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

export const DEMO_BADGE_TEXT = 'Dữ liệu minh họa';
export const DEMO_DELIVERY_FEE_TEXT = 'Chưa xác định trong bản demo';

/** @type {{ id: string, label: string, shortDesc: string, accent: AccentTone }[]} */
export const categories = [
  { id: 'all', label: 'Tất cả', shortDesc: 'Toàn bộ các món minh họa từ nhiều căn bếp.' },
  { id: 'mon-kho', label: 'Mâm Kho', shortDesc: 'Các món kho đậm vị, ăn kèm cơm nóng.' },
  { id: 'mon-chien', label: 'Mâm Chiên & Rim', shortDesc: 'Món rim gừng, sườn ram, chả trứng thơm bùi.' },
  { id: 'mon-rau', label: 'Mâm Rau & Chay', shortDesc: 'Đậu hũ, nấm và rau xanh thanh nhẹ hằng ngày.' },
  { id: 'mon-canh', label: 'Mâm Canh', shortDesc: 'Canh chua, canh bí và canh rau nấu ngọt.' },
];

/** @type {Kitchen[]} */
export const kitchens = [
  {
    id: 'bep-nang-demo',
    name: 'Bếp Nắng',
    slug: 'bep-nang-demo',
    cuisineStyle: 'Cơm nhà miền Nam dịu vị',
    areaLabel: 'Khu vực minh họa · TP. HCM',
    summary: 'Những món cơm nhà dịu vị, chú trọng món kho truyền thống và canh chua rau củ.',
    story:
      'Trong bộ dữ liệu minh họa, Bếp Nắng đại diện cho phong cách nấu ăn gia đình miền Nam: nêm nếm hài hòa, ưu tiên cá kho tiêu, thịt kho và canh nấu trong ngày cho bữa trưa thong thả.',
    categories: ['mon-kho', 'mon-canh', 'mon-rau'],
    accent: 'terracotta',
    motif: 'kitchen-nang',
    imageAlt: 'Minh họa gian bếp Bếp Nắng với mâm cơm món kho và canh (chưa có ảnh chụp thật)',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-xanh-demo',
    name: 'Bếp Xanh',
    slug: 'bep-xanh-demo',
    cuisineStyle: 'Mâm rau, đậu & món chay gia đình',
    areaLabel: 'Khu vực minh họa · TP. HCM',
    summary: 'Thực đơn minh họa thiên về đậu hũ, nấm, rau theo mùa và món canh thanh đạm.',
    story:
      'Bếp Xanh minh họa lựa chọn dành cho những ngày cần một bữa cơm nhẹ bụng nhiều rau củ. Các món được phối hợp để ăn chay hoặc xen kẽ trong tuần đều gọn gàng và dễ chọn.',
    categories: ['mon-rau', 'mon-canh', 'mon-chien'],
    accent: 'green',
    motif: 'kitchen-xanh',
    imageAlt: 'Minh họa gian bếp Bếp Xanh với mâm rau củ và đậu hũ (chưa có ảnh chụp thật)',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-pho-demo',
    name: 'Bếp Phố',
    slug: 'bep-pho-demo',
    cuisineStyle: 'Cơm phần thành thị gọn gàng',
    areaLabel: 'Khu vực minh họa · TP. HCM',
    summary: 'Các món mặn rim, chả trứng và canh rau được dọn gọn cho nhịp làm việc văn phòng.',
    story:
      'Bếp Phố minh họa mô hình căn bếp phục vụ dân công sở bận rộn: món ăn quen thuộc, dễ chọn nhanh theo khẩu phần cá nhân, có thể kết hợp món chính với một phần canh nóng.',
    categories: ['mon-chien', 'mon-canh', 'mon-kho'],
    accent: 'yellow',
    motif: 'kitchen-pho',
    imageAlt: 'Minh họa gian bếp Bếp Phố với món rim và canh nóng (chưa có ảnh chụp thật)',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-ma-nau-demo',
    name: 'Bếp Má Nấu',
    slug: 'bep-ma-nau-demo',
    cuisineStyle: 'Cơm gia đình vị quê',
    areaLabel: 'Khu vực minh họa · TP. HCM',
    summary: 'Gợi nhớ bữa cơm nhà giản dị với thịt kho trứng, sườn ram và rau luộc kho quẹt.',
    story:
      'Lấy cảm hứng từ nội dung phác thảo của nhóm MÂM NHÀ, Bếp Má Nấu minh họa một gian bếp chuyên các món cơm gia đình thân quen, giữ vị đậm đà không cầu kỳ.',
    categories: ['mon-kho', 'mon-chien', 'mon-rau'],
    accent: 'brown',
    motif: 'kitchen-ma-nau',
    imageAlt: 'Minh họa gian bếp Bếp Má Nấu với nồi kho và chén cơm (chưa có ảnh chụp thật)',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-hue-demo',
    name: 'Bếp Quê Xứ Huế',
    slug: 'bep-hue-demo',
    cuisineStyle: 'Cơm nhà miền Trung đậm gia vị',
    areaLabel: 'Khu vực minh họa · TP. HCM',
    summary: 'Thực đơn minh họa kết hợp món kho rim thơm sả ớt nhẹ và canh chua thanh.',
    story:
      'Bếp Quê Xứ Huế minh họa sắc thái ẩm thực miền Trung trên sàn MÂM NHÀ, mang lại lựa chọn đậm đà hơn cho người muốn đổi vị giữa tuần.',
    categories: ['mon-kho', 'mon-chien', 'mon-canh'],
    accent: 'terracotta',
    motif: 'kitchen-hue',
    imageAlt: 'Minh họa gian bếp Bếp Quê Xứ Huế với món rim đậm vị (chưa có ảnh chụp thật)',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
];

/** @type {Product[]} */
export const products = [
  {
    id: 'ca-kho-demo',
    kitchenId: 'bep-nang-demo',
    categoryId: 'mon-kho',
    name: 'Cá kho tiêu',
    slug: 'ca-kho-demo',
    description: 'Phần cá kho tiêu thơm nhẹ dùng kèm cơm nóng. Mô tả và giá chỉ mang tính minh họa.',
    priceVnd: 54000,
    isAvailable: true,
    tags: ['Món chính', 'Vị đậm vừa'],
    motif: 'ca-kho',
    imageAlt: 'Ảnh minh họa loại món Cá kho tiêu (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-chua-demo',
    kitchenId: 'bep-nang-demo',
    categoryId: 'mon-canh',
    name: 'Canh chua rau củ',
    slug: 'canh-chua-demo',
    description: 'Canh nấu vị chua thanh cùng rau củ quen thuộc trong bộ thực đơn minh họa.',
    priceVnd: 32000,
    isAvailable: true,
    tags: ['Canh nóng', 'Thanh vị'],
    motif: 'canh-chua',
    imageAlt: 'Ảnh minh họa loại món Canh chua rau củ (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'cai-thia-nam-demo',
    kitchenId: 'bep-nang-demo',
    categoryId: 'mon-rau',
    name: 'Cải thìa xào nấm đông cô',
    slug: 'cai-thia-nam-demo',
    description: 'Phần rau xanh kèm nấm dùng bổ sung chất xơ cho mâm cơm trưa minh họa.',
    priceVnd: 31000,
    isAvailable: true,
    tags: ['Rau xanh', 'Ăn kèm'],
    motif: 'rau-xao',
    imageAlt: 'Ảnh minh họa loại món Cải thìa xào nấm đông cô (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'dau-hu-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-rau',
    name: 'Đậu hũ sốt cà chua',
    slug: 'dau-hu-demo',
    description: 'Đậu hũ chiên vàng rim trong sốt cà chua, hành lá, minh họa cho nhóm món chay gia đình.',
    priceVnd: 48000,
    isAvailable: true,
    tags: ['Thuần chay minh họa', 'Món chính'],
    motif: 'dau-hu',
    imageAlt: 'Ảnh minh họa loại món Đậu hũ sốt cà chua (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'rau-xao-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-rau',
    name: 'Rau theo mùa xào tỏi',
    slug: 'rau-xao-demo',
    description: 'Món rau xanh xào tỏi dùng minh họa trạng thái món tạm hết trong bản prototype.',
    priceVnd: 29000,
    isAvailable: false,
    tags: ['Rau theo mùa', 'Tạm hết'],
    motif: 'rau-xao',
    imageAlt: 'Ảnh minh họa loại món Rau theo mùa xào tỏi (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'nam-kho-tieu-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-kho',
    name: 'Đậu hũ kho tiêu',
    slug: 'nam-kho-tieu-demo',
    description: 'Đậu hũ kho tiêu đậm đà nhẹ cay, phù hợp ăn cùng cơm trắng trong danh mục minh họa.',
    priceVnd: 46000,
    isAvailable: true,
    tags: ['Món chay', 'Món kho'],
    motif: 'ca-kho',
    imageAlt: 'Ảnh minh họa loại món Đậu hũ kho tiêu (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-rong-bien-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-canh',
    name: 'Canh rong biển đậu hũ non',
    slug: 'canh-rong-bien-demo',
    description: 'Tô canh thanh mát nấu từ rong biển và đậu hũ non trong bộ dữ liệu minh họa.',
    priceVnd: 30000,
    isAvailable: true,
    tags: ['Thanh nhẹ', 'Món chay'],
    motif: 'canh-bi',
    imageAlt: 'Ảnh minh họa loại món Canh rong biển đậu hũ non (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'ga-rim-demo',
    kitchenId: 'bep-pho-demo',
    categoryId: 'mon-chien',
    name: 'Gà rim gừng',
    slug: 'ga-rim-demo',
    description: 'Phần gà rim thơm gừng ấm vị, phù hợp cho bữa trưa công sở trong dữ liệu minh họa.',
    priceVnd: 59000,
    isAvailable: true,
    tags: ['Món chính', 'Thơm gừng'],
    motif: 'ga-rim',
    imageAlt: 'Ảnh minh họa loại món Gà rim gừng (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-bi-demo',
    kitchenId: 'bep-pho-demo',
    categoryId: 'mon-canh',
    name: 'Canh bí đao',
    slug: 'canh-bi-demo',
    description: 'Canh bí đao nấu trong, vị ngọt thanh cho bữa trưa cân bằng trong bản minh họa.',
    priceVnd: 30000,
    isAvailable: true,
    tags: ['Canh nóng', 'Dễ ăn'],
    motif: 'canh-bi',
    imageAlt: 'Ảnh minh họa loại món Canh bí đao (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'cha-trung-hap-demo',
    kitchenId: 'bep-pho-demo',
    categoryId: 'mon-chien',
    name: 'Chả trứng hấp thịt bằm',
    slug: 'cha-trung-hap-demo',
    description: 'Miếng chả trứng vàng mềm quen thuộc của bữa cơm trưa Việt Nam (dữ liệu minh họa).',
    priceVnd: 45000,
    isAvailable: true,
    tags: ['Gọn nhẹ', 'Cơm phần'],
    motif: 'cha-trung',
    imageAlt: 'Ảnh minh họa loại món Chả trứng hấp thịt bằm (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'thit-kho-trung-demo',
    kitchenId: 'bep-ma-nau-demo',
    categoryId: 'mon-kho',
    name: 'Thịt kho trứng',
    slug: 'thit-kho-trung-demo',
    description: 'Món cơm nhà quen thuộc với thịt ba rọi kho mềm và trứng vịt (dữ liệu minh họa).',
    priceVnd: 62000,
    isAvailable: true,
    tags: ['Món đặc trưng', 'Vị gia đình'],
    motif: 'thit-kho',
    imageAlt: 'Ảnh minh họa loại món Thịt kho trứng (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'suon-ram-man-demo',
    kitchenId: 'bep-ma-nau-demo',
    categoryId: 'mon-chien',
    name: 'Sườn non ram mặn ngọt',
    slug: 'suon-ram-man-demo',
    description: 'Sườn non rim vàng vừa vị mặn ngọt, dọn kèm rau củ nhẹ (dữ liệu minh họa).',
    priceVnd: 65000,
    isAvailable: true,
    tags: ['Món chính', 'Đậm vị'],
    motif: 'suon-ram',
    imageAlt: 'Ảnh minh họa loại món Sườn non ram mặn ngọt (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'rau-luoc-kho-quet-demo',
    kitchenId: 'bep-ma-nau-demo',
    categoryId: 'mon-rau',
    name: 'Rau củ luộc chấm kho quẹt',
    slug: 'rau-luoc-kho-quet-demo',
    description: 'Rau củ luộc giữ độ giòn ăn cùng chén kho quẹt minh họa kiểu miền Nam.',
    priceVnd: 35000,
    isAvailable: true,
    tags: ['Rau củ', 'Truyền thống'],
    motif: 'rau-xao',
    imageAlt: 'Ảnh minh họa loại món Rau củ luộc chấm kho quẹt (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'ca-loc-kho-to-hue-demo',
    kitchenId: 'bep-hue-demo',
    categoryId: 'mon-kho',
    name: 'Cá kho tộ sả ớt nhẹ',
    slug: 'ca-loc-kho-to-hue-demo',
    description: 'Cá kho tộ mang hương sả ớt ấm nồng vừa phải trong danh mục minh họa.',
    priceVnd: 58000,
    isAvailable: true,
    tags: ['Vị miền Trung', 'Hơi cay'],
    motif: 'ca-kho',
    imageAlt: 'Ảnh minh họa loại món Cá kho tộ sả ớt nhẹ (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'tom-rim-thit-demo',
    kitchenId: 'bep-hue-demo',
    categoryId: 'mon-chien',
    name: 'Tôm rim ba rọi',
    slug: 'tom-rim-thit-demo',
    description: 'Tôm rim săn cùng thịt ba rọi, hợp ăn với cơm nóng (trạng thái tạm hết minh họa).',
    priceVnd: 64000,
    isAvailable: false,
    tags: ['Món rim', 'Tạm hết'],
    motif: 'ga-rim',
    imageAlt: 'Ảnh minh họa loại món Tôm rim ba rọi (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
  {
    id: 'canh-rau-tap-tang-demo',
    kitchenId: 'bep-hue-demo',
    categoryId: 'mon-canh',
    name: 'Canh măng',
    slug: 'canh-rau-tap-tang-demo',
    description: 'Tô canh măng nấu ngọt, thêm ớt và rau thơm cho bữa cơm trưa (dữ liệu minh họa).',
    priceVnd: 33000,
    isAvailable: true,
    tags: ['Canh nóng', 'Dịu vị'],
    motif: 'canh-chua',
    imageAlt: 'Ảnh minh họa loại món Canh măng (Wikimedia Commons), không phải món của bếp demo',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa',
  },
];

export const HERO_DIRECTION = {
  eyebrow: 'MÂM NHÀ · Bản dựng thử nghiệm',
  headline: 'Ăn ngon khỏi nghĩ, gom đủ vị nhà.',
  description: 'Nhiều bếp góp vị, một Mâm kết nối - Trưa nay ăn cơm nhà!',
  primaryCta: 'Khám phá thực đơn',
  secondaryCta: 'Xem các căn bếp',
  rationale:
    'Kết hợp thông điệp cốt lõi từ Copywriting - Quin với cấu trúc Marketplace-Discovery để người dùng nhận ra ngay mô hình sàn nhiều bếp thay vì một quán ăn đơn lẻ.',
};

export const BRAND_STORY = {
  eyebrow: 'Câu chuyện thương hiệu',
  headline: 'Giữa phố thị vội vàng, có một chiếc mâm luôn đợi bạn về.',
  body: 'MÂM NHÀ không tự đứng bếp nấu mọi món ăn. Nền tảng được hình thành để kết nối nhiều gian bếp cơm nhà có hương vị riêng với người đi làm bận rộn, giúp mỗi bữa trưa vừa quen thuộc như cơm gia đình, vừa đa dạng lựa chọn mà không mất công tìm kiếm rời rạc.',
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
    title: 'Xác nhận đơn minh họa tại trình duyệt',
    description:
      'Kiểm tra lại món và ghi chú, xem trước luồng xác nhận đơn mô phỏng hoàn toàn trên trình duyệt — không thanh toán hay gửi đơn thật.',
  },
];

export const TRUST_DISCLOSURES = [
  {
    title: 'Minh bạch nguồn bếp trên từng món',
    description:
      'Mọi thẻ món luôn hiển thị tên căn bếp cung cấp và liên kết trực tiếp về hồ sơ của căn bếp đó.',
  },
  {
    title: 'Ranh giới dữ liệu minh họa rõ ràng',
    description:
      'Toàn bộ tên bếp mẫu, món ăn, giá tham khảo và hình minh họa đều gắn nhãn Dữ liệu minh họa; không tự ý gán sao đánh giá hay thông tin đối tác thật.',
  },
  {
    title: 'Không tính phí giao hàng giả định',
    description:
      'Phí giao hàng được giữ nguyên là "Chưa xác định trong bản demo" và không thu thông tin thẻ hay thanh toán thật.',
  },
];

export const money = (value) =>
  new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
    maximumFractionDigits: 0,
  }).format(value);

export const getKitchen = (id) => kitchens.find((item) => item.id === id) ?? null;
export const getProduct = (id) => products.find((item) => item.id === id) ?? null;
export const getCategory = (id) => categories.find((item) => item.id === id) ?? null;
export const getProductsForKitchen = (id) => products.filter((item) => item.kitchenId === id);
export const getProductsForCategory = (id) =>
  id === 'all' ? products : products.filter((item) => item.categoryId === id);
