// Checks the Vietnamese translator: exact keys, {placeholder} patterns and nested error messages.
import { tr } from '../src/renderer/src/i18n'

const cases: [string, string][] = [
  ['Settings', 'Cài đặt'],
  ['Remove Viblo from the catalog?', 'Xóa Viblo khỏi danh mục?'],
  ['Skipped: remove 3 task(s) from the queue? Links already saved stay in the Link monitor.', 'Đã bỏ qua: xóa 3 tác vụ khỏi hàng đợi? Các link đã lưu vẫn giữ trong mục Theo dõi link.'],
  ['Viblo: Task not found', 'Viblo: Không tìm thấy tác vụ'],
  ['Checked 12 sites: 10 up, 1 down, 1 unreachable from your network (blocked or failing here, not necessarily dead)', 'Đã kiểm tra 12 trang: 10 hoạt động, 1 không hoạt động, 1 không truy cập được từ mạng của bạn (bị chặn hoặc lỗi tại đây, chưa chắc đã ngừng hoạt động)'],
  ['Posted on Viblo. Link saved:\nhttps://viblo.asia/p/x', 'Đã đăng trên Viblo. Đã lưu link: https://viblo.asia/p/x'],
  ['DR: 3 site(s) updated from 3 domain(s).\nNo Ahrefs API key. Set AHREFS_API_KEY in .env or add it in Settings.', 'DR: đã cập nhật 3 trang từ 3 tên miền. Chưa có API key Ahrefs. Thêm key trong mục Cài đặt.'],
  ['Some text the user wrote', 'Some text the user wrote']
]
let failed = 0
for (const [input, want] of cases) {
  const got = tr(input).replace(/\s+/g, ' ')
  if (got !== want.replace(/\s+/g, ' ')) {
    failed++
    console.error(`FAIL ${JSON.stringify(input)}\n  got  ${JSON.stringify(got)}\n  want ${JSON.stringify(want)}`)
  }
}
if (failed) process.exit(1)
console.log(`i18n: ${cases.length} cases ok`)
