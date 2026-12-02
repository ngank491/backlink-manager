# Hướng dẫn sử dụng Backlink Manager

[English](USER-GUIDE.md) · **Tiếng Việt**

Hướng dẫn này đi qua từng màn hình của Backlink Manager, từ lúc cài đặt tới khi theo dõi link. Hướng dẫn dùng chung cho
bản desktop và bản web; chỗ nào hai bản khác nhau đều được ghi rõ.

**Mục lục**
1. [Quy trình tổng quát](#1-quy-trình-tổng-quát)
2. [Lần đầu mở app](#2-lần-đầu-mở-app)
3. [Cài đặt](#3-cài-đặt)
4. [Dự án](#4-dự-án)
5. [Danh mục trang](#5-danh-mục-trang)
6. [Đăng bài](#6-đăng-bài)
7. [Theo dõi link](#7-theo-dõi-link)
8. [Tổng quan](#8-tổng-quan)
9. [Lịch làm việc gợi ý](#9-lịch-làm-việc-gợi-ý)
10. [Câu hỏi thường gặp](#10-câu-hỏi-thường-gặp)
11. [Bản web (dành cho người quản trị)](#bản-web-dành-cho-người-quản-trị)

---

## 1. Quy trình tổng quát

```
Cài AI  →  Tạo dự án  →  Chọn trang  →  Viết bài và đăng  →  Theo dõi link
```

App giúp bạn chuẩn bị mọi thứ, còn **bạn là người đọc lại và bấm gửi**. App không tự gửi biểu mẫu, không giải CAPTCHA
và không tự tạo tài khoản.

## 2. Lần đầu mở app

- **Trình hướng dẫn thiết lập** tự hiện ra, gồm các bước: trình duyệt, AI viết bài, đăng nhập các trang, tạo dự án.
  - Bản web: bỏ qua bước trình duyệt, vì trang gửi bài mở ngay trong trình duyệt bạn đang dùng.
- **Mở lại trình hướng dẫn:** mục **Hướng dẫn thiết lập** ở cuối thanh bên.
- **Đổi ngôn ngữ:** nút **Tiếng Việt / English** ở cuối thanh bên.
- **Dự án đang dùng:** ô chọn ở đầu thanh bên. Các màn hình Đăng bài và Theo dõi link làm việc với dự án này.

## 3. Cài đặt

### AI viết bài

Chọn **một** nhà cung cấp, dán key, rồi bấm **Lưu và thử**. Dòng chữ xanh "Đã kết nối qua…" nghĩa là đã kết nối được.

| Nhà cung cấp | Lấy key ở đâu | Ghi chú |
|---|---|---|
| **Google Gemini** (nên dùng để bắt đầu) | [Google AI Studio](https://aistudio.google.com/apikey), bấm Create API key (key dạng `AIza…`) | Có gói miễn phí. Model mặc định `gemini-3.8-flash`, tự chuyển sang `gemini-3.5-flash-lite` khi model chính lỗi. |
| **Tương thích OpenAI** | [OpenAI](https://platform.openai.com/api-keys) (key dạng `sk-…`), OpenRouter hoặc cổng AI khác | Điền endpoint, model và key. Dùng được cả model chạy trên máy. |
| **Wriai API** | [Tài khoản Wriai](https://wriai.com/dashboard/api-docs) | Trả bằng credit Wriai, cần gói trả phí đang hoạt động. |

### Các mục khác

- **Ahrefs (Domain Rating):** không bắt buộc. Dán key Ahrefs rồi bấm **Lưu key Ahrefs** để dùng nút **Lấy DR** trong Danh mục trang.
- **Theo dõi link:** "Kiểm tra lại mỗi (giờ)", mặc định 24.
- **Hồ sơ đăng ký:** tên, tên đăng nhập, email, số điện thoại dùng khi đăng ký tài khoản trên các trang.
  - Để trống mật khẩu thì mỗi trang được tạo một mật khẩu mạnh riêng. **Đừng** đặt một mật khẩu chung cho mọi trang.
- **Tài khoản đã lưu:** mật khẩu từng trang (đã mã hoá), có nút hiện và copy.
- **Chỉ bản desktop:**
  - **Trình duyệt:** đường dẫn trình duyệt; để trống thì app tự tìm Brave, rồi Chrome, rồi Edge.
  - **App:** chạy tiếp dưới khay hệ thống khi đóng cửa sổ, để việc kiểm tra link vẫn chạy.
  - **Tiện ích trình duyệt:** trạng thái tiện ích; xuất hoặc nhập công thức biểu mẫu.

Bấm **Lưu** ở góc trên để lưu các mục Trình duyệt, Ahrefs và Theo dõi link. Mục AI viết bài có nút lưu riêng.

## 4. Dự án

Mỗi website hoặc sản phẩm bạn muốn quảng bá là một dự án. AI viết bài dựa vào thông tin này, nên điền càng kỹ thì bài
càng tốt. Bấm **Dự án mới**:

| Trường | Nên điền gì |
|---|---|
| **Tên, Tên miền** | Tên thương hiệu và tên miền (ví dụ `example.com`) |
| **Khẩu hiệu** | Một câu ngắn nói bạn làm gì |
| **Mô tả ngắn** | 1 đến 2 câu, dùng cho các thư mục |
| **Mô tả dài** | Sản phẩm, dịch vụ, khách hàng, điểm khác biệt, số liệu thật. **AI dựa vào phần này nhiều nhất.** |
| **Ngôn ngữ chính, Chủ đề** | Tiếng Việt hoặc English; chủ đề giúp lọc trang phù hợp |
| **Logo, Ảnh** | PNG, JPG hoặc WebP; dùng khi trang đăng yêu cầu tải ảnh |
| **URL đích và anchor text** | Trang muốn nhận link, kèm 3 đến 5 anchor ngăn cách bằng dấu phẩy |

**Mẹo anchor text:** trộn nhiều kiểu cho tự nhiên.
- Tên thương hiệu: "Công ty ABC"
- URL trần: "example.com"
- Cụm từ chung: "xem chi tiết"
- Chỉ **một ít** anchor chứa từ khoá chính xác.

**Bộ nhớ biểu mẫu** (nút trên thẻ dự án): xem, sửa hoặc xoá những giá trị tiện ích đã ghi nhớ khi bạn điền biểu mẫu; xuất
hoặc nhập để làm chung với đồng nghiệp. Tính năng này hoạt động cùng tiện ích của bản desktop.

## 5. Danh mục trang

Danh mục có 559 nơi để đăng. Mỗi dòng gồm điểm ưu tiên, tên trang và quy định ngắn, loại, ngôn ngữ, DR, loại link và
trạng thái còn hoạt động.

- **Lọc** theo loại (thư mục, trang ra mắt, blog UGC, cộng đồng, diễn đàn, hỏi đáp), mức ưu tiên và ngôn ngữ; ô tìm kiếm
  theo tên, URL hoặc chủ đề.
- **Sắp xếp theo ưu tiên:** điểm 0 đến 100 tính từ độ liên quan, công sức và giá trị link; sau khi có DR thì kết hợp 70/30
  với DR. Điểm bạn tự sửa được giữ nguyên.
- **Lấy DR:** lấy Domain Rating của Ahrefs cho các trang (cần key Ahrefs, mất vài phút, có thanh tiến độ).
- **Kiểm tra trang:** kiểm tra trang nào còn truy cập được. "Không truy cập được" có thể chỉ là bị chặn từ mạng của bạn,
  chưa chắc trang đã ngừng hoạt động.
- **Thêm trang:** tự thêm một nơi đăng bạn biết. Nút sửa và xoá ở cuối mỗi dòng.
- **Nhãn "cần xem lại":** đường dẫn gửi bài hoặc quy định của trang chưa được xác minh; hãy tự kiểm tra trước khi đăng.
- **Loại link** để "chưa rõ" cho tới khi một link thật trên trang đó được kiểm tra.

## 6. Đăng bài

Màn hình này là hàng đợi của **dự án đang dùng**.

**Thêm trang vào hàng đợi:** bấm **Thêm trang**, lọc theo ngôn ngữ, tích chọn rồi bấm **Thêm**. Chỉ nên chọn 20 đến 40
trang thật sự liên quan.

**Với mỗi trang trong hàng đợi:**
1. **Tạo:** AI viết một bài riêng, đúng ngôn ngữ, độ dài và định dạng (HTML, Markdown hoặc văn bản thường) mà trang đó nhận.
2. **Sửa bài đăng:** đọc và sửa trong trình soạn thảo.
   - **Luôn sửa lại** cho đúng thực tế: giá, số liệu, tên sản phẩm.
   - **Tạo lại** kèm yêu cầu riêng, ví dụ "ngắn hơn, nhấn mạnh sản phẩm chủ lực".
   - **Xuất PDF** cho các trang chia sẻ tài liệu như Issuu, Scribd, SlideShare.
3. **Mở:** mở trang gửi bài.
   - **Bản desktop:** trang mở trong cửa sổ trình duyệt với hồ sơ riêng của app. Tiện ích điền sẵn tiêu đề, nội dung,
     website, đính kèm logo và ảnh, đồng thời hiện một bảng nhỏ để điền lại hoặc copy.
   - **Bản web:** trang mở trong tab mới và nội dung bài được copy sẵn; bạn dán vào biểu mẫu (Ctrl+V).
   - Đăng nhập hoặc đăng ký nếu trang yêu cầu, rồi **tự đọc lại và bấm gửi**.
4. **Đánh dấu đã đăng** (nút dấu tích): dán URL bài vừa đăng. Link được thêm vào Theo dõi link.
5. **Bỏ qua** những trang không phù hợp hoặc đòi trả phí.

**Các nút khác:**
- **Xóa:** dọn hàng đợi theo trạng thái. Link đã lưu vẫn giữ trong Theo dõi link.
- **Chỉ bản desktop:**
  - **Cửa sổ đăng nhập:** mở hồ sơ trình duyệt của app để đăng nhập trước các trang (Product Hunt, Reddit...). App nhớ đăng nhập.
  - **Bắt đầu phiên:** mở lần lượt các trang theo độ ưu tiên và tự lưu link bài khi bạn đăng xong (có Hoàn tác).
  - **Đóng trình duyệt:** đóng cửa sổ trình duyệt của app.

## 7. Theo dõi link

- **Link tự vào danh sách** khi bạn đánh dấu đã đăng.
- **Thêm link** bằng tay cho link đặt từ trước: URL trang chứa link, URL đích và anchor mong đợi.
- **Mỗi lần kiểm tra cho biết:**
  - trang còn hoạt động không;
  - link còn trên trang không;
  - thuộc tính `rel`: dofollow, nofollow, ugc hay sponsored;
  - anchor text thực tế.
- **Tự kiểm tra lại** theo chu kỳ trong Cài đặt. Bấm **Kiểm tra tất cả** để kiểm tra ngay.
- **Link bị gỡ hoặc đổi sang nofollow:** liên hệ trang đó, hoặc thay bằng trang khác.

## 8. Tổng quan

Tổng số link đã đặt, còn hoạt động, dofollow và số tác vụ cần đăng; bên dưới là thẻ từng dự án với tiến độ hàng đợi và số
bản nháp. Nên xem mỗi tuần.

## 9. Lịch làm việc gợi ý

| Khi nào | Việc cần làm |
|---|---|
| **Tuần đầu** | Cài AI, tạo dự án thật kỹ, lấy DR, chọn 20 đến 40 trang vào hàng đợi |
| **Mỗi tuần** | Tạo và sửa 3 đến 5 bài, mở trang, đăng, đánh dấu đã đăng |
| **Mỗi tuần** | Xem Theo dõi link, xử lý link hỏng hoặc bị đổi sang nofollow |
| **Mỗi tháng** | Xem Tổng quan, bỏ loại trang không hiệu quả, thêm trang mới cùng ngành |

## 10. Câu hỏi thường gặp

- **"Lưu và thử" báo lỗi 401:** key sai hoặc hết hạn. **Lỗi 429:** gọi quá giới hạn của gói miễn phí, chờ một lúc rồi thử lại.
- **Bấm "Mở" mà không thấy gì (bản web):** trình duyệt chặn pop-up. Cho phép pop-up với địa chỉ của app.
- **Bài không được copy sẵn (bản web):** trình duyệt chưa cho phép dùng clipboard. Chọn Cho phép khi được hỏi, hoặc copy
  trong **Sửa bài đăng**.
- **Chrome không tự nạp tiện ích (bản desktop):** Brave và Edge tự nạp; Chrome cần thêm tiện ích một lần, làm theo mục
  Cài đặt → Tiện ích trình duyệt.
- **Windows cảnh báo khi cài:** bản cài chưa ký số; bấm **More info**, rồi **Run anyway**.
- **Dữ liệu nằm ở đâu:** Windows `%APPDATA%\BacklinkBuilder`, macOS `~/Library/Application Support/BacklinkBuilder`,
  Linux `~/.config/BacklinkBuilder`; bản web nằm trong thư mục `data/` cạnh mã nguồn. Hãy sao lưu thư mục này.

---

## Bản web (dành cho người quản trị)

Cần Node.js 22 trở lên và pnpm 10. Muốn xuất PDF thì cài thêm Chromium (`/usr/bin/chromium`).

```bash
pnpm install
pnpm typecheck && pnpm test
pnpm build:web          # tạo out/web (giao diện) và out/server/index.cjs (server)
PORT=8096 HOST=127.0.0.1 NODE_ENV=production node out/server/index.cjs
```

**Bảo mật, đọc kỹ trước khi mở ra Internet:**
- Server **không có đăng nhập riêng**: ai vào được cổng là dùng được toàn bộ dữ liệu và key. Chỉ cho server nghe ở
  `127.0.0.1` và đặt phía trước một reverse proxy **có đăng nhập**, qua HTTPS (ví dụ Caddy `forward_auth`, oauth2-proxy,
  Cloudflare Access).
- Mọi lời gọi API bắt buộc có header `x-bb-web: 1` và bị từ chối nếu đến từ trang khác, để chống giả mạo yêu cầu (CSRF).
- Thư mục `data/` chứa cơ sở dữ liệu SQLite (có các API key) và `.secret-key` (khoá mã hoá mật khẩu). Đặt quyền `700`,
  sao lưu thường xuyên, không đưa lên git.

**Biến môi trường:**

| Biến | Ý nghĩa |
|---|---|
| `PORT`, `HOST` | Cổng và địa chỉ server nghe (nên để `127.0.0.1`) |
| `BB_USER_DATA` | Thư mục dữ liệu, mặc định `./data` |
| `BB_VERSION` | Nhãn phiên bản hiện ở thanh bên |
| `GEMINI_API_KEY`, `OPENAI_API_KEY`, `AHREFS_API_KEY`... | Không bắt buộc; có thể nhập key trong Cài đặt |

**Chạy như dịch vụ systemd (ví dụ):**

```ini
[Unit]
Description=Backlink Manager (web)
After=network.target

[Service]
WorkingDirectory=/đường/dẫn/tới/mã-nguồn
Environment=PORT=8096 HOST=127.0.0.1 NODE_ENV=production
ExecStart=/usr/bin/env node out/server/index.cjs
Restart=always
UMask=0077

[Install]
WantedBy=multi-user.target
```

**Cập nhật mã:** kéo mã mới, chạy `pnpm install && pnpm build:web`, rồi khởi động lại dịch vụ. Xem log bằng
`journalctl -u <tên-dịch-vụ> -f`.

**Khác với bản desktop:**
- Nút **Mở** mở trang gửi bài trong tab mới và copy sẵn nội dung; chưa có tiện ích tự điền biểu mẫu.
- Không có **Bắt đầu phiên**, **Cửa sổ đăng nhập** và **Đóng trình duyệt**.
- Không chạy bản desktop và bản web cùng lúc trên cùng một thư mục dữ liệu.
