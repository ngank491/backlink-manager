<h1 align="center">Backlink Manager</h1>

<p align="center"><b>Lên kế hoạch, viết bài và theo dõi backlink cho website của bạn, tất cả ở một nơi.</b><br />
Ứng dụng desktop cho Windows, macOS, Linux và bản web tự cài trên server. Giao diện tiếng Việt và tiếng Anh.</p>

<p align="center">
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/github/v/release/ngank491/backlink-launchpad-web?color=10B981&label=release" alt="Bản phát hành mới nhất" /></a>
  <a href="https://github.com/ngank491/backlink-launchpad-web/actions/workflows/ci.yml"><img src="https://github.com/ngank491/backlink-launchpad-web/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-6366F1" alt="Giấy phép MIT" /></a>
  <img src="https://img.shields.io/badge/AI-Gemini%20%7C%20OpenAI--compatible%20%7C%20Wriai-0EA5E9" alt="Nhà cung cấp AI" />
</p>

<p align="center">
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/badge/T%E1%BA%A3i-Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white" alt="Tải cho Windows" /></a>
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/badge/T%E1%BA%A3i-macOS-000000?style=for-the-badge&logo=apple&logoColor=white" alt="Tải cho macOS" /></a>
  <a href="https://github.com/ngank491/backlink-launchpad-web/releases/latest"><img src="https://img.shields.io/badge/T%E1%BA%A3i-Linux-FCC624?style=for-the-badge&logo=linux&logoColor=black" alt="Tải cho Linux" /></a>
</p>

<p align="center"><a href="README.md">English</a> · <b>Tiếng Việt</b></p>

<p align="center"><img src="docs/screenshots/vi/dashboard.png" width="900" alt="Trang Tổng quan của Backlink Manager: link đã đặt, còn hoạt động và dofollow theo từng dự án" /></p>

## Backlink Manager là gì?

Làm backlink phần lớn là việc lặp đi lặp lại: tìm đúng nơi để đăng, viết mỗi nơi một bài khác nhau, điền đi điền lại
cùng một biểu mẫu, rồi vài tháng sau phải kiểm tra xem link còn không. Backlink Manager sắp xếp công việc đó:

1. Bạn mô tả website một lần (gọi là **dự án**).
2. Bạn chọn nơi phù hợp từ **danh mục 559 trang**: thư mục, trang ra mắt sản phẩm, blog, cộng đồng, diễn đàn, hỏi đáp.
3. **AI viết bản nháp** riêng cho từng trang, đúng ngôn ngữ, độ dài và định dạng.
4. Bạn mở trang gửi bài, **tự đọc lại, dán nội dung và tự bấm gửi**.
5. App **tự kiểm tra link** theo lịch: trang còn hoạt động không, link còn không, có phải dofollow không.

Đây là công cụ sắp xếp công việc, không phải bot spam: app không bao giờ tự gửi biểu mẫu, không giải CAPTCHA và không
tự tạo tài khoản.

## Tính năng

