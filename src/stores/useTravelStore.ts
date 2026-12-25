import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  AIItineraryPlan,
  BookingDraft,
  BookingRecord,
  CommunityPost,
  Currency,
  ExpenseEntry,
  Locale,
  NotificationItem,
  ReviewItem,
  SavedItinerary,
  ThemeMode,
  UserAccount,
  UserRole,
} from '@/src/types';
import {
  INITIAL_BOOKINGS,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_EXPENSES,
  INITIAL_NOTIFICATIONS,
  INITIAL_REVIEWS,
} from '@/src/data/mockData';

export interface ToastMessage {
  id: string;
  text: string;
  kind: 'info' | 'success' | 'error';
}

interface TravelState {
  locale: Locale;
  theme: ThemeMode;
  currency: Currency;
  wishlist: string[];
  savedRoutes: string[];
  bookings: BookingRecord[];
  bookingDraft: BookingDraft | null;
  expenses: ExpenseEntry[];
  savedItineraries: SavedItinerary[];
  communityPosts: CommunityPost[];
  reviews: ReviewItem[];
  notifications: NotificationItem[];
  user: UserAccount | null;
  toasts: ToastMessage[];
  rewardPoints: number;
  redeemedOffers: string[];
  following: string[];
  savedEvents: string[];
  directMessages: { id: string; toName: string; text: string; createdAt: string }[];
  searchOpen: boolean;

  setLocale: (locale: Locale) => void;
  setSearchOpen: (open: boolean) => void;
  redeemOffer: (offerId: string, cost: number) => boolean;
  toggleFollow: (handle: string) => void;
  toggleSavedEvent: (eventId: string) => void;
  sendDirectMessage: (toName: string, text: string) => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setCurrency: (currency: Currency) => void;
  toggleWishlist: (id: string) => void;
  toggleSavedRoute: (id: string) => void;
  setBookingDraft: (draft: BookingDraft | null) => void;
  addBooking: (booking: BookingRecord) => void;
  updateBookingStatus: (id: string, status: BookingRecord['status']) => void;
  addExpense: (entry: ExpenseEntry) => void;
  removeExpense: (id: string) => void;
  saveItinerary: (plan: AIItineraryPlan, source: SavedItinerary['source']) => void;
  removeItinerary: (id: string) => void;
  addCommunityPost: (post: CommunityPost) => void;
  toggleLikePost: (id: string) => void;
  toggleSavePost: (id: string) => void;
  addCommentToPost: (postId: string, text: string) => void;
  moderatePost: (postId: string, status: CommunityPost['status']) => void;
  addReview: (review: ReviewItem) => void;
  markAllNotificationsRead: () => void;
  loginDemo: (role: UserRole, custom?: Partial<UserAccount>) => void;
  updateProfile: (updates: Partial<UserAccount>) => void;
  logout: () => void;
  pushToast: (text: string, kind?: ToastMessage['kind']) => void;
  dismissToast: (id: string) => void;
}

function applyThemeToDom(theme: ThemeMode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  try {
    localStorage.setItem('traveluz-theme', theme);
  } catch {
    // ignore storage errors
  }
}

