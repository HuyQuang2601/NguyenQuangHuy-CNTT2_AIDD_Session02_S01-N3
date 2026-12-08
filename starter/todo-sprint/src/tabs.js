/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const c = typeof current === 'string' ? current.trim().toLowerCase() : '';
  const active = c === 'active' || c === 'done' ? c : 'all';
  const doneCount = tasks.filter(t => t.done === true).length;
  const tabs = [
    ['all', 'Tất cả', tasks.length],
    ['active', 'Đang làm', tasks.length - doneCount],
    ['done', 'Đã xong', doneCount],
  ];
  return tabs.map(([key, label, n]) => {
    const text = `${label} (${n})`;
    return key === active ? `[${text}]` : text;
  }).join(' · ');
}
module.exports = { renderTabs };
