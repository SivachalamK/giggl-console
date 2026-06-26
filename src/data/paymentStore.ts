/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { LedgerRecord, WalletRecord, DisputeRecord, BookingRecord } from '../types';
import { useBookingStore } from './bookingStore';
import { useReviewStore } from './reviewStore';

// Helper to parse price string to clean number
export const parseAmountToNumber = (amountStr: string, qty: number = 1): number => {
  if (!amountStr) return 0;
  // Strip non-numeric characters except decimal
  const clean = amountStr.replace(/[^0-9.]/g, '');
  const num = parseFloat(clean);
  if (isNaN(num)) return 0;
  if (amountStr.toLowerCase().includes('plate') || amountStr.toLowerCase().includes('hour')) {
    return num * qty;
  }
  return num;
};

interface PaymentState {
  ledger: LedgerRecord[];
  wallets: WalletRecord[];
  disputes: DisputeRecord[];
  platformCommissionRate: number; // e.g. 0.10 for 10%
  isVerifyingSignature: boolean;

  // Actions
  getWallet: (email: string, role: 'CUSTOMER' | 'SELLER') => WalletRecord;
  createRazorpayOrder: (
    bookingId: string, 
    amount: number, 
    onAddLog?: (type: string, msg: string) => void
  ) => { orderId: string; amount: number; currency: string };

  verifyAndPayAdvance: (
    bookingId: string,
    amount: number,
    paymentId: string,
    orderId: string,
    signature: string,
    customerEmail: string,
    sellerEmail: string,
    onAddLog?: (type: string, msg: string) => void
  ) => Promise<{ success: boolean; error?: string }>;

  releaseEscrowToSeller: (
    bookingId: string,
    customerEmail: string,
    sellerEmail: string,
    onAddLog?: (type: string, msg: string) => void
  ) => void;

  refundEscrowToCustomer: (
    bookingId: string,
    customerEmail: string,
    sellerEmail: string,
    reason: string,
    onAddLog?: (type: string, msg: string) => void
  ) => void;

  raiseDisputeTicket: (
    bookingId: string,
    customerEmail: string,
    sellerEmail: string,
    raiserRole: 'CUSTOMER' | 'SELLER',
    reason: string,
    details: string,
    onAddLog?: (type: string, msg: string) => void
  ) => void;

  resolveDisputeTicket: (
    disputeId: string,
    resolution: 'RELEASE_TO_SELLER' | 'REFUND_TO_CUSTOMER',
    notes: string,
    onAddLog?: (type: string, msg: string) => void
  ) => void;

  withdrawSellerFunds: (
    sellerEmail: string,
    amount: number,
    bankDetails: { upiId?: string; accountNum?: string; ifsc?: string },
    onAddLog?: (type: string, msg: string) => void
  ) => { success: boolean; error?: string };
}

// Seed static ledger history to give context in UI
const INITIAL_LEDGER: LedgerRecord[] = [
  {
    id: 'tx_1',
    booking_id: 'bk_2',
    amount: 5000,
    type: 'ADVANCE_DEPOSIT',
    status: 'SUCCESS',
    payment_id: 'pay_Hk3n8D92ns',
    order_id: 'order_Hk2n8D91ms',
    signature_verified: true,
    sender_email: 'sivachalam59@gmail.com',
    recipient_email: 'contact@konguroyal.com',
    notes: '20% advance booking deposit locked securely in Giggl Escrow wallet.',
    created_at: '2026-06-24T14:35:00Z'
  }
];

const INITIAL_WALLETS: WalletRecord[] = [
  {
    user_email: 'sivachalam59@gmail.com',
    role: 'CUSTOMER',
    balance: 0,
    escrow_held: 5000, // bk_2 advance is in escrow
    updated_at: '2026-06-24T14:35:00Z'
  },
  {
    user_email: 'contact@konguroyal.com',
    role: 'SELLER',
    balance: 0,
    escrow_held: 0, // Held by platform escrow until completed
    updated_at: '2026-06-24T14:35:00Z'
  },
  {
    user_email: 'shop@giggl.com', // Default seller if profile fallback
    role: 'SELLER',
    balance: 12000,
    escrow_held: 0,
    updated_at: '2026-06-24T14:35:00Z'
  }
];

