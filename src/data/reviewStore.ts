/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { ReviewRecord, NotificationRecord, NotificationType } from '../types';
import { useBookingStore } from './bookingStore';

interface ReviewState {
  reviews: ReviewRecord[];
  notifications: NotificationRecord[];
  pushEnabled: boolean;
  activePushNotification: { id: string; title: string; body: string } | null;

  // Review Actions
  addReview: (review: Omit<ReviewRecord, 'id' | 'likes' | 'created_at'>, onAddLog?: (type: string, msg: string) => void) => void;
  toggleLikeReview: (reviewId: string, customerEmail: string, onAddLog?: (type: string, msg: string) => void) => void;
  replyToReview: (reviewId: string, replyContent: string, onAddLog?: (type: string, msg: string) => void) => void;

  // Notification Actions
  addNotification: (
    recipientEmail: string,
    recipientRole: 'CUSTOMER' | 'SELLER' | 'ALL',
    type: NotificationType,
    title: string,
    body: string,
    bookingId?: string,
    onAddLog?: (type: string, msg: string) => void
  ) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: (recipientEmail: string) => void;
  clearNotifications: (recipientEmail: string) => void;
  
  // Push Notification Simulation Actions
  togglePushEnabled: () => void;
  dismissPushNotification: () => void;
}

// Pre-seeded reviews for our shops so the app looks populated
const INITIAL_REVIEWS: ReviewRecord[] = [
  {
    id: 'rev_1',
    booking_id: 'bk_seeded_completed_1',
    customer_id: 'sivachalam59@gmail.com',
    customer_name: 'Sivachalam S',
    seller_id: 'sel_m6_1',
    rating: 5,
    content: 'Outstanding photography! Vasanth captured our family moments with extreme detail. The traditional lighting in our Cathedral Road home was captured beautifully. Best in Chennai!',
    photo_urls: [
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80'
    ],
    likes: ['karthik.tn@gmail.com', 'meena.sundar@yahoo.com'],
    seller_reply: 'Thank you Sivachalam! It was our absolute privilege to photograph your beautiful family event. Looking forward to capturing more memories!',
    seller_reply_at: '2026-06-20T11:45:00Z',
    created_at: '2026-06-19T08:30:00Z'
  },
  {
    id: 'rev_2',
    booking_id: 'bk_seeded_completed_2',
    customer_id: 'karthik.tn@gmail.com',
    customer_name: 'Karthik Raja',
    seller_id: 'sel_m6_2',
    rating: 4,
    content: 'The authentic Kongu Naadu leaf feast was incredible! Dual Payasam (Elaneer and Paruppu) was the highlight. The staff were clean, professional and well-mannered. Minus 1 star only because they arrived 15 mins late for setup.',
    photo_urls: [
      'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=400&q=80'
    ],
    likes: ['sivachalam59@gmail.com'],
    created_at: '2026-06-18T14:20:00Z'
  }
];

// Pre-seeded notifications
const INITIAL_NOTIFICATIONS: NotificationRecord[] = [
  {
    id: 'not_1',
    recipient_email: 'sivachalam59@gmail.com',
    recipient_role: 'CUSTOMER',
    type: 'ADMIN_BROADCAST',
    title: '🎉 Giggl Chennai Expansion!',
    body: 'We have registered 50+ verified local specialists across Chennai, Salem and Madurai. Enjoy cultural guarantees!',
    is_read: false,
    created_at: '2026-06-25T09:00:00Z'
  },
  {
    id: 'not_2',
    recipient_email: 'sivachalam59@gmail.com',
    recipient_role: 'CUSTOMER',
    type: 'REVIEW_REQUEST',
    title: '📸 Review your past gig with Vasanth & Co!',
    body: 'Your booking has been completed. Share your photo review and help the Tamil Nadu community.',
    booking_id: 'bk_seeded_completed_1',
    is_read: false,
    created_at: '2026-06-20T10:00:00Z'
  }
];