| | |
|---|---|
| **Dự án** | Mỗi website hoặc sản phẩm là một hồ sơ: tên, tên miền, khẩu hiệu, mô tả ngắn và dài, logo, ảnh, URL đích kèm anchor text. AI dùng hồ sơ này cho mọi bài viết. |
| **Danh mục trang** | 559 nơi để đăng: 223 thư mục, 95 cộng đồng, 89 diễn đàn, 72 blog UGC, 71 trang ra mắt sản phẩm và 9 trang hỏi đáp; 496 trang tiếng Anh và 63 trang tiếng Việt. Mỗi trang có điểm ưu tiên (0 đến 100), loại, ngôn ngữ, quy định đăng bài và trạng thái còn hoạt động. Có thể lấy Domain Rating của Ahrefs bằng key riêng, và tự thêm trang mới. |
| **AI viết bài** | Một cú bấm là có bài riêng cho từng trang. Ba nhà cung cấp: **Google Gemini** (có gói miễn phí), mọi API **tương thích OpenAI** (OpenAI, OpenRouter, model chạy trên máy...) và **Wriai**. Có trình soạn thảo, xem trước, viết lại theo yêu cầu, xuất PDF cho các trang chia sẻ tài liệu. |
| **Hàng đợi đăng bài** | Danh sách trang cần đăng của từng dự án, kèm trạng thái (cần làm, đã đăng, đã bỏ qua). **Mở** đưa bạn tới trang gửi bài; trên bản desktop, tiện ích trình duyệt điền sẵn biểu mẫu. Bạn đọc lại, bấm gửi, rồi đánh dấu đã đăng kèm URL bài. |
| **Theo dõi link** | Kiểm tra lại từng link đã đặt: trang còn hoạt động, link còn trên trang, thuộc tính `rel` (dofollow, nofollow, ugc, sponsored) và anchor text. Tự chạy, mặc định 24 giờ một lần. |
| **Bộ nhớ biểu mẫu** | Tiện ích trên bản desktop ghi nhớ những gì bạn gõ vào biểu mẫu (giá, danh mục, link mạng xã hội...) theo từng dự án và điền vào ô tương tự ở các trang sau. Không bao giờ lưu mật khẩu hay số thẻ. |
| **Hai ngôn ngữ** | Giao diện tiếng Việt và tiếng Anh đầy đủ; chuyển ở cuối thanh bên. |
| **Desktop hoặc web** | Cài trên máy tính, hoặc chạy bản web trên server riêng và dùng từ trình duyệt bất kỳ. |

## Ảnh chụp màn hình

| | |
|---|---|
| <img src="docs/screenshots/vi/projects.png" alt="Dự án" /> | <img src="docs/screenshots/vi/catalog.png" alt="Danh mục trang" /> |
| <img src="docs/screenshots/vi/publish.png" alt="Hàng đợi đăng bài" /> | <img src="docs/screenshots/vi/links.png" alt="Theo dõi link" /> |

## Tải và cài đặt

