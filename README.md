# MÂM NHÀ — Bản Dựng Đầu Tiên (First Draft Website)

Website thử nghiệm (First Draft) cho sàn thương mại điện tử cơm nhà nhiều căn bếp **MÂM NHÀ** — *"Nhiều bếp góp vị, một Mâm kết nối."*

> [!IMPORTANT]
> Đây là **bản dựng giao diện minh họa (First Draft)** phục vụ nhóm trình bày và chủ dự án (owner) rà soát. Không phải hệ thống đặt món thương mại thật.

---

## Chạy dự án tại máy cục bộ (Local)

```powershell
npm.cmd install --include=dev
npm.cmd run dev
```

Mở trình duyệt tại: `http://127.0.0.1:5173/M-M-C-M/`

## Build bản sản phẩm tĩnh

```powershell
npm.cmd run build
npm.cmd run preview
```

---

## Phạm vi & Ranh giới bản First Draft

- **Sàn nhiều căn bếp:** Thể hiện rõ 5 căn bếp minh họa và 16 món minh họa across 4 nhóm danh mục (`Mâm Kho`, `Mâm Chiên & Rim`, `Mâm Rau & Chay`, `Mâm Canh`).
- **Nhãn minh bạch:** Mọi tên bếp, món ăn, giá tham khảo, trạng thái còn/hết và đơn hàng đều gắn nhãn **`Dữ liệu minh họa`**.
- **Giỏ hàng một căn bếp:** Mỗi mâm chỉ chứa món từ 1 căn bếp. Khi thêm món từ bếp khác, hộp thoại xác nhận sẽ mở trước khi thay thế giỏ hàng hiện tại.
- **Xác nhận đơn mô phỏng:** Biểu mẫu xác nhận đơn không có trường thanh toán, không tính phí giao hàng (`Chưa xác định trong bản demo`), không gửi yêu cầu ra máy chủ hay đến bếp thật.
- **Hình ảnh minh họa:** Chưa dùng ảnh chụp món thật; sử dụng minh họa vector theo bảng màu thương hiệu kèm nhãn `Minh họa vector`.

## Cấu trúc Route (HashRouter)

- `/#/` — Trang chủ (Hero đa bếp, tìm nhanh, bếp nổi bật, món nổi bật, danh mục, câu chuyện Mâm, cách hoạt động, nguyên tắc minh bạch)
- `/#/kham-pha` — Khám phá món & căn bếp (tìm kiếm, lọc danh mục, lọc theo bếp, sắp xếp, lọc món sẵn sàng, reset, empty state)
- `/#/bep/:kitchenId` — Hồ sơ căn bếp & thực đơn riêng (ví dụ: `/#/bep/bep-nang-demo`)
- `/#/mon/:productId` — Chi tiết món ăn, ghi chú, số lượng & gợi ý món cùng bếp (ví dụ: `/#/mon/ca-kho-demo`)
- `/#/gio-hang` — Mâm của tôi (1 bếp / giỏ, lưu `localStorage`)
- `/#/xac-nhan-don` — Xác nhận đơn mô phỏng (kiểm tra lỗi biểu mẫu, không thanh toán)
- `/#/don-minh-hoa/:orderId` — Trang xác nhận đơn mô phỏng (lưu `sessionStorage`)

---

## Nguồn Tham khảo (Reference Library)

Toàn bộ danh sách website và tài liệu tham khảo từ Master Plan của nhóm được tổng hợp và chuyển hóa thành hướng cải tiến UI/UX tại:

- [Thư viện Tham khảo (docs/REFERENCE_LIBRARY.md)](docs/REFERENCE_LIBRARY.md) (tài liệu nội bộ trong `docs/`, không đưa lên Git công khai khi `docs/` được giữ trong `.gitignore`).

Các nhóm tham khảo chính từ `DETAILED_THU THẢO` trong Master Plan:
- **Thẩm mỹ & Bản sắc Việt:** Bếp Đình (Behance), TALES BY CHAPTER (Behance), Saji Restaurant Template.
- **Khám phá sàn & thực đơn:** Chowbus, Sweetgreen Menu, HelloFresh, FoodieHub, Deliveroo, Gousto, EasyMealz.
- **Câu chuyện căn bếp & Checkout:** Airbnb Experiences, FreshBite, Shopify Checkout, GrabFood.

---

## Triển khai GitHub Pages

- Repository: `https://github.com/benzenzz/M-M-C-M`
- Đường dẫn công khai kỳ vọng: `https://benzenzz.github.io/M-M-C-M/`
- Cấu hình Vite `base: '/M-M-C-M/'` và workflow `.github/workflows/deploy.yml` build thư mục `dist/` mỗi khi push lên nhánh `master` (nguồn Pages: **GitHub Actions**).
- Các tài liệu nội bộ (`docs/`, `*.xlsx`, `*GIỮA KỲ.md`) được cấu hình trong `.gitignore` để không lộ tài liệu làm việc nội bộ lên kho mã công khai.
