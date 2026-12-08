/**
 * Phần B. Đếm việc quá hạn của từng người phụ trách tại thời điểm now.
 * @param {Array} tasks danh sách việc
 * @param {Date} now thời điểm xem báo cáo
 * @returns {Object} số việc quá hạn theo tên người, ví dụ { Nam: 2, 'Chưa giao': 1 }
 */
function todayStr(now) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function countOverdueByAssignee(tasks, now) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new Error('Thời điểm không hợp lệ');
  }
  const today = todayStr(now);
  const result = {};
  for (const t of tasks) {
    if (t.done === true) continue;
    if (typeof t.due !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.due) || t.due >= today) continue;
    const name = typeof t.assignee === 'string' ? t.assignee.trim() : '';
    const key = name === '' ? 'Chưa giao' : name;
    result[key] = (result[key] || 0) + 1;
  }
  return result;
}
module.exports = { countOverdueByAssignee };
