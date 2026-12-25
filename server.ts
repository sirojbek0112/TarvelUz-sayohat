import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 3000);
const isProd = process.env.NODE_ENV === 'production';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
});

const app = express();
app.use(express.json({ limit: '1mb' }));

const planRequestSchema = z.object({
  destination: z.string().min(2).max(120),
  days: z.number().int().min(1).max(14),
  budgetUzs: z.number().min(200000).max(500000000),
  travelers: z.number().int().min(1).max(20),
  interests: z.array(z.string().max(60)).max(12).default([]),
  transport: z.string().max(80).default('Afrosiyob train'),
  accommodation: z.string().max(80).default('Boutique hotel'),
  travelStyle: z.string().max(80).default('Cultural & comfortable'),
  locale: z.enum(['uz', 'ru', 'en']).default('en'),
  notes: z.string().max(600).optional(),
});

const chatRequestSchema = z.object({
  locale: z.enum(['uz', 'ru', 'en']).default('en'),
  messages: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().min(1).max(2000),
      }),
    )
    .min(1)
    .max(20),
});

function getLanguageName(locale: 'uz' | 'ru' | 'en'): string {
  if (locale === 'uz') return 'Uzbek (Latin script, natural modern Uzbek)';
  if (locale === 'ru') return 'Russian (natural modern Russian)';
  return 'English';
}

function mapGeminiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('401') || raw.includes('403')) {
    return {
      status: 403,
      message: 'AI service authorization failed. Please check GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'AI request quota temporarily exceeded. Please wait a moment and try again.',
    };
  }
  if (!process.env.GEMINI_API_KEY) {
    return {
      status: 503,
      message: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets to enable live AI itineraries.',
    };
  }
  return {
    status: 502,
    message: 'Unable to generate the travel plan right now. Please try again.',
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'traveluz-api', aiConfigured: Boolean(process.env.GEMINI_API_KEY) });
});

app.post('/api/ai/plan', async (req, res) => {
  const parsed = planRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid itinerary request.', details: parsed.error.flatten() });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
    });
    return;
  }

  const data = parsed.data;
  const language = getLanguageName(data.locale);

  const systemInstruction = `You are TravelUz AI Concierge, an expert Uzbekistan travel architect.
Create realistic, accurate, practical Uzbekistan itineraries in ${language}.
Use genuine Uzbekistan landmarks, cities, cuisine, regional dishes, Afrosiyob/Sharq trains, local hotels/guesthouses (labeled clearly as recommendations), and realistic approximate costs in UZS (Uzbek Som).
Be clear that prices are estimates. Do not invent fake booking URLs or claim live real-time availability.
Keep every text field strictly in ${language}.`;

  const prompt = `Build a ${data.days}-day itinerary for ${data.destination}, Uzbekistan.
- Travelers: ${data.travelers}
- Total target budget: ${data.budgetUzs.toLocaleString('en-US')} UZS
- Interests: ${data.interests.length ? data.interests.join(', ') : 'History, architecture, local cuisine'}
- Transport preference: ${data.transport}
- Accommodation preference: ${data.accommodation}
- Travel style: ${data.travelStyle}
${data.notes ? `- Additional traveler notes: ${data.notes}` : ''}

Return a strictly structured JSON object matching the schema.`;

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: prompt,
      system_instruction: systemInstruction,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            title: { type: 'string' },
            summary: { type: 'string' },
            destination: { type: 'string' },
            durationDays: { type: 'integer' },
            estimatedTotalUzs: { type: 'integer' },
            bestTimeNote: { type: 'string' },
            days: {
              type: 'array',
              items: {
                type: 'object',
                properties: {
                  day: { type: 'integer' },
                  theme: { type: 'string' },
                  morning: { type: 'string' },
                  afternoon: { type: 'string' },
                  evening: { type: 'string' },
                  recommendedHotel: { type: 'string' },
                  recommendedRestaurants: {
                    type: 'array',
                    items: { type: 'string' },
                  },
                  transportNote: { type: 'string' },
                  estimatedCostUzs: { type: 'integer' },
                  coordinates: {
                    type: 'object',
                    properties: {
                      lat: { type: 'number' },
                      lng: { type: 'number' },
                    },
                    required: ['lat', 'lng'],
                  },
                },
                required: [
                  'day',
                  'theme',
                  'morning',
                  'afternoon',
                  'evening',
                  'recommendedHotel',
                  'recommendedRestaurants',
                  'transportNote',
                  'estimatedCostUzs',
                  'coordinates',
                ],
              },
            },
            costBreakdown: {
              type: 'object',
              properties: {
                accommodationUzs: { type: 'integer' },
                transportUzs: { type: 'integer' },
                foodUzs: { type: 'integer' },
                ticketsAndGuidesUzs: { type: 'integer' },
                otherUzs: { type: 'integer' },
              },
              required: [
                'accommodationUzs',
                'transportUzs',
                'foodUzs',
                'ticketsAndGuidesUzs',
                'otherUzs',
              ],
            },
            practicalTips: {
              type: 'array',
              items: { type: 'string' },
            },
          },
          required: [
            'title',
            'summary',
            'destination',
            'durationDays',
            'estimatedTotalUzs',
            'bestTimeNote',
            'days',
            'costBreakdown',
            'practicalTips',
          ],
        },
      },
    });

    const rawText = interaction.output_text?.trim();
    if (!rawText) {
      res.status(502).json({ error: 'Empty response received from AI service.' });
      return;
    }

    const plan = JSON.parse(rawText);
    res.json({ plan, generatedAt: new Date().toISOString(), source: 'gemini-live' });
  } catch (err) {
    const mapped = mapGeminiError(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

app.post('/api/ai/chat', async (req, res) => {
  const parsed = chatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid chat message payload.' });
    return;
  }

  if (!process.env.GEMINI_API_KEY) {
    res.status(503).json({
      error: 'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets.',
    });
    return;
  }

  const language = getLanguageName(parsed.data.locale);
  const systemInstruction = `You are TravelUz AI Travel Assistant specializing exclusively in Uzbekistan tourism, Silk Road cities, trains (Afrosiyob, Sharq), regional cuisine, etiquette, budgets in UZS, weather seasons, and practical travel planning.
Always answer concisely, warmly, and practically in ${language}. Avoid inventing live booking availability or fake prices—state estimates clearly.`;

  const inputBlocks = parsed.data.messages.map((m) => ({
    type: m.role === 'user' ? ('user_input' as const) : ('model_output' as const),
    content: [{ type: 'text' as const, text: m.content }],
  }));

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      input: inputBlocks,
      system_instruction: systemInstruction,
      store: false,
    });

    const reply = interaction.output_text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'Empty response received from AI service.' });
      return;
    }

    res.json({ reply });
  } catch (err) {
    const mapped = mapGeminiError(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

async function startServer() {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TravelUz server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start TravelUz server:', err);
  process.exit(1);
});
