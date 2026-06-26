/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// User roles in Giggl
export type UserRole = 'CUSTOMER' | 'SELLER' | 'ADMIN';

// Simulator screens representing Phase 1 routes in Expo Router
export type SimulatorScreen =
  | 'SPLASH'
  | 'ENTRY'
  | 'CUSTOMER_LOGIN'
  | 'SELLER_LOGIN'
  | 'DISTRICT_SELECTION'
  | 'CATEGORY_SELECTION'
  | 'SHOP_LISTING'
  | 'GIGGL_CITY_PREVIEW'
  | 'SELLER_PROFILE'
  | 'SELLER_VERIFICATION'
  | 'SELLER_DASHBOARD_PENDING'
  | 'SELLER_DASHBOARD_APPROVED'
  | 'ADMIN_PANEL'
  | 'BOOKING_WIZARD'
  | 'CUSTOMER_DASHBOARD'
  | 'CUSTOMER_INBOX'
  | 'SELLER_INBOX'
  | 'CHAT_ROOM'
  | 'ADMIN_CHAT_MODERATION';

// Supported districts in Tamil Nadu
export type District =
  | 'Chennai'
  | 'Coimbatore'
  | 'Madurai'
  | 'Trichy'
  | 'Salem'
  | 'Tirunelveli'
  | 'Erode'
  | 'Vellore'
  | 'Thanjavur'
  | 'Tuticorin';

// Service categories for Giggl Tamil Nadu Marketplace
export type ServiceCategory =
  | 'Photography'
  | 'Decoration'
  | 'Catering'
  | 'Makeup'
  | 'DJ'
  | 'Travel'
  | 'Electrical & Plumbing'
  | 'Home Appliance Repair'
  | 'Beauty & Grooming'
  | 'Catering & Traditional Cook'
  | 'Bridal & Event Decor'
  | 'Photography & Videography'
  | 'AC & Refrigeration'
  | 'Automobile Service'
  | 'House Cleaning & Painting';

// Simulated developer log entry
export interface DevLog {
  id: string;
  timestamp: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'DATABASE' | 'ROUTER';
  message: string;
}

// Database schema structures matching Supabase
export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  created_at: string;
}

export interface SellerRecord {
  id: string;
  email: string;
  business_name: string;
  owner_name: string;
  phone: string;
  district: District;
  category: ServiceCategory;
  description: string;
  logo_url: string;
  banner_url: string;
  aadhaar_url: string;
  pan_url: string;
  gst_number?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'CHANGES_REQUESTED';
  admin_notes?: string;
  created_at: string;
}

export interface CustomerRecord {
  id: string;
  email: string;
  name: string;
  phone?: string;
  selected_district?: District;
  created_at: string;
}

export interface ShopViewRecord {
  id: string;
  shop_id: string;
  customer_id: string;
  viewed_at: string;
  ip_address?: string;
  device_info?: string;
}

export interface ShopFavoriteRecord {
  id: string;
  shop_id: string;
  customer_id: string;
  created_at: string;
}

export interface SearchHistoryRecord {
  id: string;
  customer_id: string;
  query: string;
  district?: District;
  category?: ServiceCategory;
  searched_at: string;
}

// Module 7 Booking & Availability Engine Types
export type BookingStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'CANCELLED' | 'COMPLETED';

export interface BookingRecord {
  id: string;
  customer_id: string; // Email of the customer
  seller_id: string; // Shop ID
  business_name: string; // Copied for offline/denormalized speed
  package_name: string;
  price: string;
  advance: string;
  event_date: string; // YYYY-MM-DD
  event_time: string; // e.g. '09:00 AM - 01:00 PM'
  event_type: string;
  venue: string;
  guest_count: number;
  notes: string;
  status: BookingStatus;
  alternative_date_suggested?: string; // YYYY-MM-DD
  alternative_notes?: string;
  created_at: string;
  // Phase 10 additions
  payment_status?: 'UNPAID' | 'ADVANCE_PAID' | 'RELEASED' | 'REFUNDED' | 'DISPUTED';
  razorpay_order_id?: string;
  razorpay_payment_id?: string;
  platform_commission?: number;
  payout_released?: boolean;
}

export interface BookingItemRecord {
  id: string;
  booking_id: string;
  name: string;
  price: string;
  quantity: number;
}

export interface AvailabilitySlotRecord {
  id: string;
  seller_id: string;
  day_of_week: number; // 0 (Sunday) to 6 (Saturday)
  slot_time: string; // e.g., "Morning (6 AM - 12 PM)", "Evening (4 PM - 10 PM)"
  max_bookings: number;
}

