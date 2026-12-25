import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useTravelStore } from '@/src/stores/useTravelStore';
import { getMessages } from '@/src/messages';
import { slugPath } from '@/src/lib/format';
import type { UserRole } from '@/src/types';

export function AuthPage({ mode }: { mode: 'login' | 'register' | 'forgot' }) {
  const { locale, loginDemo, pushToast } = useTravelStore();
  const t = getMessages(locale);
  const navigate = useNavigate();

  const [tab, setTab] = useState<'email' | 'phone'>('email');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+998 90 ');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot') {
      pushToast('Password reset link simulated (demo mode).', 'success');
      return;
    }
    loginDemo('traveler', {
      name: name || 'TravelUz Member',
      email: email || 'member@traveluz.demo',
      phone,
    });
    pushToast('Signed in with local demo session.', 'success');
    navigate(slugPath(locale, '/dashboard'));
  };

  const quickLogin = (role: UserRole, path: string) => {
    loginDemo(role);
    pushToast(`Entered ${role.replace('_', ' ')} demo workspace.`, 'success');
    navigate(slugPath(locale, path));
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <div className="rounded-lg border border-[#123B5D]/15 dark:border-white/10 bg-white dark:bg-[#142235] p-8">
        <div className="text-xs font-medium text-[#C8A45D]">{t.common.demoBadge}</div>
        <h1 className="mt-2 font-display text-2xl font-extrabold text-[#123B5D] dark:text-[#F5F7FA]">
          {mode === 'login' ? t.auth.loginTitle : mode === 'register' ? t.auth.registerTitle : t.auth.forgotTitle}
        </h1>
        <p className="mt-1.5 text-sm text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {mode === 'login' ? t.auth.loginSub : mode === 'register' ? t.auth.registerSub : t.auth.forgotSub}
        </p>

        {mode !== 'forgot' && (
          <div className="mt-6 grid grid-cols-2 gap-1 rounded-lg bg-[#F3F5F7] dark:bg-[#0B1420] p-1">
            <button
              type="button"
              onClick={() => setTab('email')}
              className={`rounded-md py-1.5 text-xs font-semibold ${tab === 'email' ? 'bg-white dark:bg-[#123B5D] text-[#123B5D] dark:text-white shadow-sm' : ''}`}
            >
              {t.auth.emailTab}
            </button>
            <button
              type="button"
              onClick={() => setTab('phone')}
              className={`rounded-md py-1.5 text-xs font-semibold ${tab === 'phone' ? 'bg-white dark:bg-[#123B5D] text-[#123B5D] dark:text-white shadow-sm' : ''}`}
            >
              {t.auth.phoneTab}
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <label className="block text-sm">
              <span className="font-medium block mb-1">{t.auth.fullName}</span>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
            </label>
          )}

          {tab === 'phone' && mode !== 'forgot' ? (
            <>
              <label className="block text-sm">
                <span className="font-medium block mb-1">{t.auth.phone}</span>
                <input required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
              </label>
              <div className="flex gap-2">
                <input value={otp} onChange={(e) => setOtp(e.target.value)} placeholder={t.auth.otpCode} className="flex-1 rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 text-sm" />
                <button type="button" onClick={() => pushToast('Demo OTP code: 123456', 'info')} className="rounded-md border border-[#C8A45D] px-3 py-2 text-xs font-semibold whitespace-nowrap">
                  {t.auth.sendOtp}
                </button>
              </div>
            </>
          ) : (
            <>
              <label className="block text-sm">
                <span className="font-medium block mb-1">{t.auth.email}</span>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2" />
              </label>
              {mode !== 'forgot' && (
                <label className="block text-sm">
                  <span className="font-medium block mb-1">{t.auth.password}</span>
                  <div className="relative">
                    <input
                      required
                      type={showPwd ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-md border border-[#123B5D]/15 dark:border-white/15 bg-white dark:bg-[#0B1420] px-3 py-2 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      className="absolute right-2.5 top-2.5 text-[#172B3A]/50 dark:text-white/50"
                      aria-label="Toggle password visibility"
                    >
                      {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>
              )}
            </>
          )}

          <button type="submit" className="w-full rounded-md bg-[#123B5D] py-2.5 text-sm font-semibold text-white hover:bg-[#0D2B45] dark:bg-[#C8A45D] dark:text-[#0B1420]">
            {mode === 'login' ? t.auth.loginButton : mode === 'register' ? t.auth.registerButton : t.common.submit}
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-xs text-[#172B3A]/70 dark:text-[#F5F7FA]/70">
          {mode === 'login' ? (
            <>
              <Link to={slugPath(locale, '/auth/forgot-password')} className="hover:underline">{t.auth.forgotLink}</Link>
              <Link to={slugPath(locale, '/auth/register')} className="font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline">{t.auth.noAccount}</Link>
            </>
          ) : (
            <Link to={slugPath(locale, '/auth/login')} className="font-semibold text-[#123B5D] dark:text-[#DFC48B] hover:underline">{t.auth.hasAccount}</Link>
          )}
        </div>

        {/* Instant Demo Role Switcher */}
        <div className="mt-7 border-t border-[#123B5D]/10 dark:border-white/10 pt-5">
          <div className="text-xs font-semibold text-[#172B3A]/70 dark:text-[#F5F7FA]/70 mb-3">
            {t.auth.quickRole}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => quickLogin('traveler', '/dashboard')} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 py-2 text-xs font-semibold hover:border-[#C8A45D]">
              Traveler Dashboard
            </button>
            <button type="button" onClick={() => quickLogin('partner_hotel', '/partner')} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 py-2 text-xs font-semibold hover:border-[#C8A45D]">
              Hotel Partner
            </button>
            <button type="button" onClick={() => quickLogin('partner_guide', '/partner')} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 py-2 text-xs font-semibold hover:border-[#C8A45D]">
              Guide Partner
            </button>
            <button type="button" onClick={() => quickLogin('admin', '/admin')} className="rounded-md border border-[#123B5D]/15 dark:border-white/15 py-2 text-xs font-semibold hover:border-[#C8A45D]">
              Super Admin
            </button>
          </div>
          <p className="mt-3 text-[11px] text-[#172B3A]/55 dark:text-[#F5F7FA]/55">{t.auth.demoNotice}</p>
        </div>
      </div>
    </div>
  );
}
