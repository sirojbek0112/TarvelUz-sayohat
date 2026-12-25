import { useState } from 'react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Download } from 'lucide-react';
import {
  DESTINATIONS,
  GUIDES,
  HOTELS,
  INITIAL_AUDIT_LOGS,
  MONTHLY_ANALYTICS,
  RESTAURANTS,
} from '@/src/data/mockData';
import { EVENTS } from '@/src/data/ecosystemData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, getText } from '@/src/lib/format';

export function AdminPanelPage() {
  const { locale, currency, bookings, communityPosts, moderatePost, updateBookingStatus, pushToast } = useTravelStore();
  const t = getMessages(locale);

  const [tab, setTab] = useState<'overview' | 'catalog' | 'events' | 'translations' | 'bookings' | 'moderation' | 'audit'>('overview');

  const grossVolume = bookings.reduce((s, b) => s + b.totalUzs, 0);

  const exportCsv = () => {
    const rows = [
      ['Reference', 'Guest', 'Service', 'Status', 'TotalUZS'],
      ...bookings.map((b) => [b.reference, b.guestName, b.itemTitle, b.status, String(b.totalUzs)]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'traveluz-bookings-demo.csv';
    a.click();
    URL.revokeObjectURL(url);
    pushToast('CSV report exported.', 'success');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#123B5D]/10 dark:border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-semibold text-[#C8A45D]">{t.common.demoBadge}</div>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
            {t.admin.title}
          </h1>
          <p className="mt-1 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.admin.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center gap-2 rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm font-semibold whitespace-nowrap"
        >
          <Download className="h-4 w-4" /><span>{t.admin.exportCsv}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {([
          ['overview', t.admin.overview],
          ['catalog', t.admin.catalog],
          ['events', locale === 'uz' ? 'Tadbirlar' : locale === 'ru' ? 'События' : 'Events'],
          ['translations', locale === 'uz' ? 'Tarjimalar' : locale === 'ru' ? 'Переводы' : 'Translations'],
          ['bookings', t.admin.bookings],
          ['moderation', t.admin.moderation],
          ['audit', t.admin.audit],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-md px-4 py-2 text-sm font-semibold border transition-colors ${
              tab === key
                ? 'bg-[#123B5D] border-[#123B5D] text-white dark:bg-[#C8A45D] dark:border-[#C8A45D] dark:text-[#0B1420]'
                : 'border-[#123B5D]/15 dark:border-white/15'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="space-y-8">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: t.admin.totalUsers, value: '4,820 (demo)' },
              { label: t.admin.activePartners, value: String(HOTELS.length + RESTAURANTS.length + GUIDES.length) },
              { label: t.admin.totalBookings, value: String(bookings.length) },
              { label: t.admin.grossVolume, value: formatMoney(grossVolume, locale, currency) },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5">
                <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{k.label}</div>
                <div className="mt-2 tabular-nums font-display text-xl font-extrabold text-[#123B5D] dark:text-[#DFC48B]">{k.value}</div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
            <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-4">
              Booking & Visitor Trends (Sample Series)
            </h2>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MONTHLY_ANALYTICS}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="bookings" stroke="#123B5D" fill="#C8A45D" fillOpacity={0.28} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'catalog' && (
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#123B5D]/10 dark:border-white/10 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
              <tr>
                <th className="py-2 pr-4">Destination</th>
                <th className="py-2 pr-4">City</th>
                <th className="py-2 pr-4">Category</th>
                <th className="py-2 pr-4 text-right">Ticket</th>
                <th className="py-2 text-right">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
              {DESTINATIONS.map((d) => (
                <tr key={d.id}>
                  <td className="py-3 pr-4 font-medium">{getText(d.name, locale)}</td>
                  <td className="py-3 pr-4">{getText(d.city, locale)}</td>
                  <td className="py-3 pr-4 capitalize text-xs">{d.category}</td>
                  <td className="py-3 pr-4 text-right tabular-nums">{d.ticketPriceUzs === 0 ? t.common.freeEntry : formatMoney(d.ticketPriceUzs, locale, currency)}</td>
                  <td className="py-3 text-right tabular-nums font-semibold">{d.rating.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'events' && (
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#123B5D]/10 dark:border-white/10 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
              <tr>
                <th className="py-2 pr-4">Event</th>
                <th className="py-2 pr-4">City</th>
                <th className="py-2 pr-4">Category</th>
                <th className="py-2 pr-4">Month</th>
                <th className="py-2">Venue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
              {EVENTS.map((ev) => (
                <tr key={ev.id}>
                  <td className="py-3 pr-4 font-medium">{getText(ev.title, locale)}</td>
                  <td className="py-3 pr-4">{getText(ev.city, locale)}</td>
                  <td className="py-3 pr-4 capitalize text-xs">{ev.category}</td>
                  <td className="py-3 pr-4 tabular-nums text-xs font-semibold text-[#C8A45D]">{ev.month}</td>
                  <td className="py-3 text-xs text-[#172B3A]/75 dark:text-[#F5F7FA]/75">{getText(ev.venue, locale)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'translations' && (() => {
        const uzDict = getMessages('uz');
        const ruDict = getMessages('ru');
        const enDict = getMessages('en');
        const navKeys = Object.keys(enDict.nav) as Array<keyof typeof enDict.nav>;
        return (
          <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 overflow-x-auto">
            <div className="mb-4 text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
              UZ / RU / EN navigation key parity ({navKeys.length} keys)
            </div>
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#123B5D]/10 dark:border-white/10 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                <tr>
                  <th className="py-2 pr-4">Key</th>
                  <th className="py-2 pr-4">UZ</th>
                  <th className="py-2 pr-4">RU</th>
                  <th className="py-2">EN</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
                {navKeys.map((k) => (
                  <tr key={k}>
                    <td className="py-2.5 pr-4 font-mono text-xs text-[#C8A45D]">nav.{k}</td>
                    <td className="py-2.5 pr-4">{uzDict.nav[k]}</td>
                    <td className="py-2.5 pr-4">{ruDict.nav[k]}</td>
                    <td className="py-2.5">{enDict.nav[k]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })()}

      {tab === 'bookings' && (
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#123B5D]/10 dark:border-white/10 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
              <tr>
                <th className="py-2 pr-4">Ref</th>
                <th className="py-2 pr-4">Guest</th>
                <th className="py-2 pr-4">Service</th>
                <th className="py-2 pr-4 text-right">Total</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="py-3 pr-4 font-mono text-xs">{b.reference}</td>
                  <td className="py-3 pr-4">{b.guestName}</td>
                  <td className="py-3 pr-4">{b.itemTitle}</td>
                  <td className="py-3 pr-4 text-right tabular-nums font-semibold">{formatMoney(b.totalUzs, locale, currency)}</td>
                  <td className="py-3 pr-4 capitalize text-xs font-semibold">{b.status}</td>
                  <td className="py-3">
                    <button
                      type="button"
                      onClick={() => updateBookingStatus(b.id, b.status === 'confirmed' ? 'completed' : 'confirmed')}
                      className="rounded border border-[#123B5D]/20 dark:border-white/20 px-2.5 py-1 text-xs"
                    >
                      Toggle
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'moderation' && (
        <div className="space-y-4">
          {communityPosts.map((p) => (
            <div key={p.id} className="flex flex-col gap-3 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                  {p.authorName} · {p.locationLabel} · <strong className="capitalize">{p.status}</strong>
                </div>
                <div className="font-display font-bold mt-0.5">{p.title}</div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    moderatePost(p.id, 'approved');
                    pushToast('Post approved (demo).', 'success');
                  }}
                  className="rounded-md bg-[#123B5D] px-3 py-1.5 text-xs font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
                >
                  {t.admin.approve}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    moderatePost(p.id, 'flagged');
                    pushToast('Post flagged (demo).', 'info');
                  }}
                  className="rounded-md border border-amber-500/50 px-3 py-1.5 text-xs font-semibold text-amber-700 dark:text-amber-300"
                >
                  {t.admin.flag}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'audit' && (
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#123B5D]/10 dark:border-white/10 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
              <tr>
                <th className="py-2 pr-4">Timestamp</th>
                <th className="py-2 pr-4">Actor</th>
                <th className="py-2 pr-4">Module</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
              {INITIAL_AUDIT_LOGS.map((log) => (
                <tr key={log.id}>
                  <td className="py-3 pr-4 font-mono text-xs">{log.timestamp}</td>
                  <td className="py-3 pr-4 font-medium">{log.actor}</td>
                  <td className="py-3 pr-4 text-xs">{log.module}</td>
                  <td className="py-3 text-[#172B3A]/80 dark:text-[#F5F7FA]/80">{log.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