export interface BlockedDateRecord {
  id: string;
  seller_id: string;
  blocked_date: string; // YYYY-MM-DD
  reason: string;
}

export interface BookingLogRecord {
  id: string;
  booking_id: string;
  action: string; // e.g. 'CREATED', 'ACCEPTED', 'REJECTED', 'CANCELLED', 'RESCHEDULE_REQUESTED', 'COMPLETED'
  actor_role: 'CUSTOMER' | 'SELLER' | 'SYSTEM';
  actor_email: string;
  notes?: string;
  created_at: string;
}

// Module 8 - Communication System Types
export type MessageType = 'TEXT' | 'IMAGE' | 'DOCUMENT' | 'VOICE';

export interface ChatMessageRecord {
  id: string;
  conversation_id: string;
  sender_email: string;
  sender_role: 'CUSTOMER' | 'SELLER';
  content: string;
  message_type: MessageType;
  file_url?: string;
  file_name?: string;
  duration?: number; // for voice notes in seconds
  is_read: boolean;
  created_at: string;
}

export interface ConversationRecord {
  id: string;
  booking_id?: string; // Optional booking-linked conversation
  customer_email: string;
  customer_name: string;
  seller_id: string; // Shop ID
  seller_business_name: string;
  is_archived_by_customer: boolean;
  is_archived_by_seller: boolean;
  is_blocked_by_customer: boolean;
  is_blocked_by_seller: boolean;
  customer_typing?: boolean;
  seller_typing?: boolean;
  last_message_content?: string;
  last_message_time?: string;
  last_message_sender_role?: 'CUSTOMER' | 'SELLER';
  unread_customer_count: number;
  unread_seller_count: number;
  created_at: string;
}

export interface UserReportRecord {
  id: string;
  reporter_email: string;
  reporter_role: 'CUSTOMER' | 'SELLER';
  reported_email: string; // email of customer, or shop business/owner email
  reason: string;
  details: string;
  status: 'PENDING' | 'RESOLVED';
  conversation_id?: string; // For admin context
  created_at: string;
}

// Module 9 - Reviews & Ratings Types
export interface ReviewRecord {
  id: string;
  booking_id: string; // linked to a completed booking (Verified review)
  customer_id: string; // customer email
  customer_name: string;
  seller_id: string; // shop ID
  rating: number; // 1 to 5 stars
  content: string;
  photo_urls: string[]; // photo reviews
  likes: string[]; // array of customer emails who liked the review
  seller_reply?: string;
  seller_reply_at?: string;
  created_at: string;
}

// Module 9 - Notification Engine Types
export type NotificationType =
  | 'BOOKING_ACCEPTED'
  | 'BOOKING_REJECTED'
  | 'PAYMENT_RECEIVED'
  | 'REMINDER'
  | 'REVIEW_REQUEST'
  | 'ADMIN_BROADCAST';

export interface NotificationRecord {
  id: string;
  recipient_email: string; // customer or seller email, or 'ALL' for admin broadcasts
  recipient_role: 'CUSTOMER' | 'SELLER' | 'ALL';
  type: NotificationType;
  title: string;
  body: string;
  booking_id?: string;
  is_read: boolean;
  created_at: string;
}

// Phase 10 - Payment & Escrow Engine Types
export type TransactionType =
  | 'ADVANCE_DEPOSIT'
  | 'ESCROW_RELEASE'
  | 'PLATFORM_COMMISSION'
  | 'CUSTOMER_REFUND'
  | 'WALLET_WITHDRAWAL';

export interface LedgerRecord {
  id: string;
  booking_id: string;
  amount: number;
  type: TransactionType;
  status: 'SUCCESS' | 'FAILED' | 'PENDING';
  payment_id: string; // Razorpay payment ID (e.g. pay_N17cK8jW2d)
  order_id: string; // Razorpay order ID (e.g. order_N17cK7d9Ns)
  signature_verified: boolean;
  sender_email: string;
  recipient_email: string;
  notes?: string;
  created_at: string;
}

export interface WalletRecord {
  user_email: string;
  role: 'CUSTOMER' | 'SELLER';
  balance: number;
  escrow_held: number;
  updated_at: string;
}

export interface DisputeRecord {
  id: string;
  booking_id: string;
  customer_email: string;
  seller_email: string;
  raiser_role: 'CUSTOMER' | 'SELLER';
  reason: string;
  details: string;
  status: 'OPEN' | 'RESOLVED';
  resolution?: 'RELEASE_TO_SELLER' | 'REFUND_TO_CUSTOMER';
  resolved_at?: string;
  created_at: string;
}



