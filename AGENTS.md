# Quy tắc tự động cập nhật sau khi hoàn thành nhiệm vụ

Khi hoàn thành bất kỳ yêu cầu chỉnh sửa mã nguồn nào trong dự án `lop-hoc-thay-tho`:

1. Kiểm tra lại thay đổi (`git status`, `git diff`) để đảm bảo không có lỗi ngoài ý muốn.
2. **Tự động `git add`, `git commit` (với thông điệp mô tả ngắn gọn bằng tiếng Việt) và `git push origin main`** ngay sau khi hoàn thành nhiệm vụ, không cần chờ người dùng nhắc lại.
3. Trong câu trả lời cuối cùng, báo rõ mã commit vừa push và nhắc người dùng chờ ~30–60 giây rồi tải lại trang (`Cmd + Shift + R`) để thấy bản mới trên GitHub Pages.
