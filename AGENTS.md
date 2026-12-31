# Quy tắc mặc định & tự động cập nhật dự án `lop-hoc-thay-tho`

## 1. Quy chuẩn giao diện, phông chữ & bố cục đề thi
- **Một phông chữ duy nhất:** Toàn bộ giao diện làm bài, khung Lý thuyết tổng ôn và **Chế độ in (`exportPDF`)** đều dùng thống nhất `Roboto, Arial, sans-serif` (chỉ giữ nguyên font ký hiệu toán học bên trong `.katex`).
- **Tương thích đa thiết bị:** Đáp ứng mượt trên **điện thoại, iPad và máy tính** (hỗ trợ `safe-area-inset-top/bottom`, bảng và công thức dài tự cuộn ngang `overflow-x: auto` không tràn khung).
- **Bố cục đáp án A, B, C, D:** Tự động căn theo độ rộng thực tế (`autoFitOptionLayouts`): ưu tiên **1 hàng (4 cột)** → vừa 2 cột thì **2 hàng (2×2)** → dài hơn thì **4 hàng (1 cột)**.
- **Thẻ đề thi gọn gàng:** Không hiển thị nhãn mã trường (`🏫 ...`) và không hiển thị dòng tiêu đề trùng lặp (`2. ĐỀ 2`, `ĐỀ 2`...) trên thẻ đề; giữ đồng đều chiều cao thẻ và hàng nút thao tác (`35px`), nút In luôn là **icon SVG máy in**, nút Lý thuyết là **icon SVG quyển sách**.
- **Quyền in phía học sinh:** Tự động đồng bộ `ExamPrintAccess.pull()` và hiện nút **In đề** ngay trên thẻ đề của học sinh khi được thầy mở quyền.

## 2. Quy chuẩn nội dung Lý thuyết tổng ôn từng đề
- **Đóng vai hoàn toàn Thầy Thọ – Học sinh:** Chỉ xưng **"thầy" / "Thầy Thọ"** với **"em"**, tuyệt đối không dùng "cô", "thầy/cô". Phía học sinh tuyệt đối không xuất hiện chữ "AI", "mạng", "hệ thống".
- **Ngôn từ sư phạm chuẩn mực, tích cực, truyền động lực:** Tuyệt đối không dùng các từ ngữ nặng nề hoặc thiếu chuẩn mực (như *mất gốc, hổng, lỏng lẻo, còn non, sai bét, chết người, sập bẫy, toang...*).
- **Nội dung & Công thức:** Kèm **💡 Ví dụ minh họa tương tự từng bước** cho mọi công thức tính toán/dạng bài (không giải đề hay lộ đáp án của đề thi); công thức toán/hóa đặt trong `$...$` chuẩn LaTeX/KaTeX.

## 3. Quy tắc tự động cập nhật sau khi hoàn thành nhiệm vụ
Khi hoàn thành bất kỳ yêu cầu chỉnh sửa mã nguồn nào trong dự án `lop-hoc-thay-tho`:

1. Kiểm tra lại thay đổi (`git status`, `git diff`) để đảm bảo không có lỗi ngoài ý muốn.
2. Nếu có sửa `index.html` hoặc file CSS/JS, tăng phiên bản `CACHE_NAME` trong `sw.js` để trình duyệt xóa cache cũ.
3. **Tự động `git add`, `git commit` (với thông điệp mô tả ngắn gọn bằng tiếng Việt) và `git push origin main`** ngay sau khi hoàn thành nhiệm vụ, không cần chờ người dùng nhắc lại.
4. Trong câu trả lời cuối cùng, báo rõ mã commit vừa push và nhắc người dùng chờ ~30–60 giây rồi tải lại trang (`Ctrl + Shift + R` / `Cmd + Shift + R`) để thấy bản mới trên GitHub Pages.
