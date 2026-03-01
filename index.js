const express = require('express');
const ytdlp = require('yt-dlp-exec');

const app = express();

app.get('/api/info', async (req, res) => {
  const url = req.query.url;
  if (!url) return res.status(400).json({ error: 'url query parameter required' });

  try {
    // ytdlp will download the binary automatically on first run
    const info = await ytdlp(url, {
      dumpJson: true,
      noWarnings: true,
      preferFreeFormats: true,
      skipDownload: true,
    });
    res.json(info);
  } catch (err) {
    console.error('yt-dlp error', err);
    res.status(500).json({ error: err.message || String(err) });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Extractor listening on port ${PORT}`);
});
