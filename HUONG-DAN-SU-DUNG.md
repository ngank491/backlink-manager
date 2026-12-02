# Hướng dẫn sử dụng Backlink Launchpad (bản web)

Bản web là một nhánh (fork) của [Backlink Launchpad](https://github.com/BoxiBoxi/backlink-launchpad): chạy trên server, dùng qua trình duyệt, giao diện tiếng Việt và hỗ trợ Google Gemini. Cách cài đặt ở cuối file.

Phần mềm giúp bạn **lên kế hoạch, viết bài và theo dõi backlink** trên khoảng 560 trang: thư mục AI/SaaS, trang ra mắt sản phẩm, blog, diễn đàn, hỏi đáp. Phần mềm **không tự đăng bài**: bạn luôn tự xem lại và tự bấm gửi.

Quy trình gồm 5 bước:

```
Cài đặt AI → Tạo Dự án → Chọn trang trong Danh mục → Đăng bài → Theo dõi link
```

---

## Bước 0. Lần đầu mở app

1. **Trình hướng dẫn thiết lập** (5 bước) tự hiện ra. Bước "Trình duyệt" có thể bỏ qua, vì bản web mở trang đăng bài trong chính trình duyệt của bạn.
2. **Đổi ngôn ngữ** bằng nút **Tiếng Việt / English** ở góc dưới thanh bên trái.
3. **Mở lại trình hướng dẫn** bất cứ lúc nào bằng mục **Hướng dẫn thiết lập** ở cuối thanh bên.

## Bước 1. Cài đặt → AI viết bài

Chọn **một** trong ba nhà cung cấp, dán key vào, rồi bấm **Lưu và thử**. Thấy dòng chữ xanh "Connected via…" là kết nối thành công.

| Nhà cung cấp | Lấy key ở đâu | Ghi chú |
|---|---|---|
| **Google Gemini** (khuyên dùng để bắt đầu) | https://aistudio.google.com/apikey → Create API key (dạng `AIza…`) | Có gói miễn phí. Model mặc định `gemini-3.8-flash`, dự phòng `gemini-3.5-flash-lite`. |
| **Tương thích OpenAI** | https://platform.openai.com/api-keys (dạng `sk-…`) | Endpoint giữ nguyên `https://api.openai.com/v1`, model ví dụ `gpt-4.1-mini`. Dùng được cả OpenRouter hoặc cổng AI khác. |
| **Wriai API** | https://wriai.com/dashboard/api-docs | Trả bằng credit Wriai. |

**Các mục khác trong Cài đặt:**
- **Ahrefs:** để trống cũng được. Nút "Lấy DR" dùng API miễn phí của Ahrefs.
- **Theo dõi link:** đặt "Kiểm tra lại mỗi (giờ)", mặc định 24 giờ. Đặt xong bấm **Lưu** ở góc trên.
- **Hồ sơ đăng ký:** tên, email, số điện thoại dùng khi đăng ký tài khoản trên các trang.
  - **Đừng** đặt một mật khẩu chung cho mọi trang.
  - Để trống mật khẩu thì app tự tạo mật khẩu riêng cho từng trang.
  - App lưu mật khẩu đã mã hoá; xem lại trong mục tài khoản bằng nút hiện mật khẩu.

## Bước 2. Dự án → Dự án mới

Mỗi website hoặc sản phẩm bạn muốn quảng bá là một dự án. AI dựa vào thông tin này để viết bài, nên điền càng kỹ thì bài càng tốt.

| Trường | Nên điền gì |
|---|---|
| **Tên, Domain** | Tên thương hiệu, tên miền (ví dụ `example.com`) |
| **Khẩu hiệu** | Một câu ngắn nói bạn làm gì |
| **Mô tả ngắn** | 1–2 câu, dùng cho các thư mục |
| **Mô tả dài** | Sản phẩm/dịch vụ, khách hàng, điểm khác biệt, số liệu thật. AI dựa vào phần này nhiều nhất. |
| **Ngôn ngữ chính, Chủ đề** | Tiếng Việt hoặc English; chủ đề dùng để lọc trang phù hợp |
| **Logo, Ảnh** | Tải lên từ máy (PNG/JPG/WebP) |
| **URL đích và anchor text** | Trang muốn nhận link, kèm 3–5 anchor phân cách bằng dấu phẩy |

**Mẹo anchor text:** trộn nhiều kiểu cho tự nhiên.
- Tên thương hiệu: "Công ty ABC"
- URL trần: "example.com"
- Cụm từ chung: "xem tại đây"
- Chỉ **một ít** anchor chứa từ khoá chính xác.

Sau khi tạo, chọn dự án ở ô **Dự án đang dùng** trên đầu thanh bên. Mọi trang khác sẽ làm việc với dự án này.

## Bước 3. Danh mục trang: chọn nơi đăng

1. **Lấy DR:** bấm **Lấy DR** để có chỉ số uy tín Ahrefs của các trang (mất vài phút, có thanh tiến độ).
2. **Lọc** theo loại trang (thư mục, trang ra mắt, blog UGC, diễn đàn, hỏi đáp), ngôn ngữ, loại link (dofollow/nofollow) và trạng thái còn hoạt động.
3. **Sắp xếp: Ưu tiên.** Điểm 0–100 kết hợp độ liên quan, công sức bỏ ra, giá trị link và DR.
4. **Tích chọn trang** rồi bấm **Thêm trang vào hàng đợi**.
5. **Chọn 20–40 trang** thật sự liên quan ngành, đừng chọn hết.
   - Ưu tiên thư mục doanh nghiệp, trang ra mắt sản phẩm và trang cùng ngành.
   - Bỏ qua diễn đàn không liên quan và trang chỉ cho link nofollow, nếu mục tiêu là SEO.
6. **Thêm trang riêng** bằng **Thêm trang**, ví dụ trang cùng ngành bạn biết.

## Bước 4. Đăng bài

Trang này hiện hàng đợi của dự án đang dùng. Với mỗi trang:

1. **Tạo bài:** bấm **Tạo**. AI viết một bài riêng theo đúng ngôn ngữ, độ dài và định dạng (HTML/Markdown/văn bản) mà trang đó chấp nhận.
2. **Sửa bài:** bấm **Sửa bài đăng** để đọc và sửa trong trình soạn thảo.
   - **Luôn sửa lại** để thông tin đúng thực tế: giá, số liệu, tên sản phẩm.
   - **Tạo lại** kèm yêu cầu riêng, ví dụ "ngắn hơn, nhấn mạnh sản phẩm chủ lực".
   - **Xuất PDF** dùng cho Yumpu, Issuu, Scribd, SlideShare.
3. **Mở trang đăng:** bấm **Mở**. Trang gửi bài mở trong một **tab mới** và nội dung bài được **copy sẵn**.
   - Đăng nhập hoặc đăng ký trên trang đó nếu cần.
   - Dán tiêu đề và nội dung (Ctrl+V), tải logo/ảnh lên nếu được hỏi.
   - **Tự đọc lại và bấm gửi.**
4. **Ghi nhận:** quay lại app, bấm **Đánh dấu đã đăng** và dán URL của bài vừa đăng. Link sẽ tự vào mục Theo dõi link. Nếu bấm nhầm, chọn **Hoàn tác**.
5. **Bỏ qua** những trang không phù hợp hoặc đòi trả phí.

**Lưu ý:**
- **"Bắt đầu phiên"** (tự mở lần lượt) **không có trong bản web**. Hãy làm từng trang bằng nút **Mở**.
- **Nhịp đăng:** chỉ đăng **3–5 trang mỗi tuần**. Đăng dồn dập trông giống spam.

## Bước 5. Theo dõi link

- **Link tự vào danh sách** sau khi bạn đánh dấu đã đăng. Link đặt từ trước thì thêm tay bằng **Thêm link**: nhập URL trang chứa link, URL đích và anchor mong đợi, rồi bấm **Thêm và kiểm tra**.
- **Mỗi lần kiểm tra cho biết:**
  - trang còn hoạt động không;
  - link còn trên trang không;
  - thuộc tính `rel`: dofollow, nofollow, ugc hay sponsored;
  - anchor text có đúng không.
- **Tự kiểm tra lại** theo chu kỳ đặt trong Cài đặt. Bấm **Kiểm tra tất cả** để kiểm tra ngay.
- **Link bị gỡ hoặc đổi sang nofollow:** liên hệ trang đó, hoặc thay bằng trang khác.

## Tổng quan

Trang này cho thấy số bài nháp, số bài đã đăng, số link còn sống và số link dofollow của từng dự án. Nên xem mỗi tuần.

---

## Lịch làm việc gợi ý

| Khi nào | Việc cần làm |
|---|---|
| **Tuần đầu** | Cài AI, tạo dự án thật kỹ, lấy DR, chọn 20–40 trang vào hàng đợi |
| **Mỗi tuần** | Tạo và sửa 3–5 bài, mở trang, đăng, đánh dấu đã đăng |
| **Mỗi tuần** | Xem Theo dõi link, xử lý link hỏng hoặc nofollow |
| **Mỗi tháng** | Xem Tổng quan, bỏ những loại trang không hiệu quả, thêm trang mới cùng ngành |

## Câu hỏi thường gặp

- **"Phiên biểu mẫu hết hạn"** khi đăng nhập: bạn đang mở bằng địa chỉ `http://…` hoặc IP. Hãy dùng đúng địa chỉ HTTPS của server.
- **Bấm "Mở" mà không thấy tab mới:** trình duyệt chặn pop-up. Cho phép pop-up với địa chỉ của app.
- **Bài không được copy sẵn:** trình duyệt chưa cho phép dùng clipboard. Khi trình duyệt hỏi, chọn Cho phép. Hoặc mở **Sửa bài đăng** và copy tay.
- **"Lưu và thử" báo lỗi 401:** key sai hoặc đã hết hạn. **Lỗi 429:** gọi quá giới hạn của gói miễn phí, chờ một lúc rồi thử lại.
- **Dữ liệu nằm ở đâu:** trên server, trong thư mục `data/` cạnh mã nguồn (hoặc thư mục đặt bằng biến `BB_USER_DATA`). Sao lưu thư mục này. Giữ kín file `.secret-key`, vì nó dùng để mã hoá mật khẩu.
- **App không vào được:** khởi động lại dịch vụ trên server và xem log (xem phần Cài đặt bên dưới).

---

## Cài đặt bản web (cho người quản trị)

Cần Node.js 20 trở lên và pnpm. Muốn xuất PDF thì cài thêm Chromium (`/usr/bin/chromium`).

```bash
pnpm install
pnpm typecheck && pnpm test
pnpm build:web          # tạo out/web (giao diện) và out/server/index.cjs (server)
PORT=8096 HOST=127.0.0.1 NODE_ENV=production node out/server/index.cjs
```

**Bảo mật, đọc kỹ trước khi mở ra Internet:**
- Server **không có đăng nhập riêng**. Ai vào được cổng là dùng được toàn bộ dữ liệu và key. Chỉ cho server nghe ở `127.0.0.1`, và đặt phía trước một reverse proxy **có đăng nhập** (ví dụ Caddy `forward_auth`, oauth2-proxy, Cloudflare Access), qua HTTPS.
- Mọi lời gọi API bắt buộc header `x-bb-web: 1` và bị từ chối nếu đến từ trang khác, để chống CSRF.
- Thư mục `data/` chứa DB SQLite (có các API key) và `.secret-key` (khoá mã hoá mật khẩu). Đặt quyền `700`, sao lưu thường xuyên, không đưa lên git.

**Biến môi trường:**

| Biến | Ý nghĩa |
|---|---|
| `PORT`, `HOST` | Cổng và địa chỉ server nghe (mặc định nên là `127.0.0.1`) |
| `BB_USER_DATA` | Thư mục dữ liệu, mặc định `./data` |
| `BB_VERSION` | Chuỗi phiên bản hiện ở thanh bên |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, `AHREFS_API_KEY`... | Không bắt buộc; có thể nhập key trong mục Cài đặt |

**Chạy như dịch vụ systemd (ví dụ):**

```ini
[Service]
WorkingDirectory=/đường/dẫn/backlink-launchpad
Environment=PORT=8096 HOST=127.0.0.1 NODE_ENV=production
ExecStart=/usr/bin/env node out/server/index.cjs
Restart=always
UMask=0077
```

Sau khi sửa mã: `pnpm build:web`, rồi khởi động lại dịch vụ. Xem log bằng `journalctl -u <tên-dịch-vụ> -f`.

**Khác với bản desktop:**
- Nút **Mở** mở trang đăng bài trong tab mới của người dùng và copy sẵn nội dung; tiện ích tự điền biểu mẫu chưa hoạt động với bản web.
- Không có "Bắt đầu phiên" (tự mở lần lượt).
- Không chạy bản desktop và bản web cùng lúc trên cùng thư mục `data/`.
