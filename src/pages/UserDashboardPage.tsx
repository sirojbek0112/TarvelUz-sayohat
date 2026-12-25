import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { Trash2, Stamp, Bell, LogOut, Award, Send } from 'lucide-react';
import { DESTINATIONS, HOTELS, INITIAL_STAMPS } from '@/src/data/mockData';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, getText, slugPath } from '@/src/lib/format';
import { DestinationCard, HotelCard } from '@/src/components/shared/Cards';
import type { ExpenseEntry } from '@/src/types';

const PIE_COLORS = ['#123B5D', '#C8A45D', '#2D6A4F', '#6B7280', '#9CA3AF'];

export function UserDashboardPage() {
  const {
    locale,
    currency,
    user,
    bookings,
    wishlist,
    savedItineraries,
    expenses,
    notifications,
    rewardPoints,
    following,
    directMessages,
    sendDirectMessage,
    addExpense,
    removeExpense,
    removeItinerary,
    markAllNotificationsRead,
    updateProfile,
    logout,
    pushToast,
  } = useTravelStore();
  const t = getMessages(locale);

  const [tab, setTab] = useState<'overview' | 'bookings' | 'wishlist' | 'trips' | 'expenses' | 'passport' | 'messages' | 'notifications' | 'settings'>('overview');
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expCat, setExpCat] = useState<ExpenseEntry['category']>('food');

  const [profileName, setProfileName] = useState(user?.name ?? '');
  const [profileCity, setProfileCity] = useState(user?.city ?? '');
  const [profileBio, setProfileBio] = useState(user?.bio ?? '');
  const [publicProfile, setPublicProfile] = useState(true);
  const [allowMessages, setAllowMessages] = useState(true);
  const [msgTo, setMsgTo] = useState('');
  const [msgBody, setMsgBody] = useState('');

  const totalSpend = expenses.reduce((sum, e) => sum + e.amountUzs, 0);
  const spendByCat = ['accommodation', 'transport', 'food', 'tickets', 'other'].map((cat) => ({
    name: cat,
    value: expenses.filter((e) => e.category === cat).reduce((s, e) => s + e.amountUzs, 0),
  })).filter((x) => x.value > 0);

  const savedDestinations = DESTINATIONS.filter((d) => wishlist.includes(d.id));
  const savedHotels = HOTELS.filter((h) => wishlist.includes(h.id));
  const earnedStamps = INITIAL_STAMPS.filter((s) => s.earned).length;

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const num = Number(expAmount);
    if (!expTitle.trim() || !num || num <= 0) return;
    addExpense({
      id: `exp-${Date.now()}`,
      category: expCat,
      title: expTitle.trim(),
      amountUzs: num,
      date: new Date().toISOString().slice(0, 10),
    });
    setExpTitle('');
    setExpAmount('');
    pushToast(t.common.saved, 'success');
  };

  const navItems: { key: typeof tab; label: string }[] = [
    { key: 'overview', label: t.dashboard.overview },
    { key: 'bookings', label: t.dashboard.bookings },
    { key: 'wishlist', label: t.dashboard.wishlist },
    { key: 'trips', label: t.dashboard.trips },
    { key: 'expenses', label: t.dashboard.expenses },
    { key: 'passport', label: t.dashboard.passport },
    { key: 'messages', label: locale === 'uz' ? 'Xabarlar' : locale === 'ru' ? 'Сообщения' : 'Messages' },
    { key: 'notifications', label: t.dashboard.notifications },
    { key: 'settings', label: t.dashboard.settings },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-5 h-fit space-y-5">
          <div className="border-b border-[#123B5D]/10 dark:border-white/10 pb-4">
            <div className="text-xs text-[#C8A45D] font-semibold">{t.common.demoBadge}</div>
            <div className="mt-1 font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">
              {user?.name ?? 'Guest Traveler'}
            </div>
            <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{user?.email ?? 'Not signed in'}</div>
          </div>
          <nav className="flex flex-wrap lg:flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                className={`rounded-md px-3 py-2 text-left text-sm font-medium transition-colors whitespace-nowrap ${
                  tab === item.key
                    ? 'bg-[#123B5D] text-white dark:bg-[#C8A45D] dark:text-[#0B1420]'
                    : 'text-[#172B3A]/80 dark:text-[#F5F7FA]/80 hover:bg-white dark:hover:bg-[#0B1420]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          {user && (
            <button
              type="button"
              onClick={() => {
                logout();
                pushToast(t.auth.logout, 'info');
              }}
              className="hidden lg:flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#172B3A]/65 dark:text-[#F5F7FA]/65 hover:text-red-600 border-t border-[#123B5D]/10 dark:border-white/10 pt-4"
            >
              <LogOut className="h-4 w-4" /><span>{t.auth.logout}</span>
            </button>
          )}
        </aside>

        {/* Main Content */}
        <div className="space-y-8 min-w-0">
          {tab === 'overview' && (
            <>
              <div>
                <h1 className="font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA] sm:text-3xl">
                  {t.dashboard.title}
                </h1>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: t.dashboard.activeBookings, value: String(bookings.length) },
                  { label: t.dashboard.savedItems, value: String(wishlist.length) },
                  { label: t.dashboard.trackedSpend, value: formatMoney(totalSpend, locale, currency) },
                  { label: `${t.dashboard.stampsEarned} · Following`, value: `${earnedStamps}/${INITIAL_STAMPS.length} · ${following.length}` },
                ].map((stat) => (
                  <div key={stat.label} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5">
                    <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{stat.label}</div>
                    <div className="mt-2 tabular-nums font-display text-xl font-extrabold text-[#123B5D] dark:text-[#DFC48B]">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 rounded-lg border border-[#C8A45D]/40 bg-[#0B1420] p-6 text-white sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <Award className="h-7 w-7 text-[#C8A45D] shrink-0" />
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[#DFC48B]">
                      {locale === 'uz' ? 'TravelUz Bonuslar · Demo' : locale === 'ru' ? 'Бонусы TravelUz · Демо' : 'TravelUz Rewards · Demo'}
                    </div>
                    <div className="tabular-nums font-display text-2xl font-extrabold">
                      {rewardPoints.toLocaleString('en-US')} pts
                    </div>
                  </div>
                </div>
                <Link
                  to={slugPath(locale, '/rewards')}
                  className="inline-flex items-center justify-center rounded-md bg-[#C8A45D] px-4 py-2 text-sm font-semibold text-[#0B1420] hover:bg-[#DFC48B] whitespace-nowrap"
                >
                  {locale === 'uz' ? 'Takliflarni ko‘rish' : locale === 'ru' ? 'Смотреть бонусы' : 'Redeem Offers'} →
                </Link>
              </div>
              <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
                <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-4">
                  {t.dashboard.bookings}
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#123B5D]/10 dark:border-white/10 text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">
                      <tr>
                        <th className="py-2 pr-4">Ref</th>
                        <th className="py-2 pr-4">Service</th>
                        <th className="py-2 pr-4">Dates</th>
                        <th className="py-2 pr-4 text-right">Total</th>
                        <th className="py-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#123B5D]/10 dark:divide-white/10">
                      {bookings.slice(0, 4).map((b) => (
                        <tr key={b.id}>
                          <td className="py-3 pr-4 font-mono text-xs">{b.reference}</td>
                          <td className="py-3 pr-4 font-medium">{b.itemTitle}</td>
                          <td className="py-3 pr-4 tabular-nums text-xs">{b.dateRange}</td>
                          <td className="py-3 pr-4 text-right tabular-nums font-semibold">{formatMoney(b.totalUzs, locale, currency)}</td>
                          <td className="py-3 text-xs capitalize text-[#123B5D] dark:text-[#DFC48B] font-semibold">{b.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {tab === 'bookings' && (
            <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6">
              <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA] mb-4">{t.dashboard.bookings}</h2>
              <div className="space-y-4">
                {bookings.map((b) => (
                  <div key={b.id} className="flex flex-col gap-3 rounded-lg border border-[#123B5D]/10 dark:border-white/10 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <div className="font-mono text-xs text-[#C8A45D]">{b.reference} · {b.serviceType} · {b.status}</div>
                      <div className="mt-0.5 font-display font-bold text-[#172B3A] dark:text-[#F5F7FA]">{b.itemTitle}</div>
                      <div className="text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65 tabular-nums">{b.dateRange} · {b.guests} {t.common.guests} · {b.paymentMethod}</div>
                    </div>
                    <div className="tabular-nums font-display text-lg font-bold text-[#123B5D] dark:text-[#DFC48B]">
                      {formatMoney(b.totalUzs, locale, currency)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'wishlist' && (
            <div className="space-y-8">
              <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.dashboard.wishlist}</h2>
              {savedDestinations.length === 0 && savedHotels.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#123B5D]/20 dark:border-white/20 p-10 text-center text-sm text-[#172B3A]/65 dark:text-[#F5F7FA]/65">
                  <Link to={slugPath(locale, '/destinations')} className="text-[#123B5D] dark:text-[#DFC48B] font-semibold underline">{t.hero.ctaPrimary}</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {savedDestinations.map((d) => <DestinationCard key={d.id} item={d} />)}
                  {savedHotels.map((h) => <HotelCard key={h.id} item={h} />)}
                </div>
              )}
            </div>
          )}

          {tab === 'trips' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.dashboard.trips}</h2>
                <Link to={slugPath(locale, '/ai-planner')} className="rounded-md bg-[#123B5D] px-4 py-2 text-xs font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
                  {t.hero.ctaSecondary}
                </Link>
              </div>
              {savedItineraries.length === 0 ? (
                <div className="rounded-lg border border-dashed border-[#123B5D]/20 dark:border-white/20 p-10 text-center text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
                  {t.ai.emptyHistory}
                </div>
              ) : (
                savedItineraries.map((it) => (
                  <div key={it.id} className="flex items-start justify-between gap-4 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5">
                    <div>
                      <div className="text-xs text-[#C8A45D] font-semibold">{it.plan.destination} · {it.plan.durationDays} {t.common.days}</div>
                      <h3 className="font-display text-base font-bold">{it.plan.title}</h3>
                      <p className="mt-1 text-xs text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{it.plan.summary}</p>
                    </div>
                    <button type="button" onClick={() => removeItinerary(it.id)} aria-label="Delete" className="text-[#172B3A]/50 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'expenses' && (
            <div className="space-y-6">
              <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.dashboard.expenses}</h2>
              <form onSubmit={handleAddExpense} className="grid grid-cols-1 gap-3 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-4 sm:grid-cols-[1.5fr_1fr_1fr_auto]">
                <input required value={expTitle} onChange={(e) => setExpTitle(e.target.value)} placeholder={t.dashboard.expenseTitle} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
                <input required type="number" min={1000} value={expAmount} onChange={(e) => setExpAmount(e.target.value)} placeholder={t.dashboard.expenseAmount} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm tabular-nums" />
                <select value={expCat} onChange={(e) => setExpCat(e.target.value as ExpenseEntry['category'])} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm capitalize">
                  <option value="accommodation">Accommodation</option>
                  <option value="transport">Transport</option>
                  <option value="food">Food</option>
                  <option value="tickets">Tickets</option>
                  <option value="other">Other</option>
                </select>
                <button type="submit" className="rounded-md bg-[#123B5D] px-4 py-2 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">{t.common.add}</button>
              </form>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-[1.3fr_1fr]">
                <div className="divide-y divide-[#123B5D]/10 dark:divide-white/10 rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] px-5">
                  {expenses.map((e) => (
                    <div key={e.id} className="flex items-center justify-between py-3.5 text-sm">
                      <div>
                        <div className="font-medium">{e.title}</div>
                        <div className="text-xs capitalize text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{e.category} · {e.date}</div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="tabular-nums font-semibold">{formatMoney(e.amountUzs, locale, currency)}</span>
                        <button type="button" onClick={() => removeExpense(e.id)} aria-label="Remove" className="text-[#172B3A]/40 hover:text-red-600">
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-5">
                  <div className="text-xs text-[#172B3A]/60 dark:text-[#F5F7FA]/60">{t.dashboard.trackedSpend}</div>
                  <div className="tabular-nums font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#DFC48B] mt-1">
                    {formatMoney(totalSpend, locale, currency)}
                  </div>
                  <div className="h-52 mt-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={spendByCat} dataKey="value" nameKey="name" innerRadius={48} outerRadius={78}>
                          {spendByCat.map((_entry, index) => (
                            <Cell key={index} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(val) => formatMoney(Number(val), locale, currency)} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {tab === 'passport' && (
            <div className="space-y-4">
              <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.dashboard.passport}</h2>
              <p className="text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">{t.dashboard.passportNote}</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
                {INITIAL_STAMPS.map((st) => (
                  <div
                    key={st.id}
                    className={`rounded-lg border p-5 ${
                      st.earned
                        ? 'border-[#C8A45D] bg-[#C8A45D]/10'
                        : 'border-dashed border-[#123B5D]/20 dark:border-white/20 opacity-65'
                    }`}
                  >
                    <Stamp className={`h-6 w-6 ${st.earned ? 'text-[#C8A45D]' : 'text-[#172B3A]/40 dark:text-white/40'}`} />
                    <div className="mt-3 font-display font-bold text-[#123B5D] dark:text-[#F5F7FA]">{getText(st.city, locale)}</div>
                    <div className="text-xs text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{getText(st.landmark, locale)}</div>
                    <div className="mt-2 text-[11px] font-medium text-[#C8A45D] tabular-nums">
                      {st.earned ? `${st.date} · ${getText(st.note, locale)}` : getText(st.note, locale)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'notifications' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.dashboard.notifications}</h2>
                <button type="button" onClick={markAllNotificationsRead} className="text-xs font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline">
                  {t.dashboard.markAllRead}
                </button>
              </div>
              <div className="space-y-3">
                {notifications.map((n) => (
                  <div key={n.id} className={`flex items-start gap-3 rounded-lg border p-4 ${n.read ? 'border-[#123B5D]/10 dark:border-white/10' : 'border-[#C8A45D]/50 bg-[#C8A45D]/5'}`}>
                    <Bell className="h-4 w-4 text-[#C8A45D] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-sm font-semibold">{n.title}</div>
                      <p className="text-xs text-[#172B3A]/75 dark:text-[#F5F7FA]/75 mt-0.5">{n.message}</p>
                      <div className="text-[11px] text-[#172B3A]/50 dark:text-white/40 mt-1 tabular-nums">{n.createdAt}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'messages' && (
            <div className="space-y-6">
              <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
                {locale === 'uz' ? 'Shaxsiy xabarlar (demo)' : locale === 'ru' ? 'Личные сообщения (демо)' : 'Direct Messages (Demo)'}
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!msgTo.trim() || !msgBody.trim()) return;
                  sendDirectMessage(msgTo.trim(), msgBody.trim());
                  setMsgTo('');
                  setMsgBody('');
                  pushToast(t.common.saved, 'success');
                }}
                className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-5 space-y-3"
              >
                <input
                  required
                  value={msgTo}
                  onChange={(e) => setMsgTo(e.target.value)}
                  placeholder={locale === 'uz' ? 'Qabul qiluvchi (gid yoki sayohatchi)' : locale === 'ru' ? 'Получатель (гид или путешественник)' : 'Recipient (guide or traveler name)'}
                  className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  value={msgBody}
                  onChange={(e) => setMsgBody(e.target.value)}
                  placeholder={locale === 'uz' ? 'Xabar matni...' : locale === 'ru' ? 'Текст сообщения...' : 'Write a message...'}
                  className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-md bg-[#123B5D] px-4 py-2 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
                >
                  <Send className="h-4 w-4" />
                  <span>{locale === 'uz' ? 'Yuborish' : locale === 'ru' ? 'Отправить' : 'Send Message'}</span>
                </button>
              </form>
              <div className="space-y-3">
                {directMessages.length === 0 ? (
                  <p className="text-sm text-[#172B3A]/60 dark:text-[#F5F7FA]/60">No messages yet.</p>
                ) : (
                  directMessages.map((dm) => (
                    <div key={dm.id} className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-4">
                      <div className="flex items-center justify-between text-xs text-[#C8A45D] font-semibold">
                        <span>To: {dm.toName}</span>
                        <span className="tabular-nums text-[#172B3A]/50 dark:text-white/45">{dm.createdAt}</span>
                      </div>
                      <p className="mt-1.5 text-sm text-[#172B3A]/85 dark:text-[#F5F7FA]/85">{dm.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {tab === 'settings' && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateProfile({ name: profileName, city: profileCity, bio: profileBio });
                pushToast(t.dashboard.profileSaved, 'success');
              }}
              className="max-w-xl rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 space-y-4"
            >
              <h2 className="font-display text-xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.dashboard.settings}</h2>
              <label className="block text-sm">
                <span className="block mb-1 font-medium">{t.auth.fullName}</span>
                <input value={profileName} onChange={(e) => setProfileName(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
              </label>
              <label className="block text-sm">
                <span className="block mb-1 font-medium">City</span>
                <input value={profileCity} onChange={(e) => setProfileCity(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
              </label>
              <label className="block text-sm">
                <span className="block mb-1 font-medium">Bio</span>
                <textarea rows={3} value={profileBio} onChange={(e) => setProfileBio(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
              </label>
              <div className="border-t border-[#123B5D]/10 dark:border-white/10 pt-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#C8A45D]">
                  {locale === 'uz' ? 'Maxfiylik sozlamalari' : locale === 'ru' ? 'Приватность' : 'Privacy Preferences'}
                </div>
                <label className="flex items-center justify-between text-sm">
                  <span>{locale === 'uz' ? 'Profilni hamjamiyatda ko‘rsatish' : locale === 'ru' ? 'Показывать профиль в сообществе' : 'Show profile in Community'}</span>
                  <input type="checkbox" checked={publicProfile} onChange={(e) => setPublicProfile(e.target.checked)} className="h-4 w-4 accent-[#C8A45D]" />
                </label>
                <label className="flex items-center justify-between text-sm">
                  <span>{locale === 'uz' ? 'Shaxsiy xabarlarga ruxsat berish' : locale === 'ru' ? 'Разрешить личные сообщения' : 'Allow direct messages'}</span>
                  <input type="checkbox" checked={allowMessages} onChange={(e) => setAllowMessages(e.target.checked)} className="h-4 w-4 accent-[#C8A45D]" />
                </label>
              </div>
              <button type="submit" className="rounded-md bg-[#123B5D] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
                {t.common.save}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
