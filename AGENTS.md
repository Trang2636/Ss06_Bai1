# Quy ước dự án Đặt phòng họp

1. **Màu chủ đạo `#b3121b`**: Tên app trên thanh điều hướng, nút chính (`Đặt phòng`, `Đặt phòng này`), nút viền `Hủy lịch`, và mục điều hướng đang chọn (chữ + gạch chân) dùng màu đỏ `#b3121b`.
2. **Thanh điều hướng 3 mục**: Thanh trên cùng gồm tên app `Đặt phòng họp` và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; giữ nguyên chức năng đặt phòng của màn `Đặt phòng` có sẵn.
3. **Trình bày dạng thẻ, không dùng bảng**: Danh sách ở màn `Phòng họp` và `Lịch của tôi` dùng bố cục thẻ (card), không dùng `<table>`, hiển thị gọn trên màn hình nhỏ.
4. **Định dạng ngày `DD/MM/YYYY`**: Ngày hiển thị trên giao diện (bộ lọc ngày ở `Phòng họp`, ngày trên thẻ ở `Lịch của tôi`) viết dạng `ngày/tháng/năm` (ví dụ `14/12/2026`); API và database vẫn lưu `YYYY-MM-DD` (ví dụ `2026-12-14`).
5. **Màn `Phòng họp` theo `docs/design/rooms.png`**: Có bộ lọc ngày; mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: X người`, các khung giờ đã đặt trong ngày (`HH:MM–HH:MM đã đặt`, không tính lịch đã hủy) hoặc `Còn trống cả ngày`, và nút `Đặt phòng này` để mở form đặt sẵn phòng và ngày đang chọn.
6. **Không thêm, sửa, xóa phòng**: Phòng họp do hành chính quản lý; không có giao diện hoặc nút thêm, sửa, xóa phòng.
7. **Màn `Lịch của tôi` theo `docs/design/my-bookings.png`**: Không làm đăng nhập, chỉ hiển thị lịch của người dùng thử `Nam`; mỗi thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái `Đã đặt` hoặc `Đã hủy`, và nút `Hủy lịch` (ẩn khi đã hủy).
8. **Hủy lịch đổi trạng thái, không xóa dòng**: Bấm hủy chỉ cập nhật trạng thái bản ghi trong database thành đã hủy (giữ lại dòng để thống kê) và đổi nhãn thành `Đã hủy`; khung giờ của lịch đã hủy được phép đặt lại.
9. **Hỏi lại trước khi hủy**: Bấm `Hủy lịch` phải có bước xác nhận lại trước khi gọi API hủy; nếu người dùng không xác nhận thì lịch giữ nguyên `Đã đặt`.
10. **Thông báo tiếng Việt & dữ liệu thật từ API**: Mọi thông báo cho người dùng dùng tiếng Việt; dữ liệu lấy từ API/SQLite, không chép cứng dữ liệu giả trong ảnh mockup (ví dụ không tự thêm `Ôn tập sprint`).