export const usePaymentStore = create<PaymentState>((set, get) => ({
  ledger: JSON.parse(localStorage.getItem('giggl_ledger') || JSON.stringify(INITIAL_LEDGER)),
  wallets: JSON.parse(localStorage.getItem('giggl_wallets') || JSON.stringify(INITIAL_WALLETS)),
  disputes: JSON.parse(localStorage.getItem('giggl_disputes') || '[]'),
  platformCommissionRate: 0.10, // 10% platform fee
  isVerifyingSignature: false,

  getWallet: (email, role) => {
    const state = get();
    const formattedEmail = email.toLowerCase();
    let wallet = state.wallets.find(w => w.user_email.toLowerCase() === formattedEmail && w.role === role);
    
    if (!wallet) {
      wallet = {
        user_email: email,
        role,
        balance: 0,
        escrow_held: 0,
        updated_at: new Date().toISOString()
      };
      // Save it dynamically
      const updated = [...state.wallets, wallet];
      localStorage.setItem('giggl_wallets', JSON.stringify(updated));
      set({ wallets: updated });
    }
    return wallet;
  },

  createRazorpayOrder: (bookingId, amount, onAddLog) => {
    const orderId = 'order_' + Math.random().toString(36).substring(2, 12).toUpperCase();
    if (onAddLog) {
      onAddLog('INFO', `Razorpay Order Created: ${orderId} for ₹${amount.toLocaleString()}`);
      onAddLog('DATABASE', `INSERT INTO rzp_orders (id, booking_id, amount, status) VALUES ('${orderId}', '${bookingId}', ${amount}, 'CREATED')`);
    }
    return {
      orderId,
      amount,
      currency: 'INR'
    };
  },

  verifyAndPayAdvance: async (bookingId, amount, paymentId, orderId, signature, customerEmail, sellerEmail, onAddLog) => {
    set({ isVerifyingSignature: true });
    
    if (onAddLog) {
      onAddLog('INFO', `Incoming Webhook received: Razorpay Order ${orderId}`);
      onAddLog('INFO', `Payload Signature: ${signature.substring(0, 15)}...`);
    }

    // Simulate cryptographic verification delay (like server HmacSHA256 verification)
    await new Promise(resolve => setTimeout(resolve, 800));

    // Simple robust signature validation check (it's verified in our frontend simulator)
    const isVerified = signature && signature.length > 10;
    
    if (!isVerified) {
      set({ isVerifyingSignature: false });
      if (onAddLog) {
        onAddLog('WARNING', `Razorpay Webhook verification failed. Invalid HMAC signature received.`);
      }
      return { success: false, error: 'Signature verification failed.' };
    }

    const state = get();
    
    // Create new transaction ledger record
    const newTx: LedgerRecord = {
      id: 'tx_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      amount,
      type: 'ADVANCE_DEPOSIT',
      status: 'SUCCESS',
      payment_id: paymentId,
      order_id: orderId,
      signature_verified: true,
      sender_email: customerEmail,
      recipient_email: sellerEmail,
      notes: `Advance payment of ₹${amount.toLocaleString()} received via Razorpay Gateway. Verified by webhook.`,
      created_at: new Date().toISOString()
    };

    // Update customer wallet (increment escrow balance)
    const updatedWallets = state.wallets.map(w => {
      if (w.user_email.toLowerCase() === customerEmail.toLowerCase() && w.role === 'CUSTOMER') {
        return {
          ...w,
          escrow_held: w.escrow_held + amount,
          updated_at: new Date().toISOString()
        };
      }
      return w;
    });

    const updatedLedger = [newTx, ...state.ledger];

    // Persist
    localStorage.setItem('giggl_wallets', JSON.stringify(updatedWallets));
    localStorage.setItem('giggl_ledger', JSON.stringify(updatedLedger));

    // Update Booking Record in useBookingStore
    const bookingStore = useBookingStore.getState();
    const updatedBookings = bookingStore.bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          payment_status: 'ADVANCE_PAID' as const,
          razorpay_order_id: orderId,
          razorpay_payment_id: paymentId
        };
      }
      return b;
    });

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));
    
    // Add booking log
    const bookingLogId = 'blg_' + Math.random().toString(36).substring(2, 11);
    const newBookingLog = {
      id: bookingLogId,
      booking_id: bookingId,
      action: 'ADVANCE_PAID',
      actor_role: 'CUSTOMER' as const,
      actor_email: customerEmail,
      notes: `Razorpay signature verified. Escrow wallet updated (+₹${amount.toLocaleString()}).`,
      created_at: new Date().toISOString()
    };
    const updatedBookingLogs = [newBookingLog, ...bookingStore.bookingLogs];
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedBookingLogs));

    // Set stores
    bookingStore.fetchBookings(customerEmail, 'CUSTOMER'); // Refresh
    // Directly inject in store to avoid reload delay
    // We update bookingStore state directly
    (bookingStore as any).bookings = updatedBookings;
    (bookingStore as any).bookingLogs = updatedBookingLogs;

    set({
      ledger: updatedLedger,
      wallets: updatedWallets,
      isVerifyingSignature: false
    });

    if (onAddLog) {
      onAddLog('DATABASE', `BEGIN TRANSACTION;`);
      onAddLog('DATABASE', `INSERT INTO transactions_ledger (id, booking_id, amount, type, rzp_payment_id, signature_verified) VALUES ('${newTx.id}', '${bookingId}', ${amount}, 'ADVANCE_DEPOSIT', '${paymentId}', true);`);
      onAddLog('DATABASE', `UPDATE wallets SET escrow_held = escrow_held + ${amount} WHERE user_email = '${customerEmail}' AND role = 'CUSTOMER';`);
      onAddLog('DATABASE', `UPDATE bookings SET payment_status = 'ADVANCE_PAID', razorpay_order_id = '${orderId}', razorpay_payment_id = '${paymentId}' WHERE id = '${bookingId}';`);
      onAddLog('DATABASE', `COMMIT;`);
      onAddLog('SUCCESS', `Razorpay Signature Verified! Webhook processed. escrow_held updated successfully.`);
    }

    // Notify seller
    useReviewStore.getState().addNotification(
      sellerEmail,
      'SELLER',
      'PAYMENT_RECEIVED',
      'Advance Locked in Escrow! 💰',
      `Customer ${customerEmail} paid the advance of ₹${amount.toLocaleString()} for Booking #${bookingId}. Funds are now secured in Giggl platform escrow.`,
      bookingId,
      onAddLog
    );

    return { success: true };
  },

  releaseEscrowToSeller: (bookingId, customerEmail, sellerEmail, onAddLog) => {
    const state = get();
    
    // Find the original deposit transaction
    const depositTx = state.ledger.find(tx => tx.booking_id === bookingId && tx.type === 'ADVANCE_DEPOSIT' && tx.status === 'SUCCESS');
    if (!depositTx) {
      if (onAddLog) onAddLog('WARNING', `Escrow Release Failed: No successful advance deposit found for booking #${bookingId}`);
      return;
    }

    const escrowAmt = depositTx.amount;
    const commissionAmt = Math.round(escrowAmt * state.platformCommissionRate);
    const netPayout = escrowAmt - commissionAmt;

    // Create releasing ledger entries
    const releaseTx: LedgerRecord = {
      id: 'tx_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      amount: escrowAmt,
      type: 'ESCROW_RELEASE',
      status: 'SUCCESS',
      payment_id: depositTx.payment_id,
      order_id: depositTx.order_id,
      signature_verified: true,
      sender_email: customerEmail,
      recipient_email: sellerEmail,
      notes: `Escrow release triggered on service completion. Gross: ₹${escrowAmt.toLocaleString()}`,
      created_at: new Date().toISOString()
    };

    const commissionTx: LedgerRecord = {
      id: 'tx_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      amount: commissionAmt,
      type: 'PLATFORM_COMMISSION',
      status: 'SUCCESS',
      payment_id: depositTx.payment_id,
      order_id: depositTx.order_id,
      signature_verified: true,
      sender_email: sellerEmail,
      recipient_email: 'finance@giggl.com',
      notes: `Giggl platform commission of 10% deducted on Escrow completion.`,
      created_at: new Date().toISOString()
    };

    // Update wallets:
    // 1. Customer's escrow balance decreases by escrowAmt
    // 2. Seller's withdrawable balance increases by netPayout
    const updatedWallets = state.wallets.map(w => {
      if (w.user_email.toLowerCase() === customerEmail.toLowerCase() && w.role === 'CUSTOMER') {
        return {
          ...w,
          escrow_held: Math.max(0, w.escrow_held - escrowAmt),
          updated_at: new Date().toISOString()
        };
      }
      if (w.user_email.toLowerCase() === sellerEmail.toLowerCase() && w.role === 'SELLER') {
        return {
          ...w,
          balance: w.balance + netPayout,
          updated_at: new Date().toISOString()
        };
      }
      return w;
    });

    const updatedLedger = [releaseTx, commissionTx, ...state.ledger];

    localStorage.setItem('giggl_wallets', JSON.stringify(updatedWallets));
    localStorage.setItem('giggl_ledger', JSON.stringify(updatedLedger));

    // Update Booking Record to payment RELEASED
    const bookingStore = useBookingStore.getState();
    const updatedBookings = bookingStore.bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          payment_status: 'RELEASED' as const,
          platform_commission: commissionAmt,
          payout_released: true
        };
      }
      return b;
    });

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));

    // Add booking log
    const bookingLogId = 'blg_' + Math.random().toString(36).substring(2, 11);
    const newBookingLog = {
      id: bookingLogId,
      booking_id: bookingId,
      action: 'RELEASED',
      actor_role: 'SYSTEM' as const,
      actor_email: 'finance@giggl.com',
      notes: `Released ₹${netPayout.toLocaleString()} to seller wallet (10% Commission of ₹${commissionAmt.toLocaleString()} retained).`,
      created_at: new Date().toISOString()
    };
    const updatedBookingLogs = [newBookingLog, ...bookingStore.bookingLogs];
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedBookingLogs));

    // Sync stores
    (bookingStore as any).bookings = updatedBookings;
    (bookingStore as any).bookingLogs = updatedBookingLogs;

    set({
      ledger: updatedLedger,
      wallets: updatedWallets
    });

    if (onAddLog) {
      onAddLog('DATABASE', `BEGIN TRANSACTION;`);
      onAddLog('DATABASE', `UPDATE wallets SET escrow_held = escrow_held - ${escrowAmt} WHERE user_email = '${customerEmail}' AND role = 'CUSTOMER';`);
      onAddLog('DATABASE', `UPDATE wallets SET balance = balance + ${netPayout} WHERE user_email = '${sellerEmail}' AND role = 'SELLER';`);
      onAddLog('DATABASE', `INSERT INTO transactions_ledger (id, booking_id, amount, type) VALUES ('${releaseTx.id}', '${bookingId}', ${escrowAmt}, 'ESCROW_RELEASE');`);
      onAddLog('DATABASE', `INSERT INTO transactions_ledger (id, booking_id, amount, type) VALUES ('${commissionTx.id}', '${bookingId}', ${commissionAmt}, 'PLATFORM_COMMISSION');`);
      onAddLog('DATABASE', `UPDATE bookings SET payment_status = 'RELEASED' WHERE id = '${bookingId}';`);
      onAddLog('DATABASE', `COMMIT;`);
      onAddLog('SUCCESS', `Escrow payment of ₹${escrowAmt.toLocaleString()} released. Seller wallet updated (+₹${netPayout.toLocaleString()}). Platform commission of 10% (₹${commissionAmt.toLocaleString()}) secured.`);
    }

    // Notifications
    useReviewStore.getState().addNotification(
      sellerEmail,
      'SELLER',
      'PAYMENT_RECEIVED',
      'Escrow Funds Released! 💰',
      `Congratulations! Payout of ₹${netPayout.toLocaleString()} (₹${escrowAmt.toLocaleString()} minus 10% platform fee) for Booking #${bookingId} has been added to your withdrawable wallet.`,
      bookingId,
      onAddLog
    );

    useReviewStore.getState().addNotification(
      customerEmail,
      'CUSTOMER',
      'PAYMENT_RECEIVED',
      'Escrow Released to Creative 🤝',
      `Your escrow booking advance of ₹${escrowAmt.toLocaleString()} has been officially transferred to ${sellerEmail} following complete service signoff.`,
      bookingId,
      onAddLog
    );
  },

  refundEscrowToCustomer: (bookingId, customerEmail, sellerEmail, reason, onAddLog) => {
    const state = get();
    
    // Find original successful deposit
    const depositTx = state.ledger.find(tx => tx.booking_id === bookingId && tx.type === 'ADVANCE_DEPOSIT' && tx.status === 'SUCCESS');
    if (!depositTx) {
      if (onAddLog) onAddLog('WARNING', `Refund Failed: No advance deposit found for booking #${bookingId}`);
      return;
    }

    const escrowAmt = depositTx.amount;

    // Create refund ledger entry
    const refundTx: LedgerRecord = {
      id: 'tx_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      amount: escrowAmt,
      type: 'CUSTOMER_REFUND',
      status: 'SUCCESS',
      payment_id: depositTx.payment_id,
      order_id: depositTx.order_id,
      signature_verified: true,
      sender_email: 'escrow@giggl.com',
      recipient_email: customerEmail,
      notes: `Escrow Refund: Booking cancelled. Policy details: ${reason}`,
      created_at: new Date().toISOString()
    };

    // Update wallets:
    // 1. Customer's escrow balance decreases by escrowAmt
    // 2. Customer's withdrawable wallet increases by escrowAmt (refunded credit)
    const updatedWallets = state.wallets.map(w => {
      if (w.user_email.toLowerCase() === customerEmail.toLowerCase() && w.role === 'CUSTOMER') {
        return {
          ...w,
          escrow_held: Math.max(0, w.escrow_held - escrowAmt),
          balance: w.balance + escrowAmt, // Cash back to user withdrawable balance / credit
          updated_at: new Date().toISOString()
        };
      }
      return w;
    });

    const updatedLedger = [refundTx, ...state.ledger];

    localStorage.setItem('giggl_wallets', JSON.stringify(updatedWallets));
    localStorage.setItem('giggl_ledger', JSON.stringify(updatedLedger));

    // Update Booking Record to payment REFUNDED
    const bookingStore = useBookingStore.getState();
    const updatedBookings = bookingStore.bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          payment_status: 'REFUNDED' as const
        };
      }
      return b;
    });

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));

    // Add booking log
    const bookingLogId = 'blg_' + Math.random().toString(36).substring(2, 11);
    const newBookingLog = {
      id: bookingLogId,
      booking_id: bookingId,
      action: 'REFUNDED',
      actor_role: 'SYSTEM' as const,
      actor_email: 'escrow@giggl.com',
      notes: `Full Refund processed to Customer wallet due to: ${reason}`,
      created_at: new Date().toISOString()
    };
    const updatedBookingLogs = [newBookingLog, ...bookingStore.bookingLogs];
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedBookingLogs));

    // Sync stores
    (bookingStore as any).bookings = updatedBookings;
    (bookingStore as any).bookingLogs = updatedBookingLogs;

    set({
      ledger: updatedLedger,
      wallets: updatedWallets
    });

    if (onAddLog) {
      onAddLog('DATABASE', `BEGIN TRANSACTION;`);
      onAddLog('DATABASE', `UPDATE wallets SET escrow_held = escrow_held - ${escrowAmt}, balance = balance + ${escrowAmt} WHERE user_email = '${customerEmail}' AND role = 'CUSTOMER';`);
      onAddLog('DATABASE', `INSERT INTO transactions_ledger (id, booking_id, amount, type) VALUES ('${refundTx.id}', '${bookingId}', ${escrowAmt}, 'CUSTOMER_REFUND');`);
      onAddLog('DATABASE', `UPDATE bookings SET payment_status = 'REFUNDED' WHERE id = '${bookingId}';`);
      onAddLog('DATABASE', `COMMIT;`);
      onAddLog('SUCCESS', `Escrow deposit refunded fully to ${customerEmail}. Wallet balance increased (+₹${escrowAmt.toLocaleString()}).`);
    }

    // Notifications
    useReviewStore.getState().addNotification(
      customerEmail,
      'CUSTOMER',
      'PAYMENT_RECEIVED',
      'Escrow Refund Credited! 🛡️',
      `Your booking advance of ₹${escrowAmt.toLocaleString()} for Booking #${bookingId} has been successfully refunded to your withdrawable wallet balance.`,
      bookingId,
      onAddLog
    );

    useReviewStore.getState().addNotification(
      sellerEmail,
      'SELLER',
      'REMINDER',
      'Escrow Refund Released',
      `The advance deposit of ₹${escrowAmt.toLocaleString()} for Booking #${bookingId} has been refunded to the customer following cancellation compliance rules.`,
      bookingId,
      onAddLog
    );
  },

  raiseDisputeTicket: (bookingId, customerEmail, sellerEmail, raiserRole, reason, details, onAddLog) => {
    const state = get();
    
    // Create dispute ticket
    const newDispute: DisputeRecord = {
      id: 'disp_' + Math.random().toString(36).substring(2, 11),
      booking_id: bookingId,
      customer_email: customerEmail,
      seller_email: sellerEmail,
      raiser_role: raiserRole,
      reason,
      details,
      status: 'OPEN',
      created_at: new Date().toISOString()
    };

    const updatedDisputes = [newDispute, ...state.disputes];
    localStorage.setItem('giggl_disputes', JSON.stringify(updatedDisputes));

    // Update Booking Record in store
    const bookingStore = useBookingStore.getState();
    const updatedBookings = bookingStore.bookings.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          payment_status: 'DISPUTED' as const
        };
      }
      return b;
    });

    localStorage.setItem('giggl_bookings', JSON.stringify(updatedBookings));

    // Add booking log
    const bookingLogId = 'blg_' + Math.random().toString(36).substring(2, 11);
    const newBookingLog = {
      id: bookingLogId,
      booking_id: bookingId,
      action: 'DISPUTED',
      actor_role: raiserRole,
      actor_email: raiserRole === 'CUSTOMER' ? customerEmail : sellerEmail,
      notes: `Dispute Raised: ${reason}. Escrow held frozen.`,
      created_at: new Date().toISOString()
    };
    const updatedBookingLogs = [newBookingLog, ...bookingStore.bookingLogs];
    localStorage.setItem('giggl_booking_logs', JSON.stringify(updatedBookingLogs));

    // Sync stores
    (bookingStore as any).bookings = updatedBookings;
    (bookingStore as any).bookingLogs = updatedBookingLogs;

    set({
      disputes: updatedDisputes
    });

    if (onAddLog) {
      onAddLog('DATABASE', `INSERT INTO disputes (id, booking_id, raiser_role, reason, status) VALUES ('${newDispute.id}', '${bookingId}', '${raiserRole}', '${reason}', 'OPEN');`);
      onAddLog('DATABASE', `UPDATE bookings SET payment_status = 'DISPUTED' WHERE id = '${bookingId}';`);
      onAddLog('SUCCESS', `Dispute officially filed. Booking payment status locked to DISPUTED. Giggl arbitration team notified.`);
    }

    // Notifications
    useReviewStore.getState().addNotification(
      customerEmail,
      'CUSTOMER',
      'REMINDER',
      'Dispute Ticket Opened ⚖️',
      `An escrow dispute has been raised for Booking #${bookingId}. The advance deposit of ₹${(state.ledger.find(t=>t.booking_id===bookingId)?.amount || 0).toLocaleString()} is frozen until arbitration completes.`,
      bookingId,
      onAddLog
    );

    useReviewStore.getState().addNotification(
      sellerEmail,
      'SELLER',
      'REMINDER',
      'Contract Dispute Opened ⚖️',
      `A formal dispute ticket has been filed for Booking #${bookingId}. Arbitration has begun. Escrow funds are frozen.`,
      bookingId,
      onAddLog
    );
  },

  resolveDisputeTicket: (disputeId, resolution, notes, onAddLog) => {
    const state = get();
    const dispute = state.disputes.find(d => d.id === disputeId);
    if (!dispute) {
      if (onAddLog) onAddLog('WARNING', `Dispute Resolution Failed: Dispute ID ${disputeId} not found.`);
      return;
    }

    const updatedDisputes = state.disputes.map(d => {
      if (d.id === disputeId) {
        return {
          ...d,
          status: 'RESOLVED' as const,
          resolution,
          resolved_at: new Date().toISOString()
        };
      }
      return d;
    });

    localStorage.setItem('giggl_disputes', JSON.stringify(updatedDisputes));
    set({ disputes: updatedDisputes });

    if (onAddLog) {
      onAddLog('INFO', `Dispute ${disputeId} Arbitrated. Resolution: ${resolution}. notes: ${notes}`);
    }

    // Apply the financial resolution
    if (resolution === 'RELEASE_TO_SELLER') {
      state.releaseEscrowToSeller(dispute.booking_id, dispute.customer_email, dispute.seller_email, onAddLog);
    } else {
      state.refundEscrowToCustomer(dispute.booking_id, dispute.customer_email, dispute.seller_email, `Admin Arbitrated Dispute Resolution: ${notes}`, onAddLog);
    }
  },

  withdrawSellerFunds: (sellerEmail, amount, bankDetails, onAddLog) => {
    const state = get();
    const wallet = state.getWallet(sellerEmail, 'SELLER');
    
    if (wallet.balance < amount) {
      if (onAddLog) onAddLog('WARNING', `Withdrawal Failed: Insufficient balance. Requested ₹${amount.toLocaleString()} but only ₹${wallet.balance.toLocaleString()} is available.`);
      return { success: false, error: 'Insufficient balance available for withdrawal.' };
    }

    // Create withdrawal ledger entry
    const withdrawTx: LedgerRecord = {
      id: 'tx_' + Math.random().toString(36).substring(2, 11),
      booking_id: 'withdrawal_' + Math.random().toString(36).substring(2, 8),
      amount,
      type: 'WALLET_WITHDRAWAL',
      status: 'SUCCESS',
      payment_id: 'payout_' + Math.random().toString(36).substring(2, 10),
      order_id: 'payout_order_' + Math.random().toString(36).substring(2, 10),
      signature_verified: true,
      sender_email: sellerEmail,
      recipient_email: bankDetails.upiId || bankDetails.accountNum || 'Direct Bank Payout',
      notes: `Withdrawn to Bank. Details: ${bankDetails.upiId ? 'UPI ' + bankDetails.upiId : 'Acc ' + bankDetails.accountNum}`,
      created_at: new Date().toISOString()
    };

    const updatedWallets = state.wallets.map(w => {
      if (w.user_email.toLowerCase() === sellerEmail.toLowerCase() && w.role === 'SELLER') {
        return {
          ...w,
          balance: w.balance - amount,
          updated_at: new Date().toISOString()
        };
      }
      return w;
    });

    const updatedLedger = [withdrawTx, ...state.ledger];

    localStorage.setItem('giggl_wallets', JSON.stringify(updatedWallets));
    localStorage.setItem('giggl_ledger', JSON.stringify(updatedLedger));

    set({
      wallets: updatedWallets,
      ledger: updatedLedger
    });

    if (onAddLog) {
      onAddLog('DATABASE', `BEGIN TRANSACTION;`);
      onAddLog('DATABASE', `UPDATE wallets SET balance = balance - ${amount} WHERE user_email = '${sellerEmail}' AND role = 'SELLER';`);
      onAddLog('DATABASE', `INSERT INTO transactions_ledger (id, amount, type, recipient_email) VALUES ('${withdrawTx.id}', ${amount}, 'WALLET_WITHDRAWAL', '${withdrawTx.recipient_email}');`);
      onAddLog('DATABASE', `COMMIT;`);
      onAddLog('SUCCESS', `Payout of ₹${amount.toLocaleString()} successfully processed to Bank/UPI account. Wallet balance updated.`);
    }

    // Notification
    useReviewStore.getState().addNotification(
      sellerEmail,
      'SELLER',
      'PAYMENT_RECEIVED',
      'Withdrawal Completed! 💳',
      `Your payout request of ₹${amount.toLocaleString()} has been successfully disbursed to your bank details. Settled within standard IMPS clearance times.`,
      undefined,
      onAddLog
    );

    return { success: true };
  }
}));
