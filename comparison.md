# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | **Màu chủ đạo `#b3121b`**: Tên app trên thanh điều hướng, nút chính (`Đặt phòng`, `Đặt phòng này`), nút viền `Hủy lịch`, và mục điều hướng đang chọn (chữ + gạch chân) dùng màu đỏ `#b3121b`. | Mở màn `Phòng họp` và `Lịch của tôi`, kiểm tra `getComputedStyle` của nút chính, tiêu đề app và tab đang chọn. | Sai | Đạt | Lượt A dùng màu xanh dương `rgb(37, 99, 235)` (`#2563eb`) cho nút và tab đang chọn. Lượt B dùng đúng `rgb(179, 18, 27)` (`#b3121b`) cho tên app, tab đang chọn (chữ + gạch chân) và nút `Đặt phòng` / `Đặt phòng này` / `Hủy lịch`. |
| 2 | **Thanh điều hướng 3 mục**: Thanh trên cùng gồm tên app `Đặt phòng họp` và 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; giữ nguyên chức năng đặt phòng của màn `Đặt phòng` có sẵn. | Kiểm tra thanh trên cùng và bấm qua lại cả 3 mục; thử đặt phòng ở màn `Đặt phòng`. | Sai | Đạt | Lượt A chỉ có 2 tab (`Phòng họp`, `Lịch của tôi`) và gộp form đặt phòng vào cạnh danh sách phòng. Lượt B có đủ 3 mục `Đặt phòng`, `Phòng họp`, `Lịch của tôi`; màn `Đặt phòng` đặt phòng thành công (`Đã đặt phòng`). |
| 3 | **Trình bày dạng thẻ, không dùng bảng**: Danh sách ở màn `Phòng họp` và `Lịch của tôi` dùng bố cục thẻ (card), không dùng `<table>`, hiển thị gọn trên màn hình nhỏ. | Kiểm tra DOM không có thẻ `<table>` ở cả 2 màn; thu hẹp viewport xuống 375px kiểm tra tràn ngang. | Đạt | Đạt | Cả hai lượt đều trả về `0` thẻ `<table>` ở cả 2 màn (`hasTableRooms: 0`, `hasTableMyBookings: 0`). Lượt B kiểm tra ở viewport `375x812` không bị tràn ngang (`mobileOverflow: false`). |
| 4 | **Định dạng ngày `DD/MM/YYYY`**: Ngày hiển thị trên giao diện viết dạng `ngày/tháng/năm` (ví dụ `14/12/2026`); API và database vẫn lưu `YYYY-MM-DD` (ví dụ `2026-12-14`). | Xem ngày trên bộ lọc ở `Phòng họp` và trên thẻ ở `Lịch của tôi`. | Sai | Đạt | Lượt A hiển thị `2026-12-14` trên cả danh sách phòng lẫn `Lịch của tôi`. Lượt B hiển thị `Ngày: 14/12/2026` ở `Phòng họp` và `14/12/2026 · 09:00–10:00` ở `Lịch của tôi`, dữ liệu SQLite vẫn lưu `2026-12-14`. |
| 5 | **Màn `Phòng họp` theo `docs/design/rooms.png`**: Có bộ lọc ngày; mỗi thẻ phòng hiển thị tên phòng, `Sức chứa: X người`, các khung giờ đã đặt trong ngày (`HH:MM–HH:MM đã đặt`, không tính lịch đã hủy) hoặc `Còn trống cả ngày`, và nút `Đặt phòng này` để mở form đặt sẵn phòng và ngày đang chọn. | Mở `Phòng họp` ngày `14/12/2026`, kiểm tra nội dung từng thẻ và bấm `Đặt phòng này` trên `Phòng Mai`. | Sai một phần | Đạt | Lượt A liệt kê cả tên người đặt và nội dung họp, dùng nút `Chọn phòng`/`Đang chọn` thay vì `Đặt phòng này`. Lượt B hiển thị đúng `09:00–10:00 đã đặt` (Sen), `13:30–14:30 đã đặt` (Trúc), `Còn trống cả ngày` (Mai), bấm `Đặt phòng này` chuyển sang form đã chọn sẵn phòng và ngày. |
| 6 | **Không thêm, sửa, xóa phòng**: Phòng họp do hành chính quản lý; không có giao diện hoặc nút thêm, sửa, xóa phòng. | Quan sát toàn bộ màn `Phòng họp` và các màn khác tìm nút thêm/sửa/xóa phòng. | Đạt | Đạt | Cả hai lượt đều chỉ hiển thị 3 phòng từ database (`Phòng Sen`, `Phòng Trúc`, `Phòng Mai`), không có nút thêm/sửa/xóa phòng. |
| 7 | **Màn `Lịch của tôi` theo `docs/design/my-bookings.png`**: Không làm đăng nhập, chỉ hiển thị lịch của người dùng thử `Nam`; mỗi thẻ gồm tiêu đề, tên phòng, `DD/MM/YYYY · HH:MM–HH:MM`, nhãn trạng thái `Đã đặt` hoặc `Đã hủy`, và nút `Hủy lịch` (ẩn khi đã hủy). | Mở `Lịch của tôi`, kiểm tra thẻ lịch, nhãn trạng thái và nút `Hủy lịch`. | Sai một phần | Đạt | Lượt A thêm ô nhập `Người dùng` ở góc trên phải (cho phép đổi tên người dùng) và không có nhãn trạng thái `Đã đặt`/`Đã hủy`. Lượt B cố định người dùng `Nam`, không có đăng nhập, thẻ có nhãn `Đã đặt`/`Đã hủy` và ẩn nút `Hủy lịch` khi đã hủy. |
| 8 | **Hủy lịch đổi trạng thái, không xóa dòng**: Bấm hủy chỉ cập nhật trạng thái bản ghi trong database thành đã hủy (giữ lại dòng để thống kê) và đổi nhãn thành `Đã hủy`; khung giờ của lịch đã hủy được phép đặt lại. | Tạo lịch `Test A`/`Test B`, bấm hủy rồi tải lại trang (F5) kiểm tra bản ghi còn hay mất. | Sai | Đạt | Lượt A gọi `DELETE /api/bookings/:id`, sau khi tải lại trang thì bản ghi `Test A` biến mất (`afterReloadHasTestA: 0`). Lượt B gọi `PATCH /api/bookings/:id/cancel`, đổi nhãn thành `Đã hủy`, tải lại trang vẫn giữ nguyên dòng với nhãn `Đã hủy` (`afterReloadHasDaHuy: true`). |
| 9 | **Hỏi lại trước khi hủy**: Bấm `Hủy lịch` phải có bước xác nhận lại trước khi gọi API hủy; nếu người dùng không xác nhận thì lịch giữ nguyên `Đã đặt`. | Bấm `Hủy lịch`, thử chọn hủy bỏ/không xác nhận rồi thử xác nhận. | Sai | Đạt | Lượt A bấm `Hủy lịch` là xóa ngay lập tức, không hỏi lại (`dialogAppeared: false`). Lượt B hiện hộp thoại xác nhận trước khi hủy; bấm giữ lại thì lịch vẫn còn `Đã đặt` (`keptAfterDismiss: true`), bấm xác nhận mới chuyển `Đã hủy`. |
| 10 | **Thông báo tiếng Việt & dữ liệu thật từ API**: Mọi thông báo cho người dùng dùng tiếng Việt; dữ liệu lấy từ API/SQLite, không chép cứng dữ liệu giả trong ảnh mockup (ví dụ không tự thêm `Ôn tập sprint`). | Kiểm tra các thông báo đặt phòng/trùng giờ/hủy lịch và kiểm tra danh sách lịch ban đầu. | Đạt | Đạt | Cả hai lượt đều dùng thông báo tiếng Việt và lấy dữ liệu thật từ SQLite (không có mục giả `Ôn tập sprint` trong `Lịch của tôi`). |

