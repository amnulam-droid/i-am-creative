const express = require('express');
const OpenAI = require('openai');
const path = require('path');

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, app: 'i,Am creative', aiConfigured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post('/api/generate', async (req, res) => {
  try {
    const { mode, topic, duration, style, platform, language } = req.body || {};
    if (!topic || !String(topic).trim()) {
      return res.status(400).json({ error: 'Masukkan tema atau ide konten terlebih dahulu.' });
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: 'Mesin AI belum diaktifkan. Tambahkan OPENAI_API_KEY di Environment Render.' });
    }

    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const prompt = [
      'Kamu adalah penulis dan produser konten video profesional untuk kreator Indonesia.',
      `Tugas: ${mode || 'Buat paket konten video lengkap'}.`,
      `Tema/ide: ${topic}`,
      `Durasi: ${duration || '30 detik'}`,
      `Gaya: ${style || 'menarik dan sinematik'}`,
      `Platform: ${platform || 'TikTok'}`,
      `Bahasa: ${language || 'Bahasa Indonesia'}`,
      'Susun hasil dengan judul, hook, alur adegan bertimestamp, narasi/dialog, prompt gambar per adegan, prompt video AI, ending, caption, dan hashtag. Sesuaikan dengan jenis tugas. Berikan hasil praktis dan siap disalin.'
    ].join('\n');

    const completion = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Kamu adalah asisten kreatif yang membantu membuat konten orisinal, jelas, dan siap produksi.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.8
    });
    res.json({ result: completion.choices?.[0]?.message?.content || 'Belum ada hasil.' });
  } catch (error) {
    console.error('Generation error:', error.message);
    res.status(500).json({ error: 'Gagal membuat konten. Periksa konfigurasi API dan coba lagi.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`i,Am creative running on port ${port}`));
