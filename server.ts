import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

type VoiceLang = 'english' | 'hinglish' | 'bengali';

interface VoiceScriptConfig {
  language: string;
  voice: string;
  style: string;
  text: string;
}

const VOICE_SCRIPTS: Record<VoiceLang, VoiceScriptConfig> = {
  english: {
    language: 'en-IN',
    voice: 'Kore',
    style:
      'Warm, soft-spoken, calm, and polite young Indian female medical clinic receptionist in Kolkata. Natural Indian English accent, gentle pacing, clear and reassuring, subtle warm smile, completely natural and human.',
    text: "Good evening, thank you for calling Apex Orthopaedic Clinic. Dr. Sen's OPD runs Monday to Saturday, 4 to 8 PM. I have sent a direct WhatsApp booking link to your mobile right now.",
  },
  hinglish: {
    language: 'hi-IN',
    voice: 'Kore',
    style:
      'Warm, soft-spoken, polite young Indian female medical clinic receptionist speaking natural conversational Hindi with everyday English clinic words. Gentle reassuring pace, subtle warm smile, completely natural and human.',
    text: 'नमस्ते, Aesthetic Skin and Hair Clinic में कॉल करने के लिए धन्यवाद। Doctor कल शाम पाँच बजे available हैं। मैंने आपके WhatsApp पर booking confirmation और location link भेज दिया है।',
  },
  bengali: {
    language: 'bn-IN',
    voice: 'Kore',
    style:
      'Warm, soft-spoken, polite young Bengali female medical clinic receptionist from Kolkata speaking natural gentle standard Kolkata Bengali. Calm reassuring pace, subtle warm smile, completely natural and human.',
    text: 'নমস্কার, কলকাতা ডেন্টাল সেন্টার থেকে বলছি। ডাক্তারবাবু পরশু বিকেল চারটে থেকে রাত আটটা পর্যন্ত থাকবেন। আমি আপনার হোয়াটসঅ্যাপে বুকিং লিংক পাঠিয়ে দিচ্ছি।',
  },
};

// Audio TTS requires v1beta (SDK 3.0+ defaults to v1).
const audioAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const audioCache = new Map<VoiceLang, { buffer: Buffer; mimeType: string }>();
const inFlightRequests = new Map<VoiceLang, Promise<{ buffer: Buffer; mimeType: string }>>();

async function synthesizeVoiceSample(lang: VoiceLang): Promise<{ buffer: Buffer; mimeType: string }> {
  const cached = audioCache.get(lang);
  if (cached) {
    return cached;
  }

  const existing = inFlightRequests.get(lang);
  if (existing) {
    return existing;
  }

  const script = VOICE_SCRIPTS[lang];

  const task = (async () => {
    const interaction = await audioAi.interactions.create({
      model: 'gemini-3.8-flash-lite-tts',
      input: [
        {
          type: 'text',
          text: script.text,
          annotations: [
            {
              type: 'speech_metadata',
              style: script.style,
            },
          ],
        },
      ],
      response_format: { type: 'audio' },
      generation_config: {
        speech_config: [
          {
            language: script.language,
            voice: script.voice,
          },
        ],
      },
      store: false,
    });

    const audio = interaction.output_audio;
    if (!audio?.data) {
      throw new Error('Voice synthesis returned no audio data.');
    }

    const result = {
      buffer: Buffer.from(audio.data, 'base64'),
      mimeType: audio.mime_type || 'audio/wav',
    };

    audioCache.set(lang, result);
    return result;
  })();

  inFlightRequests.set(lang, task);

  try {
    return await task;
  } finally {
    inFlightRequests.delete(lang);
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json());

  app.get('/api/voice-sample', async (req, res) => {
    const rawLang = typeof req.query.lang === 'string' ? req.query.lang.trim().toLowerCase() : '';

    if (!Object.prototype.hasOwnProperty.call(VOICE_SCRIPTS, rawLang)) {
      res.status(400).json({
        error: 'Invalid language. Supported values are: english, hinglish, bengali.',
      });
      return;
    }

    if (!process.env.GEMINI_API_KEY) {
      res.status(503).json({
        error: 'Voice sample service is temporarily unavailable.',
      });
      return;
    }

    const lang = rawLang as VoiceLang;

    try {
      const { buffer, mimeType } = await synthesizeVoiceSample(lang);
      res.setHeader('Content-Type', mimeType);
      res.setHeader('Content-Length', String(buffer.length));
      res.setHeader('Cache-Control', 'public, max-age=86400');
      res.status(200).send(buffer);
    } catch (error) {
      console.error(`Voice sample synthesis failed for "${lang}":`, error);
      const status =
        typeof (error as { status?: number })?.status === 'number'
          ? (error as { status: number }).status
          : 500;
      const safeStatus = status >= 400 && status < 600 ? status : 500;
      res.status(safeStatus).json({
        error: 'Unable to generate the voice sample right now. Please try again.',
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'Not found' });
        return;
      }
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${port}`);
  });
}

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
