const form = document.getElementById('creator-form');
const submitBtn = document.getElementById('submit-btn');
const loading = document.getElementById('loading');
const empty = document.getElementById('empty');
const result = document.getElementById('result');
const errorBox = document.getElementById('error');
const copyBtn = document.getElementById('copy-btn');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  empty.hidden = true; result.hidden = true; errorBox.hidden = true;
  loading.hidden = false; submitBtn.disabled = true; submitBtn.textContent = 'Sedang membuat...';
  copyBtn.disabled = true;
  const payload = {
    mode: document.getElementById('mode').value,
    topic: document.getElementById('topic').value.trim(),
    duration: document.getElementById('duration').value,
    platform: document.getElementById('platform').value,
    style: document.getElementById('style').value,
    language: 'Bahasa Indonesia'
  };
  try {
    const response = await fetch('/api/generate', {
      method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Terjadi kesalahan.');
    result.textContent = data.result;
    result.hidden = false;
    copyBtn.disabled = false;
  } catch (err) {
    errorBox.textContent = err.message;
    errorBox.hidden = false;
  } finally {
    loading.hidden = true; submitBtn.disabled = false;
    submitBtn.innerHTML = '<span>✦</span> Buat dengan AI <span class="arrow">→</span>';
  }
});
copyBtn.addEventListener('click', async () => {
  await navigator.clipboard.writeText(result.textContent);
  copyBtn.textContent = 'Tersalin ✓';
  setTimeout(() => copyBtn.textContent = 'Salin hasil', 1600);
});
