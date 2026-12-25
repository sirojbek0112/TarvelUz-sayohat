export type Locale = 'uz' | 'ru' | 'en';
export type Currency = 'UZS' | 'USD';
export type ThemeMode = 'light' | 'dark';
export type UserRole = 'traveler' | 'partner_hotel' | 'partner_guide' | 'admin';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export type DestinationCategory = 'heritage' | 'nature' | 'culture' | 'bazaar' | 'modern';

export interface Destination {
  id: string;
  slug: string;
  name: LocalizedText;
  regionSlug: string;
  city: LocalizedText;
  category: DestinationCategory;
  shortDescription: LocalizedText;
  description: LocalizedText;
  history: LocalizedText;
  openingHours: LocalizedText;
  ticketPriceUzs: number;
  rating: number;
  reviewsCount: number;
  coordinates: Coordinates;
  images: string[];
  featured?: boolean;
  virtualTourAvailable?: boolean;
}

export interface Region {
  id: string;
  slug: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  culture: LocalizedText;
  cities: LocalizedText[];
  attractionsCount: number;
  hotelsCount: number;
  bestSeason: LocalizedText;
  weatherSample: {
    tempC: number;
    condition: LocalizedText;
    updatedLabel: LocalizedText;
  };
  image: string;
  coordinates: Coordinates;
}

export interface RoomOption {
  id: string;
  name: LocalizedText;
  beds: LocalizedText;
  maxGuests: number;
  pricePerNightUzs: number;
  sizeSqm: number;
  image: string;
}

export interface Hotel {
  id: string;
  slug: string;
  name: string;
  regionSlug: string;
  city: LocalizedText;
  address: LocalizedText;
  stars: number;
  rating: number;
  reviewsCount: number;
  pricePerNightUzs: number;
  amenities: LocalizedText[];
  description: LocalizedText;
  images: string[];
  coordinates: Coordinates;
  rooms: RoomOption[];
  featured?: boolean;
}

export interface MenuItem {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  priceUzs: number;
}

export interface Restaurant {
  id: string;
  slug: string;
  name: string;
  regionSlug: string;
  city: LocalizedText;
  cuisine: LocalizedText;
  priceTier: 1 | 2 | 3;
  averageCheckUzs: number;
  rating: number;
  reviewsCount: number;
  openingHours: LocalizedText;
  address: LocalizedText;
  description: LocalizedText;
  images: string[];
  coordinates: Coordinates;
  menu: MenuItem[];
  featured?: boolean;
}

export interface Guide {
  id: string;
  slug: string;
  name: string;
  city: LocalizedText;
  regionSlug: string;
  experienceYears: number;
  languages: string[];
  specializations: LocalizedText[];
  bio: LocalizedText;
  pricePerDayUzs: number;
  rating: number;
  reviewsCount: number;
  initials: string;
  verifiedDemo: boolean;
  coordinates: Coordinates;
  availableDays: string[];
}

export interface TourDay {
  day: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: LocalizedText;
  category: LocalizedText;
  durationDays: number;
  pricePerPersonUzs: number;
  cities: LocalizedText[];
  summary: LocalizedText;
  included: LocalizedText[];
  excluded: LocalizedText[];
  itinerary: TourDay[];
  rating: number;
  reviewsCount: number;
  image: string;
  featured?: boolean;
}

export interface RouteStop {
  name: LocalizedText;
  city: LocalizedText;
  stayLabel: LocalizedText;
  transportToNext: LocalizedText;
  coordinates: Coordinates;
}

export interface TravelRoute {
  id: string;
  slug: string;
  title: LocalizedText;
  durationDays: number;
  difficulty: LocalizedText;
  estimatedCostUzs: number;
  transportSummary: LocalizedText;
  description: LocalizedText;
  image: string;
  stops: RouteStop[];
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: LocalizedText;
  excerpt: LocalizedText;
  content: LocalizedText[];
  category: LocalizedText;
  author: string;
  readTimeMinutes: number;
  publishedAt: string;
  image: string;
}

export interface CommunityComment {
  id: string;
  authorName: string;
  authorHandle: string;
  text: string;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorHandle: string;
  authorCity: string;
  title: string;
  caption: string;
  locationLabel: string;
  image: string;
  likes: number;
  likedByMe?: boolean;
  savedByMe?: boolean;
  createdAt: string;
  status: 'approved' | 'pending' | 'flagged';
  comments: CommunityComment[];
}

export interface ReviewItem {
  id: string;
  targetType: 'destination' | 'hotel' | 'restaurant' | 'guide' | 'tour';
  targetId: string;
  authorName: string;
  authorCountry: string;
  rating: number;
  comment: string;
  createdAt: string;
  status: 'published' | 'pending';
}

export type BookingServiceType = 'hotel' | 'restaurant' | 'tour' | 'guide';
export type BookingStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed';

export interface BookingDraft {
  serviceType: BookingServiceType;
  itemId: string;
  itemTitle: string;
  itemImage?: string;
  locationLabel: string;
  unitPriceUzs: number;
  unitLabel: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  nightsOrUnits: number;
  couponCode?: string;
}

export interface BookingRecord {
  id: string;
  reference: string;
  serviceType: BookingServiceType;
  itemId: string;
  itemTitle: string;
  locationLabel: string;
  dateRange: string;
  guests: number;
  subtotalUzs: number;
  serviceFeeUzs: number;
  discountUzs: number;
  totalUzs: number;
  paymentMethod: string;
  status: BookingStatus;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  createdAt: string;
}

export interface ExpenseEntry {
  id: string;
  category: 'accommodation' | 'transport' | 'food' | 'tickets' | 'other';
  title: string;
  amountUzs: number;
  date: string;
}

export interface AIItineraryDay {
  day: number;
  theme: string;
  morning: string;
  afternoon: string;
  evening: string;
  recommendedHotel: string;
  recommendedRestaurants: string[];
  transportNote: string;
  estimatedCostUzs: number;
  coordinates: Coordinates;
}

export interface AIItineraryPlan {
  title: string;
  summary: string;
  destination: string;
  durationDays: number;
  estimatedTotalUzs: number;
  bestTimeNote: string;
  days: AIItineraryDay[];
  costBreakdown: {
    accommodationUzs: number;
    transportUzs: number;
    foodUzs: number;
    ticketsAndGuidesUzs: number;
    otherUzs: number;
  };
  practicalTips: string[];
}

export interface SavedItinerary {
  id: string;
  createdAt: string;
  source: 'gemini-live' | 'saved-sample';
  plan: AIItineraryPlan;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PassportStamp {
  id: string;
  city: LocalizedText;
  landmark: LocalizedText;
  earned: boolean;
  note: LocalizedText;
  date?: string;
}

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  city: string;
  bio: string;
  demoMode: true;
}

export interface AuditLogItem {
  id: string;
  actor: string;
  action: string;
  module: string;
  timestamp: string;
}
