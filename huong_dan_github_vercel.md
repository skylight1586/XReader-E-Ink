# xReader E-Ink — Ứng Dụng Giả Lập Máy Đọc Sách Thông Minh

Biến điện thoại hoặc trình duyệt của bạn thành một chiếc máy đọc sách E-Ink chuyên dụng — nhẹ, miễn phí, không cần cài đặt phức tạp và tối ưu hóa sâu cho tài liệu tiếng Việt.

## Tính năng nổi bật

- **Đọc đa định dạng trực tiếp trên trình duyệt**: Hỗ trợ `EPUB`, `PDF` (cả văn bản Reflow lẫn trang scan E-Ink), `DOCX` (Word), `CBZ` (Truyện tranh/Manga), `TXT` (tự nhận diện chương), `Markdown` và `HTML`.
- **Chống lỗi font tiếng Việt & giữ cấu trúc**: Tự động nhận diện mã hóa (`UTF-8`, `UTF-16`, `Windows-1258`), chuẩn hóa Unicode dựng sẵn (`NFC`), bảo toàn nguyên vẹn bảng biểu, bảng so sánh và sơ đồ text/ASCII.
- **Trải nghiệm E-Ink chân thực**: Chạm 3 vùng (trái/giữa/phải) hoặc vuốt ngang để lật trang, hiệu ứng làm mới màn hình (*Refresh Flash*), 4 chủ đề (Xám E-Ink, Màu giấy, Trắng, Nền tối) và chế độ thang độ xám (*Grayscale*) cho truyện tranh.
- **Ghi chú & Nghe sách (Read Aloud)**: Đánh dấu highlight, gạch chân, thêm ghi chú, xuất ghi chú sang Markdown (`.md`), xem chú thích tại chỗ (*inline footnote*), tra từ điển và nghe đọc thành tiếng từng câu tự động lật trang.
- **Thống kê & Kết nối thư viện**: Theo dõi tốc độ đọc thực tế (WPM), biểu đồ đọc 7 ngày, tải sách từ danh mục OPDS và giao diện kết nối KOReader / Calibre / WebDAV / CrossPoint Wi-Fi.
- **Chuẩn PWA**: Có thể nhấn **"Thêm vào màn hình chính" (Add to Home Screen)** trên iOS Safari hoặc Android Chrome để dùng toàn màn hình như ứng dụng gốc.

## Cấu trúc thư mục

```text
xreader-eink/
├── xreader-eink.html   # Ứng dụng lõi (Self-contained HTML/CSS/JS)
├── manifest.json       # Cấu hình cài đặt PWA cho iOS & Android
├── vercel.json         # Cấu hình định tuyến trang chủ & bảo mật cho Vercel
└── README.md           # Tài liệu dự án & hướng dẫn triển khai
```

## Hướng dẫn đưa lên GitHub

1. Tạo một thư mục mới trên máy tính (ví dụ `xreader-eink`) và lưu cả 4 tệp ở trên vào cùng thư mục đó.
2. Tạo một Repository mới (trống) trên [GitHub](https://github.com/new), ví dụ đặt tên là `xreader-eink`.
3. Mở Terminal tại thư mục dự án và chạy các lệnh sau:

```bash
git init
git add .
git commit -m "feat: khởi tạo ứng dụng giả lập máy đọc sách xReader E-Ink"
git branch -M main
git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/xreader-eink.git
git push -u origin main
```

## Hướng dẫn triển khai lên Vercel (Miễn phí)

1. Truy cập [Vercel](https://vercel.com/) và đăng nhập bằng tài khoản GitHub.
2. Nhấn **Add New... → Project** và chọn repository `xreader-eink`.
3. Ở mục **Framework Preset**, giữ nguyên là **Other** (không cần lệnh build).
4. Nhấn **Deploy** và chờ khoảng 15–30 giây.
5. Truy cập đường dẫn `.vercel.app` được cấp — tệp `vercel.json` sẽ tự động điều hướng trang chủ `/` vào `xreader-eink.html`.

## Cài đặt lên điện thoại như App gốc

- **iPhone / iPad (Safari)**: Mở link Vercel → nhấn nút **Chia sẻ (Share)** → chọn **Thêm vào MH chính (Add to Home Screen)**.
- **Android (Chrome)**: Mở link Vercel → nhấn biểu tượng **3 chấm** góc trên phải → chọn **Cài đặt ứng dụng (Install app)**.