Tải bản cài cho máy của bạn ở [bản phát hành mới nhất](https://github.com/ngank491/backlink-launchpad-web/releases/latest).

| Hệ điều hành | File |
|---|---|
| **Windows 10/11 (64-bit)** | `Backlink-Launchpad-Setup-<phiên bản>.exe` |
| macOS, chip Apple (M1 trở lên) | `Backlink-Launchpad-<phiên bản>-arm64.dmg` |
| macOS, chip Intel | `Backlink-Launchpad-<phiên bản>-x64.dmg` |
| Linux (64-bit) | `Backlink-Launchpad-<phiên bản>-x86_64.AppImage` |

> File cài của bản 0.2.0 vẫn mang tên cũ "Backlink-Launchpad". Tên file sẽ đổi ở bản phát hành sau.

**Windows**
1. Mở file `.exe`. Bản cài chưa được ký số nên Windows SmartScreen sẽ cảnh báo: bấm **More info** (Thông tin thêm), rồi **Run anyway** (Vẫn chạy).
2. Chọn thư mục cài (không cần quyền quản trị), bấm **Install**.
3. Mở app từ Start menu. App dùng Microsoft Edge có sẵn trên mọi máy Windows, hoặc Brave, Chrome nếu đã cài.

**macOS:** mở file `.dmg`, kéo app vào Applications. Lần đầu, chuột phải vào app, chọn **Open**, rồi **Open** lần nữa. Nếu macOS báo app bị hỏng ("damaged"), chạy `xattr -cr "/Applications/Backlink Launchpad.app"` một lần.

**Linux:** `chmod +x Backlink-Launchpad-*.AppImage`, rồi chạy file.

**Cập nhật:** trên Windows và Linux, app kiểm tra bản mới trên repo này mỗi khi mở và 6 giờ một lần, tải về chạy nền và cài khi bạn khởi động lại. Trên macOS, app báo có bản mới và mở trang tải.

## Bắt đầu nhanh

1. **Cài đặt → AI viết bài:** chọn Google Gemini, dán key lấy từ [Google AI Studio](https://aistudio.google.com/apikey), bấm **Lưu và thử**.
2. **Dự án → Dự án mới:** điền thông tin website. Phần mô tả dài quan trọng nhất, vì AI viết bài dựa vào đó.
3. **Danh mục trang:** lọc theo loại, ngôn ngữ và mức ưu tiên để xem trang nào hợp với lĩnh vực của bạn.
4. **Đăng bài → Thêm trang:** chọn 20 đến 40 trang liên quan vào hàng đợi của dự án.
5. **Với từng trang:** bấm **Tạo** để có bản nháp, xem lại trong **Sửa bài đăng**, bấm **Mở**, đăng nhập trang đó, dán, kiểm tra và bấm gửi.
6. **Đánh dấu đã đăng** kèm URL bài vừa đăng. Link sẽ chuyển sang mục **Theo dõi link**.

[Hướng dẫn sử dụng](docs/HUONG-DAN-SU-DUNG.md) giải thích từng màn hình, từng bước.

## Nguyên tắc nên theo

- **Liên quan là trên hết:** 20 đến 40 trang đúng ngành, đúng ngôn ngữ tốt hơn 500 trang ngẫu nhiên.
- **Luôn sửa bài AI viết:** kiểm tra giá, số liệu và tên sản phẩm trước khi đăng.
- **Rải đều:** 3 đến 5 trang mỗi tuần trông tự nhiên; vài chục trang một ngày trông giống spam.
- **Theo quy định từng cộng đồng:** nói rõ bạn là người làm sản phẩm, chia sẻ điều hữu ích, tránh bài chỉ có link.
- **Đa dạng anchor text:** tên thương hiệu, URL trần và từ chung chung; chỉ một ít anchor chứa từ khoá chính xác.

## Bản web (tự cài trên server)

Cùng phần mềm này có thể chạy trên server Linux và dùng qua trình duyệt:

```bash
pnpm install
pnpm build:web
PORT=8096 HOST=127.0.0.1 NODE_ENV=production node out/server/index.cjs
```

**Server web không có đăng nhập riêng.** Chỉ cho server nghe ở `127.0.0.1` và đặt phía trước một reverse proxy có đăng
nhập và HTTPS (ví dụ Caddy `forward_auth`, oauth2-proxy hoặc Cloudflare Access). Khác với bản desktop: nút **Mở** mở trang
gửi bài trong tab mới và copy sẵn nội dung bài; tiện ích tự điền biểu mẫu và phiên đăng tự động chỉ có trên bản desktop.
Cài đặt chi tiết, ví dụ systemd và lưu ý bảo mật nằm trong
[hướng dẫn sử dụng](docs/HUONG-DAN-SU-DUNG.md#bản-web-dành-cho-người-quản-trị).

## Dữ liệu của bạn

Dự án, bài viết, link, cài đặt và API key nằm trên máy của bạn (hoặc server của bạn), trong một cơ sở dữ liệu SQLite.

| Nơi chạy | Thư mục dữ liệu |
|---|---|
| Windows | `%APPDATA%\BacklinkBuilder` |
| macOS | `~/Library/Application Support/BacklinkBuilder` |
| Linux | `~/.config/BacklinkBuilder` |
| Bản web và khi phát triển | `./data`, hoặc thư mục đặt bằng `BB_USER_DATA` |

Mật khẩu các trang được lưu ở dạng mã hoá. App không có máy chủ riêng: chỉ kết nối tới nhà cung cấp AI và Ahrefs mà bạn cấu
hình, các trang bạn mở hoặc kiểm tra, và GitHub để kiểm tra bản cập nhật. Hãy sao lưu thư mục dữ liệu và không chia sẻ nó,
vì trong đó có key và phiên đăng nhập trình duyệt của bạn.

## Dành cho lập trình viên

Cần Node.js 22 trở lên và pnpm 10.

```bash
pnpm install
pnpm dev          # chạy bản desktop ở chế độ phát triển
pnpm typecheck    # kiểm tra kiểu TypeScript
pnpm test         # nhận diện URL bài đăng, kiểm tra danh mục, bản dịch
pnpm build:web    # bản web -> out/web và out/server/index.cjs
pnpm build:win    # bản cài Windows -> release/ (có cả build:mac, build:linux)
```

**Biến môi trường (không bắt buộc**, mọi thứ đều đặt được trong app):

| Biến | Công dụng |
|---|---|
| `GOOGLE_API_KEY` hoặc `GEMINI_API_KEY`, `GOOGLE_TEXT_MODEL` | Key và model Google Gemini (nhiều model thì ngăn cách bằng `\|`) |
| `OPENAI_END_POINT`, `OPENAI_API_KEY`, `OPENAI_TEXT_MODEL` | Nhà cung cấp tương thích OpenAI |
| `OPENAI_END_POINT_BK_1`, `OPENAI_API_KEY_BK_1`, `OPENAI_TEXT_MODEL_BK_1` | Nhà cung cấp dự phòng |
| `OPENAI_TIMEOUT_MS` | Thời gian chờ mỗi lời gọi AI, tính bằng mili giây (mặc định 120000) |
| `WRIAI_API_KEY`, `WRIAI_API_BASE` | Nhà cung cấp Wriai ([mô tả API](docs/wriai-ai-api.md)) |
| `AHREFS_API_KEY` | Key Ahrefs để lấy Domain Rating |
| `BB_USER_DATA` | Thư mục dữ liệu |
| `PORT`, `HOST`, `BB_VERSION` | Bản web: địa chỉ nghe và nhãn phiên bản |

**Cấu trúc mã nguồn**

```
src/core/        logic không phụ thuộc Electron: nhà cung cấp AI, viết bài, phân tích link, Ahrefs, nạp danh mục
src/main/        tiến trình chính của bản desktop: cơ sở dữ liệu, xử lý IPC, điều khiển trình duyệt, kiểm tra link, cập nhật, khay hệ thống
src/server/      bản web: HTTP server và lớp thay thế Electron, dùng lại src/main
src/renderer/    giao diện React + Tailwind; i18n/ chứa từ điển tiếng Việt
src/preload/     cầu nối có kiểu giữa giao diện và tiến trình chính
src/shared/      kiểu dữ liệu dùng chung
extension/       tiện ích trình duyệt điền sẵn biểu mẫu (bản desktop)
catalog/         sites.json (danh mục trang) và forms.json (công thức biểu mẫu dùng chung)
scripts/         script build và kiểm thử
```

**Phát hành bản mới:** tăng `version` trong `package.json`, thêm ghi chú vào `docs/release-notes/`, đẩy tag `vX.Y.Z`.
Workflow Release build bản cài Windows, macOS, Linux và gắn vào một bản nháp phát hành; công bố bản nháp là các máy đã
cài sẽ nhận bản cập nhật.

**Thêm trang vào danh mục:** sửa `catalog/sites.json` (name, url, submitUrl, type, language, priority, format, topics,
rules), chạy `pnpm test`, rồi tăng `CATALOG_VERSION` trong `src/core/catalogSeed.ts` để các máy đã cài nạp trang mới.
Không ghi chỉ số Domain Rating vào file: Ahrefs không cho phép phân phối lại dữ liệu này.

## Giấy phép và ghi công

Phát hành theo [giấy phép MIT](LICENSE). Backlink Manager được xây dựng trên dự án mã nguồn mở
[Backlink Launchpad](https://github.com/BoxiBoxi/backlink-launchpad) (MIT, © 2026 Wriai); repo này bổ sung giao diện tiếng
Việt, hỗ trợ Google Gemini, bản web và bộ tài liệu riêng.

Tên và logo các trang trong danh mục thuộc về chủ sở hữu của chúng. Dữ liệu Domain Rating lấy từ
[Ahrefs](https://ahrefs.com/), được tải trên máy từng người dùng bằng key riêng của họ, theo
[giấy phép DR của Ahrefs](https://ahrefs.com/legal/domain-rating-license).
