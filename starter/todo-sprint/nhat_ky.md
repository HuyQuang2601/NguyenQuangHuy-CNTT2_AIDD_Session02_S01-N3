# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | 95470ed | Không dùng agent | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Tự viết filterByStatus trong src/filters.js; 3 test phần A qua; thử node -e: ' Done ' ra T3, không truyền/null/'xyz' ra đủ 6 việc mảng mới, ' ACTIVE ' ra T1,T2,T4,T5,T6 |
| 2 | B | b66cbfc | Không dùng agent | src/report.js | tests 14, pass 9, fail 5 | Giữ | Tự viết countOverdueByAssignee trong src/report.js; 2 test phần B qua; thử node -e: now=07/12 9h ra {Nam:2,'Chưa giao':1}, now=08/12 0:30 ra {Nam:2,Linh:1,'Chưa giao':1}; now không hợp lệ ném 'Thời điểm không hợp lệ'; dữ liệu xấu (done:'false', assignee '  Nam  ', due rỗng) đếm đúng |
| 3 | C | 5df5e6d | Không dùng agent | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Tự viết renameTask trong src/tasks.js; 3 test phần C qua; thử node -e: '  Họp mới  ' lưu 'Họp mới', danh sách gốc giữ 'Họp nhóm', trả mảng mới; null/123/'   ' ném 'Tiêu đề phải là chuỗi khác rỗng', 61 ký tự ném 'Tiêu đề tối đa 60 ký tự', 60 ký tự ok, id T9 ném 'Không có việc T9' |
| - | D | 65cc9dc | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Tự viết renderTabs trong src/tabs.js; 2 test phần D qua; thử node -e: 'ACTIVE' ra 'Tất cả (6) · [Đang làm (5)] · Đã xong (1)', ' done ' chọn Đã xong, 'xyz'/không truyền chọn Tất cả |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Không dùng agent (tự viết theo đúng quy tắc phần A trong đề bài): cài đặt `filterByStatus(tasks, status)` trong `src/filters.js` — status cắt khoảng trắng hai đầu, không phân biệt hoa thường; 'done' trả việc `done === true`, 'active' trả việc còn lại, mọi giá trị khác trả mảng mới chứa mọi việc; không đổi danh sách gốc.

### Lượt 2

Không dùng agent (tự viết theo đúng quy tắc phần B trong đề bài): cài đặt `countOverdueByAssignee(tasks, now)` trong `src/report.js` — chỉ đếm việc chưa xong (`done !== true`) có `due` dạng YYYY-MM-DD trước ngày của `now` theo giờ máy; tên người cắt khoảng trắng, trống thì ghi 'Chưa giao'; `now` không hợp lệ ném `Error('Thời điểm không hợp lệ')`; không đổi danh sách gốc.

### Lượt 3

Không dùng agent (tự viết theo đúng quy tắc phần C trong đề bài): cài đặt `renameTask(list, id, newTitle)` trong `src/tasks.js` — trả danh sách mới với việc `id` đổi tiêu đề đã trim; ném `Error` đúng thông báo: 'Tiêu đề phải là chuỗi khác rỗng', 'Tiêu đề tối đa 60 ký tự', `Không có việc ${id}`; danh sách gốc không đổi.