export const useTravelStore = create<TravelState>()(
  persist(
    (set, get) => ({
      locale: 'en',
      theme: 'light',
      currency: 'UZS',
      wishlist: ['dest-registan', 'dest-po-i-kalyan'],
      savedRoutes: ['route-7day'],
      bookings: INITIAL_BOOKINGS,
      bookingDraft: null,
      expenses: INITIAL_EXPENSES,
      savedItineraries: [],
      communityPosts: INITIAL_COMMUNITY_POSTS,
      reviews: INITIAL_REVIEWS,
      notifications: INITIAL_NOTIFICATIONS,
      user: {
        id: 'demo-traveler-1',
        name: 'Aziza Karimova',
        email: 'aziza@traveluz.demo',
        phone: '+998 90 123 45 67',
        role: 'traveler',
        city: 'Tashkent',
        bio: 'Exploring historic Silk Road cities and regional culinary heritage.',
        demoMode: true,
      },
      toasts: [],
      rewardPoints: 1250,
      redeemedOffers: [],
      following: ['@elena_wanders'],
      savedEvents: ['evt-silk-spices'],
      directMessages: [
        {
          id: 'dm-1',
          toName: 'Azizbek Karimov (Guide)',
          text: 'Hello! Are you available for a morning Registan walk on October 15?',
          createdAt: '2026-09-20',
        },
      ],
      searchOpen: false,

      setLocale: (locale) => set({ locale }),
      setSearchOpen: (searchOpen) => set({ searchOpen }),
      redeemOffer: (offerId, cost) => {
        const state = get();
        if (state.redeemedOffers.includes(offerId) || state.rewardPoints < cost) return false;
        set({
          rewardPoints: state.rewardPoints - cost,
          redeemedOffers: [...state.redeemedOffers, offerId],
        });
        return true;
      },
      toggleFollow: (handle) =>
        set((state) => ({
          following: state.following.includes(handle)
            ? state.following.filter((h) => h !== handle)
            : [...state.following, handle],
        })),
      toggleSavedEvent: (eventId) =>
        set((state) => ({
          savedEvents: state.savedEvents.includes(eventId)
            ? state.savedEvents.filter((id) => id !== eventId)
            : [...state.savedEvents, eventId],
        })),
      sendDirectMessage: (toName, text) =>
        set((state) => ({
          directMessages: [
            { id: `dm-${Date.now()}`, toName, text, createdAt: new Date().toISOString().slice(0, 10) },
            ...state.directMessages,
          ],
        })),
      setTheme: (theme) => {
        applyThemeToDom(theme);
        set({ theme });
      },
      toggleTheme: () => {
        const next: ThemeMode = get().theme === 'dark' ? 'light' : 'dark';
        applyThemeToDom(next);
        set({ theme: next });
      },
      setCurrency: (currency) => set({ currency }),

      toggleWishlist: (id) =>
        set((state) => {
          const exists = state.wishlist.includes(id);
          return {
            wishlist: exists ? state.wishlist.filter((x) => x !== id) : [...state.wishlist, id],
          };
        }),

      toggleSavedRoute: (id) =>
        set((state) => {
          const exists = state.savedRoutes.includes(id);
          return {
            savedRoutes: exists ? state.savedRoutes.filter((x) => x !== id) : [...state.savedRoutes, id],
          };
        }),

      setBookingDraft: (bookingDraft) => set({ bookingDraft }),

      addBooking: (booking) =>
        set((state) => ({
          bookings: [booking, ...state.bookings],
          notifications: [
            {
              id: `notif-${Date.now()}`,
              title: 'Demo reservation confirmed',
              message: `${booking.reference} · ${booking.itemTitle}`,
              createdAt: new Date().toISOString().slice(0, 10),
              read: false,
            },
            ...state.notifications,
          ],
        })),

      updateBookingStatus: (id, status) =>
        set((state) => ({
          bookings: state.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
        })),

      addExpense: (entry) =>
        set((state) => ({
          expenses: [entry, ...state.expenses],
        })),

      removeExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),

      saveItinerary: (plan, source) =>
        set((state) => ({
          savedItineraries: [
            {
              id: `itin-${Date.now()}`,
              createdAt: new Date().toISOString(),
              source,
              plan,
            },
            ...state.savedItineraries,
          ],
        })),

      removeItinerary: (id) =>
        set((state) => ({
          savedItineraries: state.savedItineraries.filter((i) => i.id !== id),
        })),

      addCommunityPost: (post) =>
        set((state) => ({
          communityPosts: [post, ...state.communityPosts],
        })),

      toggleLikePost: (id) =>
        set((state) => ({
          communityPosts: state.communityPosts.map((p) =>
            p.id === id
              ? { ...p, likedByMe: !p.likedByMe, likes: p.likedByMe ? p.likes - 1 : p.likes + 1 }
              : p,
          ),
        })),

      toggleSavePost: (id) =>
        set((state) => ({
          communityPosts: state.communityPosts.map((p) =>
            p.id === id ? { ...p, savedByMe: !p.savedByMe } : p,
          ),
        })),

      addCommentToPost: (postId, text) =>
        set((state) => {
          const authorName = state.user?.name ?? 'Guest Traveler';
          return {
            communityPosts: state.communityPosts.map((p) =>
              p.id === postId
                ? {
                    ...p,
                    comments: [
                      ...p.comments,
                      {
                        id: `cmt-${Date.now()}`,
                        authorName,
                        authorHandle: '@traveluz_guest',
                        text,
                        createdAt: new Date().toISOString().slice(0, 10),
                      },
                    ],
                  }
                : p,
            ),
          };
        }),

      moderatePost: (postId, status) =>
        set((state) => ({
          communityPosts: state.communityPosts.map((p) =>
            p.id === postId ? { ...p, status } : p,
          ),
        })),

      addReview: (review) =>
        set((state) => ({
          reviews: [review, ...state.reviews],
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
        })),

      loginDemo: (role, custom) => {
        const defaults: Record<UserRole, { name: string; email: string; city: string; bio: string }> = {
          traveler: {
            name: 'Aziza Karimova',
            email: 'aziza@traveluz.demo',
            city: 'Tashkent',
            bio: 'Exploring historic Silk Road cities and regional culinary heritage.',
          },
          partner_hotel: {
            name: 'Sangzor Heritage Manager',
            email: 'partner.hotel@traveluz.demo',
            city: 'Samarkand',
            bio: 'Boutique hospitality host near Registan Square.',
          },
          partner_guide: {
            name: 'Azizbek Karimov (Guide)',
            email: 'partner.guide@traveluz.demo',
            city: 'Samarkand',
            bio: 'Licensed Timurid architecture and history specialist.',
          },
          admin: {
            name: 'Platform Administrator',
            email: 'admin@traveluz.demo',
            city: 'Tashkent',
            bio: 'Super admin overseeing catalog, partners, and moderation.',
          },
        };
        const base = defaults[role];
        set({
          user: {
            id: `demo-${role}`,
            name: custom?.name ?? base.name,
            email: custom?.email ?? base.email,
            phone: custom?.phone ?? '+998 90 123 45 67',
            role,
            city: custom?.city ?? base.city,
            bio: custom?.bio ?? base.bio,
            demoMode: true,
          },
        });
      },

      updateProfile: (updates) =>
        set((state) => ({
          user: state.user ? { ...state.user, ...updates } : null,
        })),

      logout: () => set({ user: null }),

      pushToast: (text, kind = 'info') => {
        const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        set((state) => ({ toasts: [...state.toasts.slice(-2), { id, text, kind }] }));
        setTimeout(() => {
          set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
        }, 3600);
      },

      dismissToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
    }),
    {
      name: 'traveluz-state-v1',
      partialize: (state) => ({
        locale: state.locale,
        theme: state.theme,
        currency: state.currency,
        wishlist: state.wishlist,
        savedRoutes: state.savedRoutes,
        bookings: state.bookings,
        expenses: state.expenses,
        savedItineraries: state.savedItineraries,
        communityPosts: state.communityPosts,
        reviews: state.reviews,
        notifications: state.notifications,
        user: state.user,
        rewardPoints: state.rewardPoints,
        redeemedOffers: state.redeemedOffers,
        following: state.following,
        savedEvents: state.savedEvents,
        directMessages: state.directMessages,
      }),
    },
  ),
);
