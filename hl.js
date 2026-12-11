const MYCLOSET_SYNC_URL = 'https://script.google.com/macros/s/AKfycbw-dWQxpXWHKnOaKkiGz_h6ccocAZwkLWLGt-UxBVQIKWjo3SatURIgk8hDnyHsrDg6/exec';

// Kéo dữ liệu mới nhất từ Google Sheet về
async function syncFromSheet(applyFn) {
  if (!MYCLOSET_SYNC_URL) return null;
  try {
    const res = await fetch(MYCLOSET_SYNC_URL, { method: 'GET' });
    const json = await res.json();
    if (json && json.ok && json.data) {
      if (typeof applyFn === 'function') applyFn(json.data);
      return json.data;
    }
  } catch (err) {
    console.warn('Không tải được dữ liệu từ Sheet:', err);
  }
  return null;
}

// Đẩy dữ liệu hiện tại lên Google Sheet
async function syncToSheet({ items, settings }) {
  if (!MYCLOSET_SYNC_URL) return false;
  try {
    const res = await fetch(MYCLOSET_SYNC_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        items: items || [],
        settings: settings || null,
        updatedAt: new Date().toISOString()
      })
    });
    const json = await res.json();
    return Boolean(json && json.ok);
  } catch (err) {
    console.warn('Không đẩy được dữ liệu lên Sheet:', err);
    return false;
  }
}