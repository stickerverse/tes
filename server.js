import express from 'express';
import fetch from 'node-fetch';
import bodyParser from 'body-parser';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(bodyParser.json({ limit: '5mb' }));

// Use hardcoded HF key for seamless user experience
function getHfKey(req) {
  return process.env.HF_API_KEY;
}

app.post('/generate-sticker', async (req, res) => {
  try {
    const { prompt } = req.body || {};
    if (!prompt) return res.status(400).json({ error: 'Missing prompt' });

    const HF_API_KEY = getHfKey(req);
    if (!HF_API_KEY) return res.status(401).json({ error: 'Missing Hugging Face API key' });

    // Default model (Stable Diffusion derivative). Can be swapped via env.
    const model = process.env.HF_MODEL || 'gsdf/Counterfeit-V2.5';
    const modelUrl = `https://api-inference.huggingface.co/models/${model}`;

    const response = await fetch(modelUrl, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ inputs: prompt })
    });

    const contentType = response.headers.get('content-type') || '';

    if (!response.ok) {
      const text = await response.text();
      return res.status(response.status).json({ error: text });
    }

    if (contentType.includes('application/json')) {
      // Some HF models return JSON with error or queued info
      const j = await response.json();
      if (j.error) return res.status(502).json({ error: j.error });
      return res.status(502).json({ error: 'Unexpected JSON response from model', details: j });
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const base64 = buffer.toString('base64');
    const dataUrl = `data:image/png;base64,${base64}`;

    res.json({ dataUrl });
  } catch (err) {
    console.error('Error generating sticker:', err);
    res.status(500).json({ error: 'Failed to generate image' });
  }
});

app.get('/', (req, res) => res.send('Sticker generator backend running!'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
