/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  BookingRecord, 
  BookingItemRecord, 
  AvailabilitySlotRecord, 
  BlockedDateRecord, 
  BookingLogRecord,
  BookingStatus,
  SellerRecord
} from '../types';
import { useReviewStore } from './reviewStore';

/* ============================================================================
   SUPABASE POSTGRESQL SCHEMA (SQL Blueprint for Module 7)
   ============================================================================

   -- 1. Bookings Table
   CREATE TABLE bookings (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       customer_id TEXT NOT NULL, -- Customer email representation
       seller_id TEXT NOT NULL, -- Reference to seller profile
       business_name TEXT NOT NULL,
       package_name TEXT NOT NULL,
       price TEXT NOT NULL,
       advance TEXT NOT NULL,
       event_date DATE NOT NULL,
       event_time TEXT NOT NULL,
       event_type TEXT NOT NULL,
       venue TEXT NOT NULL,
       guest_count INTEGER NOT NULL,
       notes TEXT,
       status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'ACCEPTED', 'REJECTED', 'CANCELLED', 'COMPLETED')),
       alternative_date_suggested DATE,
       alternative_notes TEXT,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
   );

   -- 2. Booking Items Table
   CREATE TABLE booking_items (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
       name TEXT NOT NULL,
       price TEXT NOT NULL,
       quantity INTEGER NOT NULL DEFAULT 1
   );

   -- 3. Availability Table
   CREATE TABLE availability (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       seller_id TEXT NOT NULL,
       day_of_week INTEGER NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
       slot_time TEXT NOT NULL,
       max_bookings INTEGER NOT NULL DEFAULT 1
   );

   -- 4. Blocked Dates Table
   CREATE TABLE blocked_dates (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       seller_id TEXT NOT NULL,
       blocked_date DATE NOT NULL,
       reason TEXT NOT NULL,
       UNIQUE(seller_id, blocked_date)
   );

   -- 5. Booking Logs Table
   CREATE TABLE booking_logs (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       booking_id UUID REFERENCES bookings(id) ON DELETE CASCADE,
       action TEXT NOT NULL,
       actor_role TEXT NOT NULL CHECK (actor_role IN ('CUSTOMER', 'SELLER', 'SYSTEM')),
       actor_email TEXT NOT NULL,
       notes TEXT,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
   );

   ============================================================================
   SUPABASE ROW LEVEL SECURITY (RLS) POLICIES
   ============================================================================

   -- Enable RLS on all tables
   ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
   ALTER TABLE booking_items ENABLE ROW LEVEL SECURITY;
   ALTER TABLE availability ENABLE ROW LEVEL SECURITY;
   ALTER TABLE blocked_dates ENABLE ROW LEVEL SECURITY;
   ALTER TABLE booking_logs ENABLE ROW LEVEL SECURITY;

   -- Bookings Policies
   CREATE POLICY "Users can insert their own bookings"
   ON bookings FOR INSERT
   WITH CHECK (auth.jwt() ->> 'email' = customer_id);

   CREATE POLICY "Customers can view their own bookings"
   ON bookings FOR SELECT
   USING (auth.jwt() ->> 'email' = customer_id);

   CREATE POLICY "Sellers can view bookings mapped to them"
   ON bookings FOR SELECT
   USING (auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = seller_id));

   CREATE POLICY "Customers and Sellers can update their shared bookings"
   ON bookings FOR UPDATE
   USING (
       auth.jwt() ->> 'email' = customer_id OR 
       auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = seller_id)
   );

   -- Blocked Dates Policies
   CREATE POLICY "Sellers can manage their blocked dates"
   ON blocked_dates FOR ALL
   USING (auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = seller_id));

   CREATE POLICY "Anyone can view blocked dates"
   ON blocked_dates FOR SELECT
   USING (true);

   -- Availability Policies
   CREATE POLICY "Sellers can manage availability"
   ON availability FOR ALL
   USING (auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = seller_id));

   CREATE POLICY "Anyone can view availability slots"
   ON availability FOR SELECT
   USING (true);
*/

