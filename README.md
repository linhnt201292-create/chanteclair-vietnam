# Chanteclair Việt Nam - Website Giới Thiệu Công Ty & Sản Phẩm

Website giới thiệu công ty và danh mục sản phẩm cao cấp của thương hiệu **Chanteclair (Đại Công Kê - Con Gà Trống)** nhập khẩu từ Cộng Hòa Ý (Made in Italy), được xây dựng theo phong cách hiện đại chuẩn [websitedemos.net](https://websitedemos.net/).

## ✨ Đặc điểm nổi bật

1. **Thiết kế chuẩn E-commerce / Catalog**:
   - Giao diện thanh lịch, hiện đại theo chuẩn Astra / websitedemos.net.
   - Logo thương hiệu Chanteclair vector chính thức trích xuất từ file thiết kế `.ai`.
   - Màu sắc nhận diện thương hiệu: Đỏ Ý (#D9232E), Xanh hải quân (#16387C / #0E2657), Vàng gold (#FFCA08).

2. **Dữ liệu & Hình ảnh thực tế từ Catalogue 2026**:
   - Toàn bộ nội dung dịch chuẩn từ file `Chanteclair_Product_Introduction_VI.pdf` và nhãn `Chanteclair product labels.pdf`.
   - Hình ảnh sản phẩm độ phân giải cao trích xuất nguyên bản từ catalogue gốc.
   - 13 sản phẩm chính thức thuộc 6 danh mục:
     - **Chất Tẩy Dầu Mỡ Đa Năng**: Hương Marseille (Chai xịt 600ml & Túi nạp 600ml), Hương Chanh (Chai xịt 600ml & Túi nạp 600ml).
     - **Phòng Tắm & WC**: Xịt tẩy cặn vôi Bagno 625ml, Xịt bọt hoạt tính bồn cầu WC công nghệ xịt ngược 360°.
     - **Xà Phòng Giặt Lỏng**: Hương Xạ Hương Trắng 1500ml (50 lần giặt), Chuyên dụng Đồ Lót Lingerie 1500ml.
     - **Tẩy Trước Khi Giặt**: Xịt tẩy vết bẩn cổ & tay áo Extra Power 500ml, Xà phòng Marseille dạng cục 300g.
     - **Nước Rửa Chén Đậm Đặc**: Hương Cam & Quýt 500ml, Hương Chanh Xanh & Gừng 500ml.
     - **Nước Lau Sàn Bách Dụng**: Hương Xạ Hương Trắng 750ml (Không cần xả lại nước).

3. **Tính năng "Liên Hệ Đặt Hàng" (Thay thế giỏ hàng)**:
   - Theo đúng yêu cầu: **Không cần tính năng thanh toán/giỏ hàng phức tạp, nhưng vẫn có trang sản phẩm**.
   - Khi khách bấm vào nút **"Liên Hệ Đặt Hàng"** hoặc bất kỳ nút mua nào:
     - Hệ thống hiển thị ngay **Modal Thông Tin Liên Hệ** nổi bật.
     - Hiển thị số điện thoại Hotline: **0988 123 868** (với nút bấm gọi trực tiếp `tel:` và nút 1-click sao chép số).
     - Hotline phụ: **0909 888 666**.
     - Nút Chat nhanh qua **Zalo**.
     - Form để lại số điện thoại để chuyên viên tư vấn gọi lại trong 5 phút.
   - Nút gọi nổi (Floating Call Widget) và nút Zalo luôn hiển thị ở góc màn hình để khách hàng liên hệ 24/7.

4. **Trang chi tiết sản phẩm tương tác (Product Modal)**:
   - Xem chi tiết dung tích, xuất xứ Ý, bề mặt phù hợp, loại vết bẩn xử lý được, hướng dẫn sử dụng và lưu ý.

5. **Bộ lọc & Tìm kiếm tức thì**:
   - Lọc nhanh theo từng danh mục sản phẩm.
   - Thanh tìm kiếm theo tên tiếng Việt, tên tiếng Ý hoặc bề mặt sử dụng (bếp, vòi sen, inox, cổ áo, kính,...).

---

## 🚀 Hướng dẫn cài đặt & Khởi chạy

### 1. Cài đặt thư viện:
```bash
npm install
```

### 2. Chạy môi trường phát triển (Development):
```bash
npm run dev
```
Truy cập tại: `http://localhost:3000`

### 3. Build sản phẩm đóng gói (Production):
```bash
npm run build
```
Thư mục xuất ra: `dist/` có thể deploy ngay lên bất kỳ web server nào (Vercel, Netlify, Cloudflare Pages, VPS, Nginx, Apache).

---

## ⚙️ Tùy chỉnh thông tin liên hệ

Bạn có thể chỉnh sửa số điện thoại, email, địa chỉ văn phòng cực kỳ dễ dàng tại file:
👉 `src/data/company.js`:
```javascript
export const companyInfo = {
  name: "Chanteclair Việt Nam",
  hotline: "0988.123.868",       // Đổi số hotline chính tại đây
  hotlineSecondary: "0909 888 666", // Hotline phụ
  zalo: "0988123868",            // Số Zalo
  email: "contact@chanteclair.vn",
  address: "Tòa nhà Diamond Plaza, 34 Lê Duẩn, Phường Bến Nghé, Quận 1, TP. Hồ Chí Minh",
  ...
};
```
Mọi vị trí trên website (Header, Hero, Product Cards, Modals, Footer, Floating Widget) sẽ tự động cập nhật theo thông tin này.
