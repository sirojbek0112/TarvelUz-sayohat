import { useState } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { HOTELS, GUIDES, MONTHLY_ANALYTICS } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, getText } from '@/src/lib/format';

export function PartnerDashboardPage() {
  const { locale, currency, bookings, updateBookingStatus, pushToast } = useTravelStore();
  const t = getMessages(locale);

  const [partnerType, setPartnerType] = useState<'hotel' | 'guide'>('hotel');
  const [tab, setTab] = useState<'overview' | 'listings' | 'bookings'>('overview');

  const hotelListings = HOTELS.slice(0, 2);
  const guideListings = GUIDES.slice(0, 2);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 space-y-8">
      <div className="flex flex-col gap-4 border-b border-[#123B5D]/10 dark:border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-xs font-semibold text-[#C8A45D]">{t.common.demoBadge}</div>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
            {t.partner.title}
          </h1>
          <p className="mt-1 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.partner.subtitle}</p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-[#F3F5F7] dark:bg-[#142235] p-1 w-fit">
          <button
            type="button"
            onClick={() => setPartnerType('hotel')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold ${partnerType === 'hotel' ? 'bg-white dark:bg-[#123B5D] text-[#123B5D] dark:text-white shadow-sm' : ''}`}
          >
            {t.partner.roleHotel}
          </button>
          <button
            type="button"
            onClick={() => setPartnerType('guide')}
            className={`rounded-md px-3.5 py-1.5 text-xs font-semibold ${partnerType === 'guide' ? 'bg-white dark:bg-[#123B5D] text-[#123B5D] dark:text-white shadow-sm' : ''}`}
          >
            {t.partner.roleGuide}
          </button>
        </div>
      </div>

      <div className="flex gap-2">
        {([
          ['overview', t.partner.overview],
          ['listings', t.partner.listings],
          ['bookings', t.partner.bookings],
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
              { label: t.partner.totalRevenue, value: formatMoney(partnerType === 'hotel' ? 148500000 : 28400000, locale, currency) },
              { label: t.partner.occupancy, value: partnerType === 'hotel' ? '74%' : '18 days/mo' },
              { label: t.partner.avgRating, value: '4.9 / 5.0' },
              { label: t.partner.commissionRate, value: '10% (sample)' },
            ].map((k) => (
              <div key={k.label} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5">
                <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{k.label}</div>
                <div className="mt-2 tabular-nums font-display text-xl font-extrabold text-[#123B5D] dark:text-[#DFC48B]">{k.value}</div>
              </div>
            ))}
          </div>
          <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
            <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-4">
              {t.partner.earnings} (M UZS · demo trend)
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={MONTHLY_ANALYTICS}>
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="revenueM" fill="#123B5D" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'listings' && (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {partnerType === 'hotel'
            ? hotelListings.map((h) => (
                <div key={h.id} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 space-y-2">
                  <div className="text-xs text-[#C8A45D] font-semibold">{getText(h.city, locale)} · {h.stars}★</div>
                  <h3 className="font-display text-lg font-bold">{h.name}</h3>
                  <div className="tabular-nums text-sm font-semibold">{formatMoney(h.pricePerNightUzs, locale, currency)} {t.common.perNight}</div>
                  <div className="text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">{h.rooms.length} room categories configured</div>
                </div>
              ))
            : guideListings.map((g) => (
                <div key={g.id} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 space-y-2">
                  <div className="text-xs text-[#C8A45D] font-semibold">{getText(g.city, locale)} · {g.languages.join('/')}</div>
                  <h3 className="font-display text-lg font-bold">{g.name}</h3>
                  <div className="tabular-nums text-sm font-semibold">{formatMoney(g.pricePerDayUzs, locale, currency)} {t.common.perDay}</div>
                  <div className="text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">Available: {g.availableDays.join(', ')}</div>
                </div>
              ))}
        </div>
      )}

      {tab === 'bookings' && (
        <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[#123B5D]/10 dark:border-white/10 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
              <tr>
                <th className="py-2 pr-4">Ref</th>
                <th className="py-2 pr-4">Guest</th>
                <th className="py-2 pr-4">Service</th>
                <th className="py-2 pr-4 text-right">Amount</th>
                <th className="py-2 pr-4">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
              {bookings.map((b) => (
                <tr key={b.id}>
                  <td className="py-3 pr-4 font-mono text-xs">{b.reference}</td>
                  <td className="py-3 pr-4">{b.guestName}</td>
                  <td className="py-3 pr-4 font-medium">{b.itemTitle}</td>
                  <td className="py-3 pr-4 text-right tabular-nums font-semibold">{formatMoney(b.totalUzs, locale, currency)}</td>
                  <td className="py-3 pr-4 capitalize text-xs font-semibold">{b.status}</td>
                  <td className="py-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        updateBookingStatus(b.id, 'confirmed');
                        pushToast(`${b.reference} confirmed (demo)`, 'success');
                      }}
                      className="rounded border border-[#123B5D]/20 dark:border-white/20 px-2.5 py-1 text-xs font-medium hover:border-[#C8A45D]"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        updateBookingStatus(b.id, 'cancelled');
                        pushToast(`${b.reference} cancelled (demo)`, 'info');
                      }}
                      className="rounded border border-red-300 dark:border-red-900 px-2.5 py-1 text-xs font-medium text-red-700 dark:text-red-300"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
