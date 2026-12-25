import type { AIItineraryPlan, Locale } from '@/src/types';

export interface GeneratePlanPayload {
  destination: string;
  days: number;
  budgetUzs: number;
  travelers: number;
  interests: string[];
  transport: string;
  accommodation: string;
  travelStyle: string;
  locale: Locale;
  notes?: string;
}

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export async function generateAIItinerary(
  payload: GeneratePlanPayload,
): Promise<{ plan: AIItineraryPlan; source: 'gemini-live'; generatedAt: string }> {
  const response = await fetch('/api/ai/plan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.error || 'Failed to generate itinerary from AI service.');
  }
  return body;
}

export async function sendAIChatMessage(
  messages: ChatTurn[],
  locale: Locale,
): Promise<{ reply: string }> {
  const response = await fetch('/api/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, locale }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.error || 'Failed to contact AI assistant.');
  }
  return body;
}

export async function checkApiHealth(): Promise<{ ok: boolean; aiConfigured: boolean }> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) return { ok: false, aiConfigured: false };
    return await res.json();
  } catch {
    return { ok: false, aiConfigured: false };
  }
}