export const useReviewStore = create<ReviewState>((set, get) => ({
  reviews: JSON.parse(localStorage.getItem('giggl_reviews') || JSON.stringify(INITIAL_REVIEWS)),
  notifications: JSON.parse(localStorage.getItem('giggl_notifications') || JSON.stringify(INITIAL_NOTIFICATIONS)),
  pushEnabled: JSON.parse(localStorage.getItem('giggl_push_enabled') || 'true'),
  activePushNotification: null,

  addReview: (review, onAddLog) => {
    const bookings = useBookingStore.getState().bookings;
    const booking = bookings.find((b: any) => b.id === review.booking_id);

    if (!booking || booking.status !== 'COMPLETED' || booking.customer_id.toLowerCase() !== review.customer_id.toLowerCase()) {
      if (onAddLog) {
        onAddLog('WARNING', `Review Denied: No completed contract found for Booking #${review.booking_id}.`);
      }
      return;
    }

    const newReview: ReviewRecord = {
      ...review,
      id: `rev_${Date.now()}`,
      likes: [],
      created_at: new Date().toISOString()
    };

    const updatedReviews = [newReview, ...get().reviews];
    set({ reviews: updatedReviews });
    localStorage.setItem('giggl_reviews', JSON.stringify(updatedReviews));

    if (onAddLog) {
      onAddLog('DATABASE', `INSERT INTO reviews (id, booking_id, customer_id, rating, content) VALUES ('${newReview.id}', '${newReview.booking_id}', '${newReview.customer_id}', ${newReview.rating}, ...)`);
      onAddLog('SUCCESS', `Verified review submitted for ${booking.business_name}!`);
    }

    // Automatically send notification to the seller that they got reviewed
    const sellerId = booking.seller_id;
    const sellerEmail = booking.seller_id; // In our system seller_id or email can be matched
    get().addNotification(
      booking.seller_id, // We can send to seller
      'SELLER',
      'REMINDER',
      'New Verified Review! ⭐',
      `${review.customer_name} left you a ${review.rating}-star verified review.`,
      review.booking_id,
      onAddLog
    );
  },

  toggleLikeReview: (reviewId, customerEmail, onAddLog) => {
    const updatedReviews = get().reviews.map(r => {
      if (r.id === reviewId) {
        const hasLiked = r.likes.includes(customerEmail);
        const newLikes = hasLiked 
          ? r.likes.filter(email => email !== customerEmail)
          : [...r.likes, customerEmail];
        
        if (onAddLog) {
          onAddLog('DATABASE', hasLiked 
            ? `DELETE FROM review_likes WHERE review_id = '${reviewId}' AND user_email = '${customerEmail}'`
            : `INSERT INTO review_likes (review_id, user_email) VALUES ('${reviewId}', '${customerEmail}')`
          );
        }

        return { ...r, likes: newLikes };
      }
      return r;
    });

    set({ reviews: updatedReviews });
    localStorage.setItem('giggl_reviews', JSON.stringify(updatedReviews));
  },

  replyToReview: (reviewId, replyContent, onAddLog) => {
    const updatedReviews = get().reviews.map(r => {
      if (r.id === reviewId) {
        if (onAddLog) {
          onAddLog('DATABASE', `UPDATE reviews SET seller_reply = '...', seller_reply_at = '${new Date().toISOString()}' WHERE id = '${reviewId}'`);
        }
        return {
          ...r,
          seller_reply: replyContent,
          seller_reply_at: new Date().toISOString()
        };
      }
      return r;
    });

    set({ reviews: updatedReviews });
    localStorage.setItem('giggl_reviews', JSON.stringify(updatedReviews));
  },

  addNotification: (recipientEmail, recipientRole, type, title, body, bookingId, onAddLog) => {
    const newNotification: NotificationRecord = {
      id: `not_${Date.now()}`,
      recipient_email: recipientEmail,
      recipient_role: recipientRole,
      type,
      title,
      body,
      booking_id: bookingId,
      is_read: false,
      created_at: new Date().toISOString()
    };

    const updatedNotifications = [newNotification, ...get().notifications];
    set({ notifications: updatedNotifications });
    localStorage.setItem('giggl_notifications', JSON.stringify(updatedNotifications));

    if (onAddLog) {
      onAddLog('DATABASE', `INSERT INTO notifications (id, recipient, type, title) VALUES ('${newNotification.id}', '${recipientEmail}', '${type}', '${title}')`);
    }

    // Trigger simulated push notification if enabled
    if (get().pushEnabled) {
      set({ activePushNotification: { id: newNotification.id, title, body } });
      
      // Auto dismiss after 6 seconds
      setTimeout(() => {
        const active = get().activePushNotification;
        if (active && active.id === newNotification.id) {
          set({ activePushNotification: null });
        }
      }, 6000);
    }
  },

  markAsRead: (notificationId) => {
    const updated = get().notifications.map(n => 
      n.id === notificationId ? { ...n, is_read: true } : n
    );
    set({ notifications: updated });
    localStorage.setItem('giggl_notifications', JSON.stringify(updated));
  },

  markAllAsRead: (recipientEmail) => {
    const updated = get().notifications.map(n => 
      (n.recipient_email === recipientEmail || n.recipient_email === 'ALL') ? { ...n, is_read: true } : n
    );
    set({ notifications: updated });
    localStorage.setItem('giggl_notifications', JSON.stringify(updated));
  },

  clearNotifications: (recipientEmail) => {
    const updated = get().notifications.filter(n => 
      n.recipient_email !== recipientEmail && n.recipient_email !== 'ALL'
    );
    set({ notifications: updated });
    localStorage.setItem('giggl_notifications', JSON.stringify(updated));
  },

  togglePushEnabled: () => {
    const val = !get().pushEnabled;
    set({ pushEnabled: val });
    localStorage.setItem('giggl_push_enabled', JSON.stringify(val));
  },

  dismissPushNotification: () => {
    set({ activePushNotification: null });
  }
}));