interface BookingState {
  bookings: BookingRecord[];
  blockedDates: BlockedDateRecord[];
  availabilitySlots: AvailabilitySlotRecord[];
  bookingLogs: BookingLogRecord[];
  isLoading: boolean;

  // Actions
  fetchBookings: (userId: string, role: 'CUSTOMER' | 'SELLER', onAddLog?: (type: string, msg: string) => void) => void;
  createBooking: (
    booking: Omit<BookingRecord, 'id' | 'status' | 'created_at'>, 
    sellers: SellerRecord[],
    onAddLog?: (type: string, msg: string) => void
  ) => { success: boolean; error?: string; booking?: BookingRecord };
  
  acceptBooking: (bookingId: string, actorEmail: string, onAddLog?: (type: string, msg: string) => void) => void;
  rejectBooking: (bookingId: string, reason: string, actorEmail: string, onAddLog?: (type: string, msg: string) => void) => void;
  suggestAlternativeDate: (bookingId: string, date: string, notes: string, actorEmail: string, onAddLog?: (type: string, msg: string) => void) => void;
  cancelBooking: (bookingId: string, actorEmail: string, onAddLog?: (type: string, msg: string) => void) => void;
  rescheduleBooking: (bookingId: string, newDate: string, newTime: string, actorEmail: string, onAddLog?: (type: string, msg: string) => void) => void;
  markCompleted: (bookingId: string, actorEmail: string, onAddLog?: (type: string, msg: string) => void) => void;
  
  // Schedule Block Management
  blockDate: (sellerId: string, date: string, reason: string, onAddLog?: (type: string, msg: string) => void) => boolean;
  unblockDate: (sellerId: string, date: string, onAddLog?: (type: string, msg: string) => void) => void;
  
  // Helper queries
  isDateAvailable: (sellerId: string, date: string, slotTime: string) => boolean;
}

// Seed Initial Bookings data
const INITIAL_BOOKINGS: BookingRecord[] = [
  {
    id: 'bk_1',
    customer_id: 'sivachalam59@gmail.com',
    seller_id: 'sel_m6_1', // Vasanth & Co Cinema
    business_name: 'Vasanth & Co Cinema',
    package_name: 'Starter Candid Capture',
    price: '₹35,000',
    advance: '₹7,000',
    event_date: '2026-07-15',
    event_time: 'Full Day Event (9:00 AM - 6:00 PM)',
    event_type: 'Engagement Ceremony',
    venue: 'Sri Meenakshi Mahal, Cathedral Road, Chennai',
    guest_count: 350,
    notes: 'Please cover traditional rituals of both sides with high priority on candid snaps.',
    status: 'PENDING',
    created_at: '2026-06-25T10:00:00Z'
  },
  {
    id: 'bk_2',
    customer_id: 'sivachalam59@gmail.com',
    seller_id: 'sel_m6_2', // Kongu Naadu Royal Catering
    business_name: 'Kongu Naadu Royal Catering',
    package_name: 'Traditional Leaf Feast',
    price: '₹450 / Plate',
    advance: '₹5,000 Base Deposit',
    event_date: '2026-08-02',
    event_time: 'Lunch Session (11:00 AM - 3:00 PM)',
    event_type: 'Family Gathering',
    venue: 'Royal Gardens Ground, Peelamedu, Coimbatore',
    guest_count: 150,
    notes: 'Dual traditional Payasam must be Elaneer and Paruppu.',
    status: 'ACCEPTED',
    created_at: '2026-06-24T14:30:00Z'
  }
];

const INITIAL_BLOCKED_DATES: BlockedDateRecord[] = [
  { id: 'blk_1', seller_id: 'sel_m6_1', blocked_date: '2026-07-04', reason: 'Family festival event at village temple' },
  { id: 'blk_2', seller_id: 'sel_m6_2', blocked_date: '2026-08-15', reason: 'National holiday - full staff unavailable' }
];

