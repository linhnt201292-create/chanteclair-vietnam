# Chanteclair Việt Nam

Chạy `npm ci`, `npm run build` và `npm run check` trước khi phát hành. Dùng `npm run preview -- --port 3000` để kiểm tra bản build. Chạy `python3 scripts/optimize.py` với Pillow hỗ trợ WebP khi thay ảnh gốc. Giữ cả bản WebP và PNG/JPEG dùng khi chia sẻ.

## Cấu hình

Sao chép .env.example thành .env.local khi chạy trên máy. Khi dùng GitHub Pages, đặt các biến công khai tương ứng trong Settings → Secrets and variables → Actions → Variables. Build lại sau khi đổi. Không đặt khóa bí mật vào biến VITE_.

- VITE_SITE_URL dùng địa chỉ gốc có cả đường dẫn dự án, không kèm dấu #. Mặc định là https://chanteclair.com.vn. Khi phát hành, cấu hình DNS và Custom domain trong GitHub Pages cho chanteclair.com.vn. Khi chạy tại localhost, để trống để dùng đường dẫn gốc.
- VITE_LEADS_URL là URL /exec của Apps Script nhận yêu cầu. Mặc định dùng ứng dụng đã triển khai trong src/components/useLead.js. Đặt giá trị disabled để tạm khóa gửi.
- Google Tag Manager GTM-KTNRK9J9 đã có đích GA4 G-2Q645JWZLM. Tự động tải trên các trang hợp lệ của website. Lượt xem do vùng chứa đo tự động. Kiểm tra contact_click và generate_lead trong báo cáo GA4. Nếu đổi đích, cập nhật src/analytics.js.

## Kết nối biểu mẫu

Mở [dự án Apps Script](https://script.google.com/home/projects/1PAc4bjt3NWDwf2XAuI-8dcbhff6xdZskpLGUJZf9bX0NNX-DdmjFM3h4/edit) gắn với bảng khách hàng. Mã tương ứng ở scripts/Leads.gs. Bảng dùng tab Khách hàng, tiêu đề ở B5:J5. Không chia sẻ công khai bảng.

Sau khi chủ tài khoản đồng ý mở nhận yêu cầu, chọn Triển khai → Tùy chọn triển khai mới → Ứng dụng web. Chạy dưới quyền chủ tài khoản và cho phép khách không đăng nhập gửi biểu mẫu. Chủ tài khoản cần xem xét và cấp quyền Google yêu cầu. Đặt URL /exec vào VITE_LEADS_URL. Kiểm tra bằng một yêu cầu thử từ trang Liên hệ và một yêu cầu từ cửa sổ sản phẩm. Đối chiếu từng dòng và mã yêu cầu trong bảng. Không dùng chế độ no-cors vì trình duyệt sẽ không đọc được kết quả lưu.

Đường dẫn nhận yêu cầu là công khai. Mã có kiểm tra dữ liệu, giới hạn theo số điện thoại và chống gửi trùng. Theo dõi hạn mức khi chạy công khai. Không dùng lại URL bảng tính làm URL nhận yêu cầu.
