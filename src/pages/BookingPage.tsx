import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Printer, ShieldAlert } from 'lucide-react';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { formatMoney, slugPath } from '@/src/lib/format';
import { HOTELS } from '@/src/data/mockData';
import type { BookingRecord } from '@/src/types';

export function BookingPage() {
  const { locale, currency, bookingDraft, user, addBooking, pushToast } = useTravelStore();
  const t = getMessages(locale);

  const fallbackDraft = {
    serviceType: 'hotel' as const,
    itemId: HOTELS[0].id,
    itemTitle: `${HOTELS[0].name} — Courtyard Deluxe`,
    itemImage: HOTELS[0].images[0],
    locationLabel: 'Samarkand',
    unitPriceUzs: HOTELS[0].pricePerNightUzs,
    unitLabel: t.common.perNight,
    checkIn: '2026-10-14',
    checkOut: '2026-10-16',
    guests: 2,
    nightsOrUnits: 2,
  };

  const draft = bookingDraft ?? fallbackDraft;

  const [step, setStep] = useState(1);
  const [checkIn, setCheckIn] = useState(draft.checkIn);
  const [checkOut, setCheckOut] = useState(draft.checkOut);
  const [guests, setGuests] = useState(draft.guests);
  const [units, setUnits] = useState(draft.nightsOrUnits);
  const [fullName, setFullName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '+998 90 ');
  const [coupon, setCoupon] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState<'payme' | 'click' | 'uzcard' | 'card'>('payme');
  const [confirmed, setConfirmed] = useState<BookingRecord | null>(null);

  const subtotal = draft.unitPriceUzs * Math.max(1, units);
  const serviceFee = Math.round(subtotal * 0.05);
  const discount = Math.round(subtotal * discountRate);
  const total = subtotal + serviceFee - discount;

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'SILKROAD10') {
      setDiscountRate(0.1);
      pushToast(t.booking.couponApplied, 'success');
    } else {
      setDiscountRate(0);
      pushToast(t.booking.couponInvalid, 'error');
    }
  };

  const completeBooking = () => {
    const ref = `TUZ-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: BookingRecord = {
      id: `bk-${Date.now()}`,
      reference: ref,
      serviceType: draft.serviceType,
      itemId: draft.itemId,
      itemTitle: draft.itemTitle,
      locationLabel: draft.locationLabel,
      dateRange: checkIn === checkOut ? checkIn : `${checkIn} → ${checkOut}`,
      guests,
      subtotalUzs: subtotal,
      serviceFeeUzs: serviceFee,
      discountUzs: discount,
      totalUzs: total,
      paymentMethod: t.booking.methods[paymentMethod],
      status: 'confirmed',
      guestName: fullName || 'Guest Traveler',
      guestEmail: email || 'guest@traveluz.demo',
      guestPhone: phone,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    addBooking(record);
    setConfirmed(record);
    setStep(5);
    pushToast(t.booking.successTitle, 'success');
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-start gap-3 rounded-lg border border-[#C8A45D]/40 bg-[#C8A45D]/10 px-4 py-3 text-xs font-medium text-[#123B5D] dark:text-[#DFC48B]">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#C8A45D]" />
        <span>{t.booking.demoBanner}</span>
      </div>

      <h1 className="mt-6 font-display text-3xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
        {t.booking.title}
      </h1>

      {/* Stepper */}
      <ol className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6 text-xs">
        {t.booking.steps.map((label, idx) => {
          const active = idx <= step;
          return (
            <li
              key={label}
              className={`border-t-2 pt-2 font-medium ${
                active
                  ? 'border-[#C8A45D] text-[#123B5D] dark:text-[#DFC48B]'
                  : 'border-[#123B5D]/15 dark:border-white/15 text-[#172B3A]/50 dark:text-white/40'
              }`}
            >
              <span className="tabular-nums mr-1">{idx + 1}.</span>
              <span>{label}</span>
            </li>
          );
        })}
      </ol>

      {step === 5 && confirmed ? (
        <div className="mt-8 rounded-lg border border-[#123B5D]/15 dark:border-white/10 bg-white dark:bg-[#142235] p-8 sm:p-10 text-center space-y-5">
          <CheckCircle2 className="mx-auto h-12 w-12 text-[#C8A45D]" />
          <h2 className="font-display text-2xl font-bold text-[#123B5D] dark:text-[#F5F7FA]">
            {t.booking.successTitle}
          </h2>
          <p className="text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">{t.booking.successSub}</p>
          <div className="mx-auto max-w-md rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#0B1420] p-5 text-left text-sm space-y-2">
            <div className="flex justify-between"><span>{t.booking.reference}</span><span className="font-mono font-bold text-[#123B5D] dark:text-[#DFC48B]">{confirmed.reference}</span></div>
            <div className="flex justify-between"><span>Service</span><span className="font-medium text-right">{confirmed.itemTitle}</span></div>
            <div className="flex justify-between"><span>Dates</span><span className="tabular-nums">{confirmed.dateRange}</span></div>
            <div className="flex justify-between"><span>{t.booking.guests}</span><span className="tabular-nums">{confirmed.guests}</span></div>
            <div className="flex justify-between border-t border-[#123B5D]/10 dark:border-white/10 pt-2 font-bold">
              <span>{t.booking.total}</span>
              <span className="tabular-nums">{formatMoney(confirmed.totalUzs, locale, currency)}</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2.5 text-sm font-semibold"
            >
              <Printer className="h-4 w-4" /><span>{t.booking.printReceipt}</span>
            </button>
            <Link
              to={slugPath(locale, '/dashboard')}
              className="rounded-md bg-[#123B5D] px-5 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]"
            >
              {t.booking.goDashboard}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-white dark:bg-[#142235] p-6 space-y-5">
            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="text-sm">
                    <span className="block mb-1 font-medium">{t.booking.checkIn}</span>
                    <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
                  </label>
                  <label className="text-sm">
                    <span className="block mb-1 font-medium">{t.booking.checkOut}</span>
                    <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
                  </label>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="text-sm">
                    <span className="block mb-1 font-medium">{t.booking.guests}</span>
                    <input type="number" min={1} max={12} value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 tabular-nums" />
                  </label>
                  <label className="text-sm">
                    <span className="block mb-1 font-medium">Units / Nights</span>
                    <input type="number" min={1} max={30} value={units} onChange={(e) => setUnits(Number(e.target.value))} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 tabular-nums" />
                  </label>
                </div>
                <button type="button" onClick={() => setStep(2)} className="rounded-md bg-[#123B5D] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
                  {t.booking.next}
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <label className="block text-sm">
                  <span className="block mb-1 font-medium">{t.booking.fullName}</span>
                  <input required value={fullName} onChange={(e) => setFullName(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
                </label>
                <label className="block text-sm">
                  <span className="block mb-1 font-medium">{t.booking.email}</span>
                  <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
                </label>
                <label className="block text-sm">
                  <span className="block mb-1 font-medium">{t.booking.phone}</span>
                  <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
                </label>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm">{t.common.back}</button>
                  <button type="button" onClick={() => setStep(3)} className="rounded-md bg-[#123B5D] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">{t.booking.next}</button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 text-sm">
                <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">{draft.itemTitle}</h2>
                <div className="space-y-1.5 text-[#172B3A]/80 dark:text-[#F5F7FA]/80">
                  <div>{draft.locationLabel}</div>
                  <div className="tabular-nums">{checkIn} → {checkOut} · {guests} {t.common.guests}</div>
                  <div>{fullName} · {email} · {phone}</div>
                </div>
                <div className="flex gap-2 pt-2">
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder={t.booking.coupon}
                    className="flex-1 rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm"
                  />
                  <button type="button" onClick={applyCoupon} className="rounded-md border border-[#C8A45D] px-4 py-2 text-xs font-semibold text-[#123B5D] dark:text-[#DFC48B]">
                    {t.booking.apply}
                  </button>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setStep(2)} className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm">{t.common.back}</button>
                  <button type="button" onClick={() => setStep(4)} className="rounded-md bg-[#123B5D] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">{t.booking.next}</button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h2 className="font-display text-lg font-bold text-[#123B5D] dark:text-[#F5F7FA]">{t.booking.paymentMethod}</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {(['payme', 'click', 'uzcard', 'card'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPaymentMethod(m)}
                      className={`rounded-md border p-4 text-left text-sm font-semibold transition-colors ${
                        paymentMethod === m
                          ? 'border-[#C8A45D] bg-[#C8A45D]/10 text-[#123B5D] dark:text-[#DFC48B]'
                          : 'border-[#123B5D]/15 dark:border-white/15'
                      }`}
                    >
                      {t.booking.methods[m]}
                    </button>
                  ))}
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setStep(3)} className="rounded-md border border-[#123B5D]/20 dark:border-white/20 px-4 py-2 text-sm">{t.common.back}</button>
                  <button type="button" onClick={completeBooking} className="rounded-md bg-[#123B5D] px-6 py-2.5 text-sm font-semibold text-white dark:bg-[#C8A45D] dark:text-[#0B1420]">
                    {t.booking.confirmBooking}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Summary Sidebar */}
          <aside className="rounded-lg border border-[#123B5D]/10 dark:border-white/10 bg-[#F3F5F7]/70 dark:bg-[#142235] p-6 space-y-4 h-fit">
            <h3 className="font-display text-base font-bold text-[#123B5D] dark:text-[#F5F7FA]">{draft.itemTitle}</h3>
            <p className="text-xs text-[#172B3A]/65 dark:text-[#F5F7FA]/65">{draft.locationLabel}</p>
            <div className="space-y-2 border-t border-[#123B5D]/10 dark:border-white/10 pt-4 text-sm">
              <div className="flex justify-between"><span>{t.booking.subtotal}</span><span className="tabular-nums">{formatMoney(subtotal, locale, currency)}</span></div>
              <div className="flex justify-between"><span>{t.booking.serviceFee}</span><span className="tabular-nums">{formatMoney(serviceFee, locale, currency)}</span></div>
              {discount > 0 && (
                <div className="flex justify-between text-[#123B5D] dark:text-[#DFC48B]"><span>{t.booking.discount}</span><span className="tabular-nums">-{formatMoney(discount, locale, currency)}</span></div>
              )}
              <div className="flex justify-between border-t border-[#123B5D]/10 dark:border-white/10 pt-3 font-bold text-base">
                <span>{t.booking.total}</span>
                <span className="tabular-nums text-[#123B5D] dark:text-[#DFC48B]">{formatMoney(total, locale, currency)}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
