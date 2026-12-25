import { useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Compass, Send, Save, Download, Printer, Trash2, Loader2 } from 'lucide-react';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney } from '@/src/lib/format';
import { generateAIItinerary, sendAIChatMessage, type ChatTurn } from '@/src/lib/apiClient';
import { LeafletMap } from '@/src/components/shared/LeafletMap';
import type { AIItineraryPlan } from '@/src/types';

const INTEREST_OPTIONS = [
  'Timurid architecture',
  'Local cuisine & plov',
  'Artisan ceramics & silk',
  'Photography',
  'Mountains & nature',
  'Bazaars & crafts',
];

export function AIPlannerPage() {
  const { locale, currency, savedItineraries, saveItinerary, removeItinerary, pushToast } = useTravelStore();
  const t = getMessages(locale);

  const [activeTab, setActiveTab] = useState<'form' | 'chat' | 'history'>('form');
  const [destination, setDestination] = useState('Samarkand & Bukhara');
  const [days, setDays] = useState(3);
  const [budgetUzs, setBudgetUzs] = useState(2000000);
  const [travelers, setTravelers] = useState(2);
  const [interests, setInterests] = useState<string[]>(['Timurid architecture', 'Local cuisine & plov']);
  const [transport, setTransport] = useState('Afrosiyob train');
  const [accommodation, setAccommodation] = useState('Boutique courtyard hotel');
  const [travelStyle, setTravelStyle] = useState('Balanced cultural');
  const [notes, setNotes] = useState('');

  const [generating, setGenerating] = useState(false);
  const [planError, setPlanError] = useState('');
  const [plan, setPlan] = useState<AIItineraryPlan | null>(null);

  // Chat state
  const [chatHistory, setChatHistory] = useState<ChatTurn[]>([
    {
      role: 'assistant',
      content:
        locale === 'uz'
          ? 'Salom! Men TravelUz AI maslahatchisiman. O‘zbekiston bo‘ylab poyezdlar, marshrutlar, oshxonalar va byudjet bo‘yicha savolingizni bering.'
          : locale === 'ru'
          ? 'Здравствуйте! Я AI-консультант TravelUz. Спрашивайте о поездах «Афросиаб», маршрутах, плове, сезонах и бюджете поездки по Узбекистану.'
          : 'Hello! I am the TravelUz AI Travel Assistant. Ask me anything about Uzbekistan routes, Afrosiyob rail, regional dishes, seasons, or budgets.',
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState('');

  const toggleInterest = (val: string) => {
    setInterests((prev) => (prev.includes(val) ? prev.filter((i) => i !== val) : [...prev, val]));
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);
    setPlanError('');
    try {
      const res = await generateAIItinerary({
        destination,
        days,
        budgetUzs,
        travelers,
        interests,
        transport,
        accommodation,
        travelStyle,
        locale,
        notes: notes.trim() || undefined,
      });
      setPlan(res.plan);
      pushToast(t.ai.savePlan, 'success');
    } catch (err) {
      setPlanError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = () => {
    if (!plan) return;
    saveItinerary(plan, 'gemini-live');
    pushToast(t.common.saved, 'success');
  };

  const handleExportJson = () => {
    if (!plan) return;
    const blob = new Blob([JSON.stringify(plan, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `traveluz-itinerary-${plan.durationDays}d.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const sendChat = async (text: string) => {
    const clean = text.trim();
    if (!clean || chatLoading) return;
    const nextHistory: ChatTurn[] = [...chatHistory, { role: 'user', content: clean }];
    setChatHistory(nextHistory);
    setChatInput('');
    setChatError('');
    setChatLoading(true);
    try {
      const res = await sendAIChatMessage(nextHistory, locale);
      setChatHistory([...nextHistory, { role: 'assistant', content: res.reply }]);
    } catch (err) {
      setChatError(err instanceof Error ? err.message : t.common.errorGeneric);
    } finally {
      setChatLoading(false);
    }
  };

  const chartData = plan
    ? [
        { name: 'Stay', amount: plan.costBreakdown.accommodationUzs },
        { name: 'Rail', amount: plan.costBreakdown.transportUzs },
        { name: 'Food', amount: plan.costBreakdown.foodUzs },
        { name: 'Tickets', amount: plan.costBreakdown.ticketsAndGuidesUzs },
        { name: 'Other', amount: plan.costBreakdown.otherUzs },
      ]
    : [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-4xl">
            {t.ai.title}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.ai.subtitle}</p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#F3F5F7] dark:bg-[#142235] p-1 w-fit">
          {([
            ['form', t.ai.formTab],
            ['chat', t.ai.chatTab],
            ['history', `${t.ai.historyTab} (${savedItineraries.length})`],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                activeTab === key
                  ? 'bg-white dark:bg-[#123B5D] text-[#123B5D] dark:text-white shadow-sm'
                  : 'text-[#172B3A]/70 dark:text-[#F5F7FA]/70'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'form' && (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[400px_1fr]">
          <form onSubmit={handleGenerate} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 space-y-4 h-fit">
            <label className="block text-sm">
              <span className="font-medium block mb-1">{t.ai.destination}</span>
              <input required value={destination} onChange={(e) => setDestination(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="block text-sm">
                <span className="font-medium block mb-1">{t.ai.duration}</span>
                <input type="number" min={1} max={14} value={days} onChange={(e) => setDays(Number(e.target.value))} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm tabular-nums" />
              </label>
              <label className="block text-sm">
                <span className="font-medium block mb-1">{t.ai.travelers}</span>
                <input type="number" min={1} max={16} value={travelers} onChange={(e) => setTravelers(Number(e.target.value))} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm tabular-nums" />
              </label>
            </div>
            <label className="block text-sm">
              <span className="font-medium block mb-1">{t.ai.budget}</span>
              <input type="number" min={200000} step={100000} value={budgetUzs} onChange={(e) => setBudgetUzs(Number(e.target.value))} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm tabular-nums" />
            </label>
            <div>
              <span className="text-sm font-medium block mb-2">{t.ai.interests}</span>
              <div className="flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleInterest(opt)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      interests.includes(opt)
                        ? 'bg-[#123B5D] border-[#123B5D] text-white dark:bg-[#C8A45D] dark:border-[#C8A45D] dark:text-[#0B1420]'
                        : 'bg-white dark:bg-[#0B1420] border-[#123B5D]/15 dark:border-white/15'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
            <label className="block text-sm">
              <span className="font-medium block mb-1">{t.ai.transport}</span>
              <select value={transport} onChange={(e) => setTransport(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm">
                <option>Afrosiyob train</option>
                <option>Private car & driver</option>
                <option>Domestic flights + rail</option>
                <option>Shared taxi & metro</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="font-medium block mb-1">{t.ai.accommodation}</span>
              <select value={accommodation} onChange={(e) => setAccommodation(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm">
                <option>Boutique courtyard hotel</option>
                <option>Family guesthouse</option>
                <option>5-star luxury hotel</option>
                <option>Budget hostel</option>
              </select>
            </label>
            <label className="block text-sm">
              <span className="font-medium block mb-1">{t.ai.style}</span>
              <input value={travelStyle} onChange={(e) => setTravelStyle(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
            </label>
            <label className="block text-sm">
              <span className="font-medium block mb-1">{t.ai.notes}</span>
              <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder={t.ai.notesPlaceholder} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
            </label>
            <button
              type="submit"
              disabled={generating}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-[#123B5D] py-3 text-sm font-semibold text-white hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420] disabled:opacity-60"
            >
              {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Compass className="h-4 w-4" />}
              <span>{generating ? t.ai.generating : t.ai.generateButton}</span>
            </button>
          </form>

          <div>
            {planError && (
              <div className="mb-6 rounded-lg border border-red-300 dark:border-red-900 bg-red-50 dark:bg-red-950/40 p-4 text-sm text-red-800 dark:text-red-200">
                {planError}
              </div>
            )}

            {!plan && !generating && (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-lg border border-dashed border-[#123B5D]/20 dark:border-white/20 p-10 text-center">
                <Compass className="h-10 w-10 text-[#C8A45D]" />
                <h2 className="mt-4 font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                  {t.ai.title}
                </h2>
                <p className="mt-2 max-w-md text-sm text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                  {t.ai.suggestedPrompts[0]}
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDestination('Samarkand');
                      setDays(3);
                      setBudgetUzs(2000000);
                    }}
                    className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-3 py-1.5 text-xs font-medium hover:border-[#C8A45D]"
                  >
                    3 days · Samarkand · 2M UZS
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDestination('Tashkent, Samarkand, Bukhara');
                      setDays(7);
                      setBudgetUzs(7500000);
                    }}
                    className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-3 py-1.5 text-xs font-medium hover:border-[#C8A45D]"
                  >
                    7 days · Silk Road Rail
                  </button>
                </div>
              </div>
            )}

            {generating && (
              <div className="flex min-h-[420px] flex-col items-center justify-center rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/50 dark:bg-[#142235]/60 p-10">
                <Loader2 className="h-8 w-8 animate-spin text-[#C8A45D]" />
                <p className="mt-4 text-sm font-medium text-[#123B5D] dark:text-[#DFC48B]">{t.ai.generating}</p>
              </div>
            )}

            {plan && !generating && (
              <div className="space-y-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between border-b border-[#123B5D]/10 dark:border-white/10 pb-6">
                  <div>
                    <div className="text-xs text-[#C8A45D] font-semibold">
                      {plan.destination} · {plan.durationDays} {t.common.days} · {formatMoney(plan.estimatedTotalUzs, locale, currency)}
                    </div>
                    <h2 className="mt-1 font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
                      {plan.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75">{plan.summary}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button type="button" onClick={handleSave} className="inline-flex items-center gap-1.5 rounded-md bg-[#123B5D] px-3 py-2 text-xs font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
                      <Save className="h-3.5 w-3.5" /><span>{t.ai.savePlan}</span>
                    </button>
                    <button type="button" onClick={handleExportJson} className="inline-flex items-center gap-1.5 rounded-md border border-[#123B5D]/20 dark:border-white/20 px-3 py-2 text-xs font-semibold">
                      <Download className="h-3.5 w-3.5" /><span>{t.ai.exportJson}</span>
                    </button>
                    <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-md border border-[#123B5D]/20 dark:border-white/20 px-3 py-2 text-xs font-semibold">
                      <Printer className="h-3.5 w-3.5" /><span>{t.ai.printPlan}</span>
                    </button>
                  </div>
                </div>

                {/* Day-by-day */}
                <div className="space-y-5">
                  {plan.days.map((d) => (
                    <div key={d.day} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#DFC48B]">
                          {t.ai.dayLabel} {d.day}: {d.theme}
                        </h3>
                        <span className="tabular-nums text-xs font-semibold text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                          {formatMoney(d.estimatedCostUzs, locale, currency)}
                        </span>
                      </div>
                      <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-[#172B3A]/85 dark:text-[#F5F7FA]/85">
                        <p><strong>{t.ai.morning}:</strong> {d.morning}</p>
                        <p><strong>{t.ai.afternoon}:</strong> {d.afternoon}</p>
                        <p><strong>{t.ai.evening}:</strong> {d.evening}</p>
                      </div>
                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-t border-[#123B5D]/10 dark:border-white/10 pt-3 text-xs text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
                        <span><strong>{t.ai.recommendedStay}:</strong> {d.recommendedHotel}</span>
                        <span><strong>{t.ai.recommendedDining}:</strong> {d.recommendedRestaurants.join(', ')}</span>
                        <span><strong>{t.ai.transportNote}:</strong> {d.transportNote}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cost Chart + Map */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5">
                    <h3 className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-4">
                      {t.ai.costBreakdown}
                    </h3>
                    <div className="h-56 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                          <YAxis tick={{ fontSize: 11 }} />
                          <Tooltip formatter={(val) => formatMoney(Number(val), locale, currency)} />
                          <Bar dataKey="amount" fill="#C8A45D" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <LeafletMap
                    markers={plan.days.map((d) => ({
                      id: `ai-d-${d.day}`,
                      lat: d.coordinates.lat,
                      lng: d.coordinates.lng,
                      title: `${t.ai.dayLabel} ${d.day}: ${d.theme}`,
                      subtitle: d.recommendedHotel,
                      category: 'destination',
                    }))}
                    polyline={plan.days.map((d) => [d.coordinates.lat, d.coordinates.lng])}
                    heightClass="h-[280px]"
                  />
                </div>

                <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-5">
                  <h3 className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-2">
                    {t.ai.practicalTips}
                  </h3>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
                    {plan.practicalTips.map((tip, i) => <li key={i}>{tip}</li>)}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'chat' && (
        <div className="mt-8 mx-auto max-w-3xl rounded-lg border border-[#123B5D]/15 dark:border-white/10 bg-white dark:bg-[#142235] overflow-hidden">
          <div className="h-[440px] overflow-y-auto p-5 space-y-4">
            {chatHistory.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                  m.role === 'user'
                    ? 'ml-auto bg-[#123B5D] text-white'
                    : 'bg-[#F3F5F7] dark:bg-[#0B1420] text-[#172B3A] dark:text-[#F5F7FA]'
                }`}
              >
                {m.content}
              </div>
            ))}
            {chatLoading && (
              <div className="inline-flex items-center gap-2 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                <Loader2 className="h-3.5 w-3.5 animate-spin" /><span>{t.common.loading}</span>
              </div>
            )}
          </div>
          {chatError && <p className="px-5 pb-2 text-xs text-red-600 dark:text-red-400">{chatError}</p>}
          <div className="border-t border-[#123B5D]/10 dark:border-white/10 p-3 flex flex-wrap gap-2 bg-[#F3F5F7]/50 dark:bg-[#0B1420]/50">
            {t.ai.suggestedPrompts.slice(0, 3).map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendChat(prompt)}
                className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#142235] px-2.5 py-1 text-xs hover:border-[#C8A45D]"
              >
                {prompt}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendChat(chatInput);
            }}
            className="flex gap-2 border-t border-[#123B5D]/10 dark:border-white/10 p-3"
          >
            <input
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={t.ai.chatPlaceholder}
              className="flex-1 rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm focus:border-[#C8A45D] focus:outline-none"
            />
            <button
              type="submit"
              disabled={chatLoading}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#123B5D] px-4 py-2 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
            >
              <Send className="h-4 w-4" /><span>{t.ai.chatSend}</span>
            </button>
          </form>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="mt-8">
          {savedItineraries.length === 0 ? (
            <div className="rounded-lg border border-dashed border-[#123B5D]/20 dark:border-white/20 p-12 text-center">
              <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.ai.emptyHistory}</h2>
              <p className="mt-1 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.ai.emptyHistorySub}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {savedItineraries.map((entry) => (
                <div key={entry.id} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-xs text-[#C8A45D] font-semibold">
                        {entry.plan.destination} · {entry.plan.durationDays} {t.common.days}
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                        {entry.plan.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItinerary(entry.id)}
                      aria-label={t.common.delete}
                      className="text-[#172B3A]/50 hover:text-red-600"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2 text-sm text-[#172B3A]/75 dark:text-[#F5F7FA]/75">{entry.plan.summary}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setPlan(entry.plan);
                      setActiveTab('form');
                    }}
                    className="mt-4 text-xs font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline"
                  >
                    {t.common.details} →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