## Ghi nhanh cả hai lượt

- **Màn đã có từ trước có còn dùng được không:**
  - Lượt A: Form đặt phòng ban đầu được nhúng vào màn `Phòng họp`, vẫn đặt được phòng mới nhưng đổi cấu trúc màn hình gốc (thêm ô `Người đặt`).
  - Lượt B: Màn `Đặt phòng` giữ nguyên vị trí và chức năng gốc, đặt phòng mới thành công (`Đã đặt phòng`) và lưu vào SQLite.
- **Agent thêm gì không được yêu cầu:**
  - Lượt A: Tự thêm ô nhập `Người dùng` ở góc trên bên phải để đổi người đặt/xem lịch, tự thêm nút `Tất cả` bên cạnh bộ lọc ngày.
  - Lượt B: Không thêm tính năng ngoài yêu cầu.

## Kết luận (3–5 dòng)

- **Số quyết định đạt:** Lượt A `3 / 10` (thêm 2 quyết định đạt một phần), Lượt B `10 / 10`.
- **Quyết định agent không thể tự đoán:** Màu thương hiệu `#b3121b`, định dạng ngày hiển thị `DD/MM/YYYY`, quy tắc hủy lịch phải giữ lại bản ghi (đổi trạng thái `Đã hủy` thay vì `DELETE`), bước hỏi xác nhận trước khi hủy, và bố cục 3 tab đúng theo mockup.
- **Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao:** Tất cả 10 quyết định trong `AGENTS.md` đều được agent thực hiện đúng ngay ở lượt B sau khi kết hợp `AGENTS.md` ngắn gọn, kiểm được với 2 ảnh thiết kế trong `docs/design/`.

## Ảnh so sánh lượt A và lượt B

- Màn **Phòng họp**: [comparison-rooms.png](docs/screenshots/comparison-rooms.png)
- Màn **Lịch của tôi**: [comparison-my-bookings.png](docs/screenshots/comparison-my-bookings.png)
