/** @typedef {{id:string,name:string,summary:string,accent:string,sourceType:'demo'}} Kitchen */
/** @typedef {{id:string,kitchenId:string,categoryId:string,name:string,description:string,priceVnd:number,isAvailable:boolean,sourceType:'demo'}} Product */

/** @type {Kitchen[]} */
export const kitchens = [
  { id: 'bep-nang-demo', name: 'Bếp Nắng', summary: 'Những món cơm nhà dịu vị, dành cho một bữa trưa thong thả hơn.', accent: 'terracotta', sourceType: 'demo' },
  { id: 'bep-xanh-demo', name: 'Bếp Xanh', summary: 'Mâm rau, món đậu và canh thanh nhẹ trong một căn bếp minh họa.', accent: 'green', sourceType: 'demo' },
  { id: 'bep-pho-demo', name: 'Bếp Phố', summary: 'Món Việt quen thuộc được dọn gọn cho nhịp sống thành thị.', accent: 'yellow', sourceType: 'demo' },
];

export const categories = [
  { id: 'all', label: 'Tất cả' },
  { id: 'mon-man', label: 'Món mặn' },
  { id: 'mon-rau', label: 'Rau & chay' },
  { id: 'mon-canh', label: 'Canh' },
];

/** @type {Product[]} */
export const products = [
  { id: 'ca-kho-demo', kitchenId: 'bep-nang-demo', categoryId: 'mon-man', name: 'Cá kho tiêu', description: 'Một phần cá kho thơm tiêu, dùng cùng cơm nóng. Nội dung món là minh họa.', priceVnd: 54000, isAvailable: true, sourceType: 'demo' },
  { id: 'canh-chua-demo', kitchenId: 'bep-nang-demo', categoryId: 'mon-canh', name: 'Canh chua rau củ', description: 'Canh vị chua nhẹ với rau củ theo dữ liệu minh họa.', priceVnd: 32000, isAvailable: true, sourceType: 'demo' },
  { id: 'dau-hu-demo', kitchenId: 'bep-xanh-demo', categoryId: 'mon-rau', name: 'Đậu hũ sốt nấm', description: 'Món đậu hũ và nấm thanh vị. Đây không phải menu xác thực.', priceVnd: 48000, isAvailable: true, sourceType: 'demo' },
  { id: 'rau-xao-demo', kitchenId: 'bep-xanh-demo', categoryId: 'mon-rau', name: 'Rau theo mùa xào tỏi', description: 'Một phần rau xanh có nhãn dữ liệu minh họa.', priceVnd: 29000, isAvailable: false, sourceType: 'demo' },
  { id: 'ga-rim-demo', kitchenId: 'bep-pho-demo', categoryId: 'mon-man', name: 'Gà rim gừng', description: 'Món mặn đậm đà cho mâm cơm trưa minh họa.', priceVnd: 59000, isAvailable: true, sourceType: 'demo' },
  { id: 'canh-bi-demo', kitchenId: 'bep-pho-demo', categoryId: 'mon-canh', name: 'Canh bí đỏ', description: 'Canh bí đỏ ấm vị trong bộ dữ liệu minh họa.', priceVnd: 30000, isAvailable: true, sourceType: 'demo' },
];

export const money = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(value);
export const getKitchen = (id) => kitchens.find((item) => item.id === id) ?? null;
export const getProduct = (id) => products.find((item) => item.id === id) ?? null;
export const getProductsForKitchen = (id) => products.filter((item) => item.kitchenId === id);
