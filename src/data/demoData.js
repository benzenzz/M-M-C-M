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
    id: 'bep-nang-demo',
    name: 'Bếp Nắng',
    slug: 'bep-nang-demo',
    cuisineStyle: 'Cơm nhà miền Nam dịu vị',
    areaLabel: 'Quận 3 · TP. HCM',
    summary: 'Những món cơm nhà dịu vị, chú trọng món kho truyền thống và canh chua rau củ.',
    story:
      'Bếp Nắng nấu theo kiểu cơm nhà miền Nam: nêm nếm hài hòa, ưu tiên cá kho tiêu, thịt kho và canh nấu trong ngày cho bữa trưa thong thả.',
    categories: ['mon-kho', 'mon-canh', 'mon-rau'],
    accent: 'terracotta',
    motif: 'kitchen-nang',
    imageAlt: 'Gian bếp Bếp Nắng với mâm cơm món kho và canh',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-xanh-demo',
    name: 'Bếp Xanh',
    slug: 'bep-xanh-demo',
    cuisineStyle: 'Mâm rau, đậu & món chay gia đình',
    areaLabel: 'Phú Nhuận · TP. HCM',
    summary: 'Thực đơn thiên về đậu hũ, nấm, rau theo mùa và món canh thanh đạm.',
    story:
      'Bếp Xanh dành cho những ngày cần một bữa cơm nhẹ bụng nhiều rau củ. Các món được phối hợp để ăn chay hoặc xen kẽ trong tuần đều gọn gàng và dễ chọn.',
    categories: ['mon-rau', 'mon-canh', 'mon-chien'],
    accent: 'green',
    motif: 'kitchen-xanh',
    imageAlt: 'Gian bếp Bếp Xanh với mâm rau củ và đậu hũ',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-pho-demo',
    name: 'Bếp Phố',
    slug: 'bep-pho-demo',
    cuisineStyle: 'Cơm phần thành thị gọn gàng',
    areaLabel: 'Quận 1 · TP. HCM',
    summary: 'Các món mặn rim, chả trứng và canh rau được dọn gọn cho nhịp làm việc văn phòng.',
    story:
      'Bếp Phố là căn bếp phục vụ dân công sở bận rộn: món ăn quen thuộc, dễ chọn nhanh theo khẩu phần cá nhân, có thể kết hợp món chính với một phần canh nóng.',
    categories: ['mon-chien', 'mon-canh', 'mon-kho'],
    accent: 'yellow',
    motif: 'kitchen-pho',
    imageAlt: 'Gian bếp Bếp Phố với món rim và canh nóng',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-ma-nau-demo',
    name: 'Bếp Má Nấu',
    slug: 'bep-ma-nau-demo',
    cuisineStyle: 'Cơm gia đình vị quê',
    areaLabel: 'Bình Thạnh · TP. HCM',
    summary: 'Gợi nhớ bữa cơm nhà giản dị với thịt kho trứng, sườn ram và rau luộc kho quẹt.',
    story:
      'Bếp Má Nấu là gian bếp chuyên các món cơm gia đình thân quen, giữ vị đậm đà không cầu kỳ.',
    categories: ['mon-kho', 'mon-chien', 'mon-rau'],
    accent: 'brown',
    motif: 'kitchen-ma-nau',
    imageAlt: 'Gian bếp Bếp Má Nấu với nồi kho và chén cơm',
    sourceType: 'demo',
    demoDisclosure: 'Dữ liệu minh họa — chưa đại diện cho đối tác đã xác minh',
  },
  {
    id: 'bep-hue-demo',
    name: 'Bếp Quê Xứ Huế',
    slug: 'bep-hue-demo',
    cuisineStyle: 'Cơm nhà miền Trung đậm gia vị',
    areaLabel: 'Quận 10 · TP. HCM',
    summary: 'Thực đơn kết hợp món kho rim thơm sả ớt nhẹ và canh chua thanh.',
    story:
      'Bếp Quê Xứ Huế mang sắc thái ẩm thực miền Trung lên MÂM NHÀ, mang lại lựa chọn đậm đà hơn cho người muốn đổi vị giữa tuần.',
    categories: ['mon-kho', 'mon-chien', 'mon-canh'],
    accent: 'terracotta',
    motif: 'kitchen-hue',
    imageAlt: 'Gian bếp Bếp Quê Xứ Huế với món rim đậm vị',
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
    id: 'canh-chua-demo',
    kitchenId: 'bep-nang-demo',
    categoryId: 'mon-canh',
    name: 'Canh chua rau củ',
    slug: 'canh-chua-demo',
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
    id: 'cai-thia-nam-demo',
    kitchenId: 'bep-nang-demo',
    categoryId: 'mon-rau',
    name: 'Cải thìa xào nấm đông cô',
    slug: 'cai-thia-nam-demo',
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
    id: 'dau-hu-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-rau',
    name: 'Đậu hũ sốt cà chua',
    slug: 'dau-hu-demo',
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
    id: 'rau-xao-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-rau',
    name: 'Rau theo mùa xào tỏi',
    slug: 'rau-xao-demo',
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
    id: 'nam-kho-tieu-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-kho',
    name: 'Đậu hũ kho tiêu',
    slug: 'nam-kho-tieu-demo',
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
    id: 'canh-rong-bien-demo',
    kitchenId: 'bep-xanh-demo',
    categoryId: 'mon-canh',
    name: 'Canh rong biển đậu hũ non',
    slug: 'canh-rong-bien-demo',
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
    id: 'ga-rim-demo',
    kitchenId: 'bep-pho-demo',
    categoryId: 'mon-chien',
    name: 'Gà rim gừng',
    slug: 'ga-rim-demo',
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
    id: 'canh-bi-demo',
    kitchenId: 'bep-pho-demo',
    categoryId: 'mon-canh',
    name: 'Canh bí đao',
    slug: 'canh-bi-demo',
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
    id: 'cha-trung-hap-demo',
    kitchenId: 'bep-pho-demo',
    categoryId: 'mon-chien',
    name: 'Chả trứng hấp thịt bằm',
    slug: 'cha-trung-hap-demo',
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
    id: 'thit-kho-trung-demo',
    kitchenId: 'bep-ma-nau-demo',
    categoryId: 'mon-kho',
    name: 'Thịt kho trứng',
    slug: 'thit-kho-trung-demo',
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
    id: 'suon-ram-man-demo',
    kitchenId: 'bep-ma-nau-demo',
    categoryId: 'mon-chien',
    name: 'Sườn non ram mặn ngọt',
    slug: 'suon-ram-man-demo',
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
    id: 'rau-luoc-kho-quet-demo',
    kitchenId: 'bep-ma-nau-demo',
    categoryId: 'mon-rau',
    name: 'Rau củ luộc chấm kho quẹt',
    slug: 'rau-luoc-kho-quet-demo',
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
    id: 'ca-loc-kho-to-hue-demo',
    kitchenId: 'bep-hue-demo',
    categoryId: 'mon-kho',
    name: 'Cá kho tộ sả ớt nhẹ',
    slug: 'ca-loc-kho-to-hue-demo',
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
    id: 'tom-rim-thit-demo',
    kitchenId: 'bep-hue-demo',
    categoryId: 'mon-chien',
    name: 'Tôm rim ba rọi',
    slug: 'tom-rim-thit-demo',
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
    id: 'canh-rau-tap-tang-demo',
    kitchenId: 'bep-hue-demo',
    categoryId: 'mon-canh',
    name: 'Canh măng',
    slug: 'canh-rau-tap-tang-demo',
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
export const WEEK_DAYS = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6'];
export const NOTE_PRESETS = ['Ít cay', 'Cay nhiều', 'Không cay', 'Không hành', 'Không ngò', 'Thêm cơm', 'Tách nước sốt'];

/**
 * One weekly combo per kitchen: lunch Mon–Fri, two of the kitchen's available dishes a day, 10% off.
 * A combo is cart-compatible (id, kitchenId, name, priceVnd, isAvailable) so the cart treats it as one line.
 */
export const weeklyCombos = kitchens.map((kitchen) => {
  const dishes = products.filter((p) => p.kitchenId === kitchen.id && p.isAvailable);
  const days = WEEK_DAYS.map((label, i) => ({
    label,
    productIds: [...new Set([dishes[i % dishes.length].id, dishes[(i + 1) % dishes.length].id])],
  }));
  const fullPrice = days.reduce(
    (sum, day) => sum + day.productIds.reduce((s, id) => s + products.find((p) => p.id === id).priceVnd, 0),
    0
  );
  return {
    id: `combo-tuan-${kitchen.id}`,
    kitchenId: kitchen.id,
    name: `Combo tuần ${kitchen.name}`,
    days,
    fullPriceVnd: fullPrice,
    priceVnd: Math.round((fullPrice * 0.9) / 1000) * 1000,
    isAvailable: true,
    photoId: dishes[0].id,
  };
});

export const getProduct = (id) =>
  products.find((item) => item.id === id) ?? weeklyCombos.find((item) => item.id === id) ?? null;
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
  { productId: 'ca-kho-demo', author: 'Minh Thư', rating: 5, text: 'Cá kho vừa vị, tiêu thơm mà không gắt. Cơm trưa văn phòng như vậy là ổn.', date: '02/12/2026' },
  { productId: 'ca-kho-demo', author: 'Quốc Bảo', rating: 4, text: 'Ngon, giao đúng giờ. Mong bếp cho thêm chút nước kho.', date: '28/11/2026' },
  { productId: 'canh-chua-demo', author: 'Lan Anh', rating: 5, text: 'Canh chua chua thanh, nhiều rau. Gọi lần thứ ba rồi.', date: '05/12/2026' },
];