const INITIAL_SLOTS: AvailabilitySlotRecord[] = [
  { id: 'sl_1', seller_id: 'sel_m6_1', day_of_week: 0, slot_time: 'Morning Session (6 AM - 12 PM)', max_bookings: 1 },
  { id: 'sl_2', seller_id: 'sel_m6_1', day_of_week: 0, slot_time: 'Evening Session (4 PM - 10 PM)', max_bookings: 1 },
  { id: 'sl_3', seller_id: 'sel_m6_1', day_of_week: 6, slot_time: 'Full Day Event (9:00 AM - 6:00 PM)', max_bookings: 2 }
];

const INITIAL_LOGS: BookingLogRecord[] = [
  {
    id: 'blg_1',
    booking_id: 'bk_1',
    action: 'CREATED',
    actor_role: 'CUSTOMER',
    actor_email: 'sivachalam59@gmail.com',
    notes: 'Booking requested for Starter Candid Capture package.',
    created_at: '2026-06-25T10:00:00Z'
  },
  {
    id: 'blg_2',
    booking_id: 'bk_2',
    action: 'CREATED',
    actor_role: 'CUSTOMER',
    actor_email: 'sivachalam59@gmail.com',
    notes: 'Catering feast deposit processed.',
    created_at: '2026-06-24T14:30:00Z'
  },
  {
    id: 'blg_3',
    booking_id: 'bk_2',
    action: 'ACCEPTED',
    actor_role: 'SELLER',
    actor_email: 'contact@konguroyal.com',
    notes: 'Date confirmed. Ingredients and catering logistics locked.',
    created_at: '2026-06-24T16:00:00Z'
  }
];

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: JSON.parse(localStorage.getItem('giggl_bookings') || JSON.stringify(INITIAL_BOOKINGS)),
  blockedDates: JSON.parse(localStorage.getItem('giggl_blocked_dates') || JSON.stringify(INITIAL_BLOCKED_DATES)),
  availabilitySlots: INITIAL_SLOTS,
  bookingLogs: JSON.parse(localStorage.getItem('giggl_booking_logs') || JSON.stringify(INITIAL_LOGS)),
  isLoading: false,

  fetchBookings: (userId, role, onAddLog) => {
    set({ isLoading: true });
    if (onAddLog) {
      if (role === 'CUSTOMER') {
        onAddLog('DATABASE', `SELECT * FROM bookings WHERE customer_id = '${userId}' ORDER BY created_at DESC`);
      } else {
        onAddLog('DATABASE', `SELECT * FROM bookings WHERE seller_id = '${userId}' ORDER BY created_at DESC`);
      }
    }
    setTimeout(() => {
      set({ isLoading: false });
    }, 300);
  },

  createBooking: (bookingData, sellers, onAddLog) => {
    const state = get();
    
    // 1. Validation Rule: Cannot book past dates
    const todayStr = new Date().toISOString().split('T')[0];
    if (bookingData.event_date < todayStr) {
      if (onAddLog) onAddLog('WARNING', `Booking Validation Failed: Event date ${bookingData.event_date} is in the past.`);
      return { success: false, error: 'Cannot book past dates.' };
    }

    // 2. Validation Rule: Cannot book unapproved seller shop
    const targetSeller = sellers.find(s => s.id === bookingData.seller_id);
    if (!targetSeller || targetSeller.status !== 'APPROVED') {
      if (onAddLog) onAddLog('WARNING', `Booking Validation Failed: Target seller is either not found or not approved.`);
      return { success: false, error: 'Cannot book unpublished or unapproved shops.' };
    }

    // 3. Validation Rule: Cannot book blocked dates
    const isBlocked = state.blockedDates.some(
      b => b.seller_id === bookingData.seller_id && b.blocked_date === bookingData.event_date
    );
    if (isBlocked) {
      if (onAddLog) onAddLog('WARNING', `Booking Validation Failed: Date ${bookingData.event_date} is explicitly blocked by the seller.`);
      return { success: false, error: 'The selected date is blocked by this seller. Please choose an alternative date.' };
    }

    // 4. Validation Rule: No double booking (already accepted booking on same slot)
    const isDoubleBooked = state.bookings.some(
      b => b.seller_id === bookingData.seller_id && 
           b.event_date === bookingData.event_date && 
           b.event_time === bookingData.event_time &&
           b.status === 'ACCEPTED'
    );
    if (isDoubleBooked) {
      if (onAddLog) onAddLog('WARNING', `Booking Validation Failed: Seller already has an accepted booking on ${bookingData.event_date} for ${bookingData.event_time}`);
      return { success: false, error: 'This time slot is already booked and accepted. Please choose another slot or date.' };
    }

    // Create Booking Record
    const newBooking: BookingRecord = {
      ...bookingData,
      id: 'bk_' + Math.random().toString(36).substring(2, 11),
      status: 'PENDING',
      created_at: new Date().toISOString()
    };

    // Create Log Record
    const newLog: BookingLogRecord = {
      id: 'blg_' + Math.random().toString(36).substring(2, 11),
      booking_id: newBooking.id,
      action: 'CREATED',
      actor_role: 'CUSTOMER',
      actor_email: bookingData.customer_id,
      notes: `Requested "${bookingData.package_name}" package for ${bookingData.event_type}.`,
      created_at: new Date().toISOString()
    };

    const updatedBookings = [newBooking, ...state.bookings];
    const updatedLogs = [newLog, ...state.bookingLogs];

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedLogs));

    set({ 
      bookings: updatedBookings, 
      bookingLogs: updatedLogs 
    });

    if (onAddLog) {
      onAddLog('DATABASE', `BEGIN TRANSACTION;`);
      onAddLog('DATABASE', `INSERT INTO bookings (id, customer_id, seller_id, package_name, event_date, event_time, status) VALUES ('${newBooking.id}', '${newBooking.customer_id}', '${newBooking.seller_id}', '${newBooking.package_name}', '${newBooking.event_date}', '${newBooking.event_time}', 'PENDING');`);
      onAddLog('DATABASE', `INSERT INTO booking_logs (id, booking_id, action, actor_role, actor_email, notes) VALUES ('${newLog.id}', '${newBooking.id}', 'CREATED', 'CUSTOMER', '${newBooking.customer_id}', 'Booking wizard completed');`);
      onAddLog('DATABASE', `COMMIT;`);
      onAddLog('SUCCESS', `Booking request for ${newBooking.business_name} successfully sent! Status is PENDING.`);
    }

    // Trigger Notification to Seller
    if (targetSeller) {
      useReviewStore.getState().addNotification(
        targetSeller.email,
        'SELLER',
        'REMINDER',
        'New Gig Request! 🔔',
        `A customer has requested your "${bookingData.package_name}" package for ${bookingData.event_date}.`,
        newBooking.id,
        onAddLog
      );
    }

    return { success: true, booking: newBooking };
  },

  acceptBooking: (bookingId, actorEmail, onAddLog) => {
    const state = get();
    const updatedBookings = state.bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: 'ACCEPTED' as const };
      }
      return b;
    });

    const newLog: BookingLogRecord = {
      id: 'blg_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      action: 'ACCEPTED',
      actor_role: 'SELLER',
      actor_email: actorEmail,
      notes: 'Booking accepted by professional seller. Lock-in deposit secure.',
      created_at: new Date().toISOString()
    };

    const updatedLogs = [newLog, ...state.bookingLogs];

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedLogs));

    set({ bookings: updatedBookings, bookingLogs: updatedLogs });

    // Trigger Notification for Acceptance & Payment Received
    const activeBooking = state.bookings.find(b => b.id === bookingId);
    if (activeBooking) {
      // 1. Notify Customer of Acceptance
      useReviewStore.getState().addNotification(
        activeBooking.customer_id,
        'CUSTOMER',
        'BOOKING_ACCEPTED',
        'Booking Accepted! 🤝',
        `Your booking for "${activeBooking.package_name}" with ${activeBooking.business_name} on ${activeBooking.event_date} has been accepted.`,
        bookingId,
        onAddLog
      );
      // 2. Notify Customer of Escrow advance payment received
      useReviewStore.getState().addNotification(
        activeBooking.customer_id,
        'CUSTOMER',
        'PAYMENT_RECEIVED',
        'Payment Advance Locked 🛡️',
        `Your escrow advance of ${activeBooking.advance} has been safely received and locked.`,
        bookingId,
        onAddLog
      );
      // 3. Notify Seller of Advance secure in escrow
      useReviewStore.getState().addNotification(
        actorEmail,
        'SELLER',
        'PAYMENT_RECEIVED',
        'Advance Secure in Escrow 💰',
        `Advance of ${activeBooking.advance} for booking ${bookingId} is now locked in Giggl escrow.`,
        bookingId,
        onAddLog
      );
    }

    if (onAddLog) {
      onAddLog('DATABASE', `UPDATE bookings SET status = 'ACCEPTED' WHERE id = '${bookingId}'`);
      onAddLog('DATABASE', `INSERT INTO booking_logs (id, booking_id, action, actor_role, actor_email, notes) VALUES ('${newLog.id}', '${bookingId}', 'ACCEPTED', 'SELLER', '${actorEmail}', 'Catering/Audio/Decors Locked')`);
      onAddLog('SUCCESS', `Booking request APPROVED. Moving to ACCEPTED contract state.`);
    }
  },

  rejectBooking: (bookingId, reason, actorEmail, onAddLog) => {
    const state = get();
    const updatedBookings = state.bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: 'REJECTED' as const };
      }
      return b;
    });

    const newLog: BookingLogRecord = {
      id: 'blg_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      action: 'REJECTED',
      actor_role: 'SELLER',
      actor_email: actorEmail,
      notes: `Rejected by seller. Reason: ${reason}`,
      created_at: new Date().toISOString()
    };

    const updatedLogs = [newLog, ...state.bookingLogs];

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedLogs));

    set({ bookings: updatedBookings, bookingLogs: updatedLogs });

    // Trigger Notification to Customer of Rejection
    const activeBooking = state.bookings.find(b => b.id === bookingId);
    if (activeBooking) {
      useReviewStore.getState().addNotification(
        activeBooking.customer_id,
        'CUSTOMER',
        'BOOKING_REJECTED',
        'Booking Declined ❌',
        `Your booking request with ${activeBooking.business_name} was declined. Reason: ${reason}`,
        bookingId,
        onAddLog
      );
    }

    if (onAddLog) {
      onAddLog('DATABASE', `UPDATE bookings SET status = 'REJECTED' WHERE id = '${bookingId}'`);
      onAddLog('DATABASE', `INSERT INTO booking_logs (id, booking_id, action, actor_role, actor_email, notes) VALUES ('${newLog.id}', '${bookingId}', 'REJECTED', 'SELLER', '${actorEmail}', '${reason}')`);
      onAddLog('WARNING', `Booking contract set to REJECTED. Security advance refunded.`);
    }
  },

  suggestAlternativeDate: (bookingId, date, notes, actorEmail, onAddLog) => {
    const state = get();
    const updatedBookings = state.bookings.map(b => {
      if (b.id === bookingId) {
        return { 
          ...b, 
          alternative_date_suggested: date,
          alternative_notes: notes
        };
      }
      return b;
    });

    const newLog: BookingLogRecord = {
      id: 'blg_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      action: 'RESCHEDULE_REQUESTED',
      actor_role: 'SELLER',
      actor_email: actorEmail,
      notes: `Seller suggested rescheduling to ${date}. Notes: ${notes}`,
      created_at: new Date().toISOString()
    };

    const updatedLogs = [newLog, ...state.bookingLogs];

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedLogs));

    set({ bookings: updatedBookings, bookingLogs: updatedLogs });

    if (onAddLog) {
      onAddLog('DATABASE', `UPDATE bookings SET alternative_date_suggested = '${date}', alternative_notes = '${notes}' WHERE id = '${bookingId}'`);
      onAddLog('DATABASE', `INSERT INTO booking_logs (id, booking_id, action, actor_role, actor_email, notes) VALUES ('${newLog.id}', '${bookingId}', 'RESCHEDULE_REQUESTED', 'SELLER', '${actorEmail}', '${notes}')`);
      onAddLog('INFO', `Alternative date suggested to customer: ${date}`);
    }
  },

  cancelBooking: (bookingId, actorEmail, onAddLog) => {
    const state = get();
    const updatedBookings = state.bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: 'CANCELLED' as const };
      }
      return b;
    });

    const newLog: BookingLogRecord = {
      id: 'blg_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      action: 'CANCELLED',
      actor_role: 'CUSTOMER',
      actor_email: actorEmail,
      notes: 'Cancelled by customer before seller acceptance.',
      created_at: new Date().toISOString()
    };

    const updatedLogs = [newLog, ...state.bookingLogs];

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedLogs));

    set({ bookings: updatedBookings, bookingLogs: updatedLogs });

    if (onAddLog) {
      onAddLog('DATABASE', `UPDATE bookings SET status = 'CANCELLED' WHERE id = '${bookingId}'`);
      onAddLog('DATABASE', `INSERT INTO booking_logs (id, booking_id, action, actor_role, actor_email) VALUES ('${newLog.id}', '${bookingId}', 'CANCELLED', 'CUSTOMER', '${actorEmail}')`);
      onAddLog('SUCCESS', `Booking cancelled. Any pending block cleared.`);
    }
  },

  rescheduleBooking: (bookingId, newDate, newTime, actorEmail, onAddLog) => {
    const state = get();
    const updatedBookings = state.bookings.map(b => {
      if (b.id === bookingId) {
        return { 
          ...b, 
          event_date: newDate,
          event_time: newTime,
          status: 'PENDING' as const, // Reset to pending to await seller confirmation
          alternative_date_suggested: undefined,
          alternative_notes: undefined
        };
      }
      return b;
    });

    const newLog: BookingLogRecord = {
      id: 'blg_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      action: 'RESCHEDULE_REQUESTED',
      actor_role: 'CUSTOMER',
      actor_email: actorEmail,
      notes: `Rescheduled to ${newDate} at ${newTime}. Re-awaiting seller approval.`,
      created_at: new Date().toISOString()
    };

    const updatedLogs = [newLog, ...state.bookingLogs];

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedLogs));

    set({ bookings: updatedBookings, bookingLogs: updatedLogs });

    if (onAddLog) {
      onAddLog('DATABASE', `UPDATE bookings SET event_date = '${newDate}', event_time = '${newTime}', status = 'PENDING', alternative_date_suggested = NULL WHERE id = '${bookingId}'`);
      onAddLog('DATABASE', `INSERT INTO booking_logs (id, booking_id, action, actor_role, actor_email) VALUES ('${newLog.id}', '${bookingId}', 'RESCHEDULE_REQUESTED', 'CUSTOMER', '${actorEmail}')`);
      onAddLog('SUCCESS', `Reschedule applied. Request reverted to PENDING for confirmation.`);
    }
  },

  markCompleted: (bookingId, actorEmail, onAddLog) => {
    const state = get();
    const updatedBookings = state.bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, status: 'COMPLETED' as const };
      }
      return b;
    });

    const newLog: BookingLogRecord = {
      id: 'blg_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      action: 'COMPLETED',
      actor_role: 'SELLER',
      actor_email: actorEmail,
      notes: 'Service successfully rendered! Escrow funds released to seller wallet.',
      created_at: new Date().toISOString()
    };

    const updatedLogs = [newLog, ...state.bookingLogs];

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedLogs));

    set({ bookings: updatedBookings, bookingLogs: updatedLogs });

    // Trigger Notification to Customer for Review Request
    const activeBooking = state.bookings.find(b => b.id === bookingId);
    if (activeBooking) {
      // Notify Customer of completion and request feedback
      useReviewStore.getState().addNotification(
        activeBooking.customer_id,
        'CUSTOMER',
        'REVIEW_REQUEST',
        'Review Your Past Gig! ⭐',
        `How was your experience with "${activeBooking.business_name}"? Leave a verified review and share photos!`,
        bookingId,
        onAddLog
      );
    }

    if (onAddLog) {
      onAddLog('DATABASE', `UPDATE bookings SET status = 'COMPLETED' WHERE id = '${bookingId}'`);
      onAddLog('DATABASE', `INSERT INTO booking_logs (id, booking_id, action, actor_role, actor_email) VALUES ('${newLog.id}', '${bookingId}', 'COMPLETED', 'SELLER', '${actorEmail}')`);
      onAddLog('SUCCESS', `Booking marked as COMPLETED. Professional gig finalized!`);
    }
  },

  blockDate: (sellerId, date, reason, onAddLog) => {
    const state = get();
    
    // Prevent double block
    const alreadyBlocked = state.blockedDates.some(b => b.seller_id === sellerId && b.blocked_date === date);
    if (alreadyBlocked) return false;

    const newBlock: BlockedDateRecord = {
      id: 'blk_' + Math.random().toString(36).substring(2, 11),
      seller_id: sellerId,
      blocked_date: date,
      reason: reason || 'Explicitly blocked by professional'
    };

    const updatedBlocked = [...state.blockedDates, newBlock];
    localStorage.setItem('giggl_blocked_dates', JSON.stringify(updatedBlocked));
    set({ blockedDates: updatedBlocked });

    if (onAddLog) {
      onAddLog('DATABASE', `INSERT INTO blocked_dates (id, seller_id, blocked_date, reason) VALUES ('${newBlock.id}', '${sellerId}', '${date}', '${newBlock.reason}')`);
      onAddLog('SUCCESS', `Date ${date} is now blocked for all customer wizards.`);
    }

    return true;
  },

  unblockDate: (sellerId, date, onAddLog) => {
    const state = get();
    const updatedBlocked = state.blockedDates.filter(b => !(b.seller_id === sellerId && b.blocked_date === date));
    localStorage.setItem('giggl_blocked_dates', JSON.stringify(updatedBlocked));
    set({ blockedDates: updatedBlocked });

    if (onAddLog) {
      onAddLog('DATABASE', `DELETE FROM blocked_dates WHERE seller_id = '${sellerId}' AND blocked_date = '${date}'`);
      onAddLog('SUCCESS', `Date ${date} has been unblocked.`);
    }
  },

  isDateAvailable: (sellerId, date, slotTime) => {
    const state = get();
    
    // Check blocked date first
    const isBlocked = state.blockedDates.some(b => b.seller_id === sellerId && b.blocked_date === date);
    if (isBlocked) return false;

    // Check accepted bookings on same slot
    const bookingsCount = state.bookings.filter(
      b => b.seller_id === sellerId && 
           b.event_date === date && 
           b.event_time === slotTime && 
           b.status === 'ACCEPTED'
    ).length;

    // Default max booking logic (1 per slot unless configured)
    const slotLimit = 1;
    return bookingsCount < slotLimit;
  }
}));
