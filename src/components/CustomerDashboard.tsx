/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Trash2, 
  Activity, 
  ShieldCheck, 
  RefreshCcw, 
  AlertCircle, 
  ChevronRight,
  Info,
  CheckCircle,
  HelpCircle,
  TrendingUp,
  XCircle,
  Sparkles,
  MessageSquare,
  Search,
  Archive,
  VolumeX,
  Volume2,
  Trash,
  Inbox
} from 'lucide-react';
import { useBookingStore } from '../data/bookingStore';
import { useChatStore } from '../data/chatStore';
import { useDiscoveryStore } from '../data/discoveryStore';
import { useReviewStore } from '../data/reviewStore';
import { usePaymentStore, parseAmountToNumber } from '../data/paymentStore';
import { BookingRecord } from '../types';
import ChatRoom from './ChatRoom';
import { Star, Bell, BellOff, Check, Send, AlertTriangle, CreditCard, Landmark, DollarSign, Receipt, FileText, Scale } from 'lucide-react';

interface CustomerDashboardProps {
  customerEmail: string;
  onAddLog: (type: string, msg: string) => void;
  onNavigate: (screen: any) => void;
}

export default function CustomerDashboard({
  customerEmail,
  onAddLog,
  onNavigate
}: CustomerDashboardProps) {
  const store = useBookingStore();
  
  // Filter bookings belonging to this customer
  const myBookings = store.bookings.filter(b => b.customer_id === (customerEmail || 'sivachalam59@gmail.com'));

  // Selected Booking for Rescheduling
  const [reschedulingId, setReschedulingId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState<string>('');
  const [newSlot, setNewSlot] = useState<string>('Morning Session (6 AM - 12 PM)');
  const [rescheduleError, setRescheduleError] = useState<string | null>(null);

  // Filter selection (All, Active, Past/Completed)
  const [filterTab, setFilterTab] = useState<'ALL' | 'PENDING' | 'ACCEPTED' | 'COMPLETED' | 'CANCELLED_REJECTED'>('ALL');

  // Module 8 & 9 - Dashboard States
  const [dashboardTab, setDashboardTab] = useState<'BOOKINGS' | 'CHAT' | 'NOTIFICATIONS' | 'WALLET'>('BOOKINGS');
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [chatSearchQuery, setChatSearchQuery] = useState<string>('');
  const [showArchived, setShowArchived] = useState<boolean>(false);

  // Phase 10 - Payment & Escrow States
  const paymentStore = usePaymentStore();
  const [isRazorpayOpen, setIsRazorpayOpen] = useState<boolean>(false);
  const [razorpayBooking, setRazorpayBooking] = useState<BookingRecord | null>(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<'UPI' | 'CARD' | 'NETBANKING'>('UPI');
  const [razorpayAmount, setRazorpayAmount] = useState<number>(0);
  const [isRazorpayProcessing, setIsRazorpayProcessing] = useState<boolean>(false);
  
  const [isInvoiceModalOpen, setIsInvoiceModalOpen] = useState<boolean>(false);
  const [invoiceBooking, setInvoiceBooking] = useState<BookingRecord | null>(null);
  
  const [isDisputeModalOpen, setIsDisputeModalOpen] = useState<boolean>(false);
  const [disputeBooking, setDisputeBooking] = useState<BookingRecord | null>(null);
  const [disputeReason, setDisputeReason] = useState<string>('SERVICE_NOT_RENDERED');
  const [disputeDetails, setDisputeDetails] = useState<string>('');

  // Phase 9 - Review & Ratings Dialog States
  const [isReviewModalOpen, setIsReviewModalOpen] = useState<boolean>(false);
  const [reviewBookingId, setReviewBookingId] = useState<string | null>(null);
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewContent, setReviewContent] = useState<string>('');
  const [reviewPhotos, setReviewPhotos] = useState<string[]>([]);
  const [photoInputUrl, setPhotoInputUrl] = useState<string>('');

  const chatStore = useChatStore();
  const reviewStore = useReviewStore();
  
  // Total unread messages for customer badge
  const unreadCount = chatStore.conversations
    .filter(c => c.customer_email.toLowerCase() === (customerEmail || 'sivachalam59@gmail.com').toLowerCase() && !c.is_archived_by_customer)
    .reduce((sum, c) => sum + c.unread_customer_count, 0);

  // Phase 9 - Notifications for customer
  const myNotifications = reviewStore.notifications.filter(n => 
    n.recipient_email.toLowerCase() === (customerEmail || 'sivachalam59@gmail.com').toLowerCase() ||
    n.recipient_email === 'ALL'
  );
  const unreadNotificationsCount = myNotifications.filter(n => !n.is_read).length;

  const filteredBookings = myBookings.filter(b => {
    if (filterTab === 'ALL') return true;
    if (filterTab === 'PENDING') return b.status === 'PENDING';
    if (filterTab === 'ACCEPTED') return b.status === 'ACCEPTED';
    if (filterTab === 'COMPLETED') return b.status === 'COMPLETED';
    if (filterTab === 'CANCELLED_REJECTED') return b.status === 'CANCELLED' || b.status === 'REJECTED';
    return true;
  });

  const handleCancel = (bookingId: string) => {
    const targetBooking = store.bookings.find(b => b.id === bookingId);
    if (!targetBooking) return;

    const hasPaid = targetBooking.payment_status === 'ADVANCE_PAID';
    const confirmMsg = hasPaid 
      ? 'Are you sure you want to cancel this booking? Since you have paid the advance, a full refund of the 20% deposit will be credited back to your customer wallet as per the 48-hour free cancellation policy.'
      : 'Are you sure you want to cancel this booking request?';

    if (confirm(confirmMsg)) {
      if (hasPaid) {
        paymentStore.refundEscrowToCustomer(
          bookingId, 
          customerEmail || 'sivachalam59@gmail.com', 
          targetBooking.seller_id, 
          'Customer initiated cancellation. Full refund of escrow deposit processed.', 
          onAddLog
        );
      }
      store.cancelBooking(bookingId, customerEmail || 'sivachalam59@gmail.com', onAddLog);
      onAddLog('SUCCESS', `Customer cancelled booking contract id: ${bookingId}. Status set to CANCELLED.`);
    }
  };

  const handleAcceptAlternative = (booking: BookingRecord) => {
    if (!booking.alternative_date_suggested) return;
    
    onAddLog('INFO', `Customer accepting alternative suggested date: ${booking.alternative_date_suggested}`);
    
    // Reschedule and auto-approve
    store.rescheduleBooking(
      booking.id, 
      booking.alternative_date_suggested, 
      booking.event_time, 
      customerEmail || 'sivachalam59@gmail.com', 
      onAddLog
    );

    // Auto set status to ACCEPTED since customer accepted seller's exact request
    store.acceptBooking(booking.id, 'contact@professional.com', onAddLog);
    onAddLog('SUCCESS', `Booking re-negotiated and ACCEPTED on alternative date: ${booking.alternative_date_suggested}`);
  };

  const handleRescheduleSubmit = (bookingId: string) => {
    setRescheduleError(null);
    const todayStr = new Date().toISOString().split('T')[0];
    if (newDate < todayStr) {
      setRescheduleError('Cannot select a past date.');
      onAddLog('WARNING', `Reschedule Failed: Selected date ${newDate} is in the past.`);
      return;
    }

    onAddLog('INFO', `Customer requesting rescheduling for booking ${bookingId} to ${newDate} / ${newSlot}...`);
    store.rescheduleBooking(bookingId, newDate, newSlot, customerEmail || 'sivachalam59@gmail.com', onAddLog);
    
    setReschedulingId(null);
    setNewDate('');
  };

  const getStatusBadge = (status: BookingRecord['status']) => {
    if (status === 'PENDING') {
      return (
        <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase">
          ⏳ Awaiting Partner Response
        </span>
      );
    }
    if (status === 'ACCEPTED') {
      return (
        <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase animate-pulse">
          ✓ Confirmed & Locked
        </span>
      );
    }
    if (status === 'REJECTED') {
      return (
        <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20 uppercase">
          ✕ Request Declined
        </span>
      );
    }
    if (status === 'CANCELLED') {
      return (
        <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 uppercase">
          Cancelled
        </span>
      );
    }
    return (
      <span className="text-[8px] font-bold font-mono px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase">
        🎉 Service Rendered
      </span>
    );
  };

  if (selectedConversationId) {
    return (
      <div className="flex-1 bg-slate-950 flex flex-col h-full p-2">
        <ChatRoom
          conversationId={selectedConversationId}
          currentUserEmail={customerEmail || 'sivachalam59@gmail.com'}
          currentUserRole="CUSTOMER"
          onBack={() => {
            setSelectedConversationId(null);
            onAddLog('INFO', 'Returned to customer inbox.');
          }}
          onAddLog={onAddLog}
        />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-950 flex flex-col justify-between overflow-y-auto scrollbar-none font-sans p-4">
      
      {/* HEADER SECTION */}
      <div>
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-900">
          <div className="flex items-center gap-1.5">
            <button 
              onClick={() => onNavigate('SHOP_LISTING')}
              className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h3 className="text-xs font-extrabold text-slate-100 uppercase tracking-wider font-mono">
                My Booking Ledger
              </h3>
              <p className="text-[9px] text-slate-500">Track and manage your escrow contracts.</p>
            </div>
          </div>

          <div className="text-[10px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full text-slate-400">
            👤 <span className="text-slate-300 font-bold font-mono">{customerEmail}</span>
          </div>
        </div>

        {/* DASHBOARD TAB SELECTORS */}
        <div className="flex border-b border-slate-900 mb-4 text-[10px] font-mono font-bold">
          <button
            id="bookings-tab-button"
            onClick={() => setDashboardTab('BOOKINGS')}
            className={`flex-1 pb-2 text-center border-b-2 transition-all ${
              dashboardTab === 'BOOKINGS'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            📋 Booking Ledger
          </button>
          <button
            id="chats-tab-button"
            onClick={() => setDashboardTab('CHAT')}
            className={`flex-1 pb-2 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              dashboardTab === 'CHAT'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            💬 Active Negotiations
            {unreadCount > 0 && (
              <span className="bg-rose-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-full animate-pulse shrink-0">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            id="notifications-tab-button"
            onClick={() => setDashboardTab('NOTIFICATIONS')}
            className={`flex-1 pb-2 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              dashboardTab === 'NOTIFICATIONS'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            🔔 Notifications
            {unreadNotificationsCount > 0 && (
              <span className="bg-amber-500 text-slate-950 font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                {unreadNotificationsCount}
              </span>
            )}
          </button>
          <button
            id="wallet-tab-button"
            onClick={() => setDashboardTab('WALLET')}
            className={`flex-1 pb-2 text-center border-b-2 transition-all flex items-center justify-center gap-1.5 ${
              dashboardTab === 'WALLET'
                ? 'border-amber-500 text-amber-400'
                : 'border-transparent text-slate-500 hover:text-slate-300'
            }`}
          >
            💳 My Wallet
          </button>
        </div>

        {/* CONDITIONALLY RENDER TAB CONTENTS */}
        {dashboardTab === 'BOOKINGS' ? (
          <>
            {/* METRIC PILLS */}
            <div className="grid grid-cols-3 gap-2 mb-4 text-[9px] font-mono">
              <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 text-center">
                <span className="text-slate-500 block">PENDING</span>
                <span className="text-sm font-black text-amber-500">
                  {myBookings.filter(b => b.status === 'PENDING').length} Gigs
                </span>
              </div>
              <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 text-center">
                <span className="text-slate-500 block">ACCEPTED</span>
                <span className="text-sm font-black text-emerald-500">
                  {myBookings.filter(b => b.status === 'ACCEPTED').length} Gigs
                </span>
              </div>
              <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 text-center">
                <span className="text-slate-500 block">ESCROW ACTIVE</span>
                <span className="text-sm font-black text-cyan-500">
                  ₹{myBookings.filter(b => b.status === 'ACCEPTED' || b.status === 'PENDING')
                    .reduce((sum, b) => sum + (parseInt(b.advance.replace(/[^\d]/g, '')) || 5000), 0).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* TABS SELECTOR */}
            <div className="flex bg-slate-900/60 p-0.5 rounded-lg border border-slate-900 mb-3 text-[8px] font-mono font-bold">
              {([
                { id: 'ALL', label: 'All Contracts' },
                { id: 'PENDING', label: 'Pending' },
                { id: 'ACCEPTED', label: 'Accepted' },
                { id: 'COMPLETED', label: 'Completed' },
                { id: 'CANCELLED_REJECTED', label: 'History' }
              ] as const).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilterTab(tab.id)}
                  className={`flex-1 py-1 text-center rounded transition-all ${filterTab === tab.id ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* BOOKINGS LISTING */}
            <div className="space-y-3">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => {
                  const isRescheduling = reschedulingId === booking.id;
                  
                  return (
                    <div 
                      key={booking.id}
                      className="bg-slate-900 border border-slate-800/80 rounded-2xl p-3.5 space-y-3 relative overflow-hidden group hover:border-amber-500/40 transition-all duration-300"
                    >
                      {/* Status row */}
                      <div className="flex justify-between items-start">
                        <div className="space-y-0.5">
                          <span className="text-[7px] font-mono text-slate-500 uppercase">Contract ID: {booking.id}</span>
                          <h4 className="text-[11px] font-bold text-slate-100 uppercase tracking-tight">{booking.business_name}</h4>
                        </div>
                        {getStatusBadge(booking.status)}
                      </div>

                      {/* Core details row */}
                      <div className="grid grid-cols-2 gap-2 text-[10px] font-sans border-t border-slate-850/60 pt-2.5">
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                          <div>
                            <span className="text-[7px] text-slate-500 block font-mono uppercase">Event Date</span>
                            <span className="font-semibold">{booking.event_date}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-300">
                          <Clock className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                          <div>
                            <span className="text-[7px] text-slate-500 block font-mono uppercase">Assigned Session</span>
                            <span className="font-semibold truncate block max-w-[120px]">{booking.event_time}</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-[10px] bg-slate-950/60 border border-slate-900 p-2 rounded-xl text-slate-400 font-sans space-y-1">
                        <div className="flex justify-between">
                          <span className="text-[8px] font-mono text-slate-500">PACKAGE SELECTED:</span>
                          <span className="text-slate-200 font-bold">{booking.package_name}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[8px] font-mono text-slate-500">TOTAL QUOTED RATE:</span>
                          <span className="text-amber-400 font-bold">{booking.price}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-[8px] font-mono text-slate-500">ESCROW LOCK-IN ADVANCE:</span>
                          <span className="text-emerald-400 font-bold">{booking.advance}</span>
                        </div>
                      </div>

                      {/* Alternative suggestions section */}
                      {booking.alternative_date_suggested && booking.status === 'PENDING' && (
                        <div className="bg-amber-500/5 border border-amber-500/20 p-2.5 rounded-xl space-y-2 text-[10px]">
                          <div className="flex items-center gap-1 text-amber-400 font-bold">
                            <AlertCircle className="w-3.5 h-3.5" />
                            <span>Reschedule Suggestion from Seller</span>
                          </div>
                          <p className="text-slate-300 text-[10px] leading-relaxed">
                            The seller suggested rescheduling to <strong className="text-amber-400 font-mono">{booking.alternative_date_suggested}</strong>.
                          </p>
                          {booking.alternative_notes && (
                            <p className="text-slate-400 text-[9px] italic">
                              Reason: "{booking.alternative_notes}"
                            </p>
                          )}
                          
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleAcceptAlternative(booking)}
                              className="flex-1 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 text-[9px] font-bold rounded uppercase tracking-wider font-mono shadow-sm transition-all"
                            >
                              Accept Suggested Date
                            </button>
                            <button 
                              onClick={() => handleCancel(booking.id)}
                              className="py-1.5 px-3 bg-slate-950 hover:bg-red-950/20 text-red-400 hover:text-red-300 border border-slate-800 hover:border-red-500/20 text-[9px] font-bold rounded uppercase tracking-wider font-mono transition-all"
                            >
                              Cancel Request
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Booking details like location */}
                      <p className="text-[9px] text-slate-500 leading-normal font-sans">
                        📍 <strong>Venue:</strong> {booking.venue} • 👥 <strong>Guests:</strong> {booking.guest_count} • 🎈 <strong>Occasion:</strong> {booking.event_type}
                      </p>

                      {/* ACTION SECTION BUTTONS */}
                      <div className="flex items-center justify-between border-t border-slate-850/50 pt-3">
                        <div className="text-[8px] font-mono text-slate-500">
                          Logged via Supabase Ledger
                        </div>

                        <div className="flex gap-1.5">
                          {/* Booking-Linked Chat Button - ALWAYS AVAILABLE */}
                          <button 
                            onClick={() => {
                              const convId = chatStore.getOrCreateConversation(
                                customerEmail || 'sivachalam59@gmail.com',
                                customerEmail.split('@')[0],
                                booking.seller_id,
                                booking.business_name,
                                booking.id
                              );
                              setSelectedConversationId(convId);
                              onAddLog('INFO', `Handshaking linked chat with ${booking.business_name} for Contract ${booking.id}...`);
                            }}
                            className="py-1 px-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-amber-400 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                          >
                            <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                            <span>Chat</span>
                          </button>

                          {booking.status === 'PENDING' && (
                            <>
                              <button 
                                onClick={() => {
                                  setReschedulingId(booking.id);
                                  setNewDate(booking.event_date);
                                  setNewSlot(booking.event_time);
                                  onAddLog('INFO', `Initializing rescheduling form for ${booking.id}`);
                                }}
                                className="py-1 px-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-cyan-400 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                              >
                                <RefreshCcw className="w-3 h-3 text-cyan-400" />
                                <span>Reschedule</span>
                              </button>

                              <button 
                                onClick={() => handleCancel(booking.id)}
                                className="py-1 px-2.5 bg-slate-950 hover:bg-red-950/20 border border-slate-800 hover:border-red-500/20 text-red-400 hover:text-red-300 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                              >
                                <Trash2 className="w-3 h-3 text-red-400" />
                                <span>Cancel</span>
                              </button>
                            </>
                          )}

                          {booking.status === 'REJECTED' && (
                            <button 
                              onClick={() => {
                                setReschedulingId(booking.id);
                                const tomorrow = new Date();
                                tomorrow.setDate(tomorrow.getDate() + 2);
                                setNewDate(tomorrow.toISOString().split('T')[0]);
                                setNewSlot(booking.event_time);
                                onAddLog('INFO', `Custom re-submit for rejected booking: ${booking.id}`);
                              }}
                              className="py-1 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                            >
                              <RefreshCcw className="w-3 h-3 text-slate-950" />
                              <span>Re-Book</span>
                            </button>
                          )}

                          {booking.status === 'ACCEPTED' && (
                            <div className="flex flex-wrap items-center gap-2">
                              {(!booking.payment_status || booking.payment_status === 'UNPAID') ? (
                                <>
                                  <button
                                    onClick={() => {
                                      const amt = parseAmountToNumber(booking.advance);
                                      setRazorpayBooking(booking);
                                      setRazorpayAmount(amt);
                                      setIsRazorpayOpen(true);
                                      onAddLog('INFO', `Customer initialized Razorpay Checkout for Booking #${booking.id} - Amount: ₹${amt.toLocaleString()}`);
                                    }}
                                    className="py-1 px-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all animate-pulse"
                                  >
                                    <CreditCard className="w-3.5 h-3.5 text-slate-950" />
                                    <span>Pay 20% Advance (₹{(parseAmountToNumber(booking.advance)).toLocaleString()})</span>
                                  </button>
                                  <button 
                                    onClick={() => handleCancel(booking.id)}
                                    className="py-1 px-2 bg-slate-950 hover:bg-red-950/20 border border-slate-800 hover:border-red-500/20 text-red-400 hover:text-red-300 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span>Cancel Request</span>
                                  </button>
                                </>
                              ) : booking.payment_status === 'ADVANCE_PAID' ? (
                                <>
                                  <div className="flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded-lg border border-emerald-500/20 text-[8px] font-mono text-emerald-400">
                                    <ShieldCheck className="w-3 h-3 text-emerald-400" />
                                    <span>🛡️ Escrow Locked</span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      if (confirm('Are you sure the service is fully completed? This will release the escrow funds (minus 10% platform commission) to the seller.')) {
                                        paymentStore.releaseEscrowToSeller(booking.id, customerEmail || 'sivachalam59@gmail.com', booking.seller_id, onAddLog);
                                        store.markCompleted(booking.id, customerEmail || 'sivachalam59@gmail.com', onAddLog);
                                        onAddLog('SUCCESS', `Completed booking contract: ${booking.id}. Funds released!`);
                                      }
                                    }}
                                    className="py-1 px-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                                  >
                                    <span>🤝 Release Escrow</span>
                                  </button>
                                  <button
                                    onClick={() => {
                                      setDisputeBooking(booking);
                                      setDisputeReason('SERVICE_NOT_RENDERED');
                                      setDisputeDetails('');
                                      setIsDisputeModalOpen(true);
                                      onAddLog('INFO', `Dispute modal triggered for booking #${booking.id}`);
                                    }}
                                    className="py-1 px-2 bg-rose-950/40 hover:bg-rose-900/60 border border-rose-900 text-rose-400 font-bold text-[8px] rounded uppercase font-mono transition-all flex items-center gap-1"
                                  >
                                    <Scale className="w-3 h-3 text-rose-400" />
                                    <span>Raise Dispute</span>
                                  </button>
                                  <button
                                    onClick={() => {
                                      setInvoiceBooking(booking);
                                      setIsInvoiceModalOpen(true);
                                      onAddLog('INFO', `Displaying Receipt/Invoice details for booking #${booking.id}`);
                                    }}
                                    className="py-1 px-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 text-[8px] font-bold rounded uppercase font-mono transition-all flex items-center gap-1"
                                  >
                                    <FileText className="w-3 h-3 text-slate-400" />
                                    <span>Receipt</span>
                                  </button>
                                  <button 
                                    onClick={() => handleCancel(booking.id)}
                                    className="py-1 px-2 bg-slate-950 hover:bg-red-950/20 border border-slate-850 hover:border-red-900/30 text-red-500 font-bold text-[8px] rounded uppercase font-mono transition-all"
                                  >
                                    Cancel Booking
                                  </button>
                                </>
                              ) : booking.payment_status === 'DISPUTED' ? (
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-1 bg-rose-500/15 px-2.5 py-1 rounded-lg border border-rose-500/25 text-[8px] font-mono text-rose-400 font-bold animate-pulse">
                                    <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                                    <span>⚠️ Escrow Frozen Under Dispute</span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setInvoiceBooking(booking);
                                      setIsInvoiceModalOpen(true);
                                    }}
                                    className="py-1 px-2 bg-slate-900 text-slate-300 text-[8px] font-mono rounded border border-slate-800 hover:bg-slate-800 animate-pulse"
                                  >
                                    Escrow Invoice
                                  </button>
                                </div>
                              ) : booking.payment_status === 'RELEASED' ? (
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-1 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20 text-[8px] font-mono text-emerald-400 font-bold">
                                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>Released to Seller</span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setInvoiceBooking(booking);
                                      setIsInvoiceModalOpen(true);
                                    }}
                                    className="py-1 px-2 bg-slate-900 text-slate-300 text-[8px] font-mono rounded border border-slate-800 hover:bg-slate-800"
                                  >
                                    Full Invoice
                                  </button>
                                </div>
                              ) : booking.payment_status === 'REFUNDED' ? (
                                <div className="flex items-center gap-2">
                                  <div className="flex items-center gap-1 bg-cyan-500/10 px-2.5 py-1 rounded-lg border border-cyan-500/20 text-[8px] font-mono text-cyan-400 font-bold">
                                    <XCircle className="w-3.5 h-3.5 text-cyan-400" />
                                    <span>Refunded to Wallet</span>
                                  </div>
                                  <button
                                    onClick={() => {
                                      setInvoiceBooking(booking);
                                      setIsInvoiceModalOpen(true);
                                    }}
                                    className="py-1 px-2 bg-slate-900 text-slate-300 text-[8px] font-mono rounded border border-slate-800 hover:bg-slate-800"
                                  >
                                    Refund Receipt
                                  </button>
                                </div>
                              ) : null}
                            </div>
                          )}

                          {booking.status === 'COMPLETED' && (() => {
                            const matchingReview = reviewStore.reviews.find(r => r.booking_id === booking.id);
                            if (matchingReview) {
                              return (
                                <div className="flex items-center gap-1 bg-emerald-500/5 px-2.5 py-1 rounded-lg border border-emerald-500/20 text-[8px] font-mono text-emerald-400">
                                  <span className="text-amber-400">{'★'.repeat(matchingReview.rating)}</span>
                                  <span>Review Submitted</span>
                                </div>
                              );
                            } else {
                              return (
                                <button
                                  onClick={() => {
                                    setReviewBookingId(booking.id);
                                    setReviewRating(5);
                                    setReviewContent('');
                                    setReviewPhotos([]);
                                    setIsReviewModalOpen(true);
                                  }}
                                  className="py-1 px-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                                >
                                  ⭐ Write Verified Review
                                </button>
                              );
                            }
                          })()}
                        </div>
                      </div>

                      {/* INLINE RESCHEDULING WIZARD FORM OVERLAY */}
                      {isRescheduling && (
                        <div className="mt-3 bg-slate-950 p-3 rounded-2xl border border-cyan-500/35 space-y-3 animate-fadeIn z-20">
                          <div className="flex justify-between items-center border-b border-slate-900 pb-1.5">
                            <span className="text-[9px] font-mono text-cyan-400 uppercase font-black">Propose Reschedule</span>
                            <button onClick={() => setReschedulingId(null)} className="text-slate-500 hover:text-slate-200 text-[10px]">✕</button>
                          </div>

                          {rescheduleError && (
                            <p className="text-[9px] text-red-400 font-medium">{rescheduleError}</p>
                          )}

                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-0.5">
                              <label className="text-[8px] text-slate-500 uppercase font-mono block">Proposed Date</label>
                              <input 
                                type="date"
                                value={newDate}
                                onChange={(e) => {
                                  setNewDate(e.target.value);
                                  setRescheduleError(null);
                                }}
                                className="bg-slate-900 border border-slate-800 text-[10px] text-slate-100 p-1.5 rounded-lg w-full focus:outline-none focus:border-cyan-500"
                              />
                            </div>

                            <div className="space-y-0.5">
                              <label className="text-[8px] text-slate-500 uppercase font-mono block">Assigned Session</label>
                              <select 
                                value={newSlot}
                                onChange={(e) => setNewSlot(e.target.value)}
                                className="bg-slate-900 border border-slate-800 text-[10px] text-slate-100 p-1.5 rounded-lg w-full focus:outline-none focus:border-cyan-500"
                              >
                                <option value="Morning Session (6 AM - 12 PM)">Morning Session</option>
                                <option value="Lunch Session (11 AM - 3 PM)">Lunch Session</option>
                                <option value="Evening Session (4 PM - 10 PM)">Evening Session</option>
                                <option value="Full Day Event (9 AM - 6 PM)">Full Day Event</option>
                              </select>
                            </div>
                          </div>

                          <button 
                            onClick={() => handleRescheduleSubmit(booking.id)}
                            className="w-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-[9px] py-1.5 rounded-lg uppercase tracking-wide font-mono shadow transition-all"
                          >
                            Submit Proposal Re-Review
                          </button>
                        </div>
                      )}

                    </div>
                  );
                })
              ) : (
                <div className="text-center py-10 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                  <Calendar className="w-8 h-8 text-slate-700 mx-auto" />
                  <p className="text-xs font-bold text-slate-400">No contracts in this segment</p>
                  <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal">
                    When you submit bookings via the storefront, they are recorded securely in real-time.
                  </p>
                </div>
              )}
            </div>
          </>
        ) : dashboardTab === 'CHAT' ? (
          /* CHAT INBOX TAB */
          <div className="space-y-3">
            {/* Search Box */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search chat partner, content or quote terms..."
                value={chatSearchQuery}
                onChange={(e) => setChatSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-slate-200 placeholder-slate-600 rounded-xl pl-8 pr-4 py-1.5 text-xs focus:outline-none focus:border-slate-700"
              />
              <Search className="w-3.5 h-3.5 text-slate-600 absolute left-2.5 top-2.5" />
            </div>

            {/* Archive Toggle Filter */}
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-500 uppercase">
                {showArchived ? 'Archive folder' : 'Active Negotiations'}
              </span>
              <button
                onClick={() => setShowArchived(!showArchived)}
                className="text-amber-500 hover:text-amber-400 flex items-center gap-1 transition-colors"
              >
                <Archive className="w-3.5 h-3.5" />
                {showArchived ? 'View Active Chats' : 'View Archived Folder'}
              </button>
            </div>

            {/* Conversations list */}
            <div className="space-y-2">
              {(() => {
                const filtered = chatStore.conversations.filter(c => {
                  const isUser = c.customer_email.toLowerCase() === (customerEmail || 'sivachalam59@gmail.com').toLowerCase();
                  const isArch = showArchived ? c.is_archived_by_customer : !c.is_archived_by_customer;
                  
                  const query = chatSearchQuery.toLowerCase();
                  const matchesSearch = !query || 
                    c.seller_business_name.toLowerCase().includes(query) ||
                    (c.last_message_content && c.last_message_content.toLowerCase().includes(query));

                  return isUser && isArch && matchesSearch;
                });

                if (filtered.length === 0) {
                  return (
                    <div className="text-center py-10 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                      <Inbox className="w-8 h-8 text-slate-700 mx-auto" />
                      <p className="text-xs font-bold text-slate-400">No conversations found</p>
                      <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal">
                        Use the "Chat" button on booking cards or vendor profiles to initiate live handshaking.
                      </p>
                    </div>
                  );
                }

                return filtered.map(conv => {
                  const hasUnread = conv.unread_customer_count > 0;
                  const isBlocked = conv.is_blocked_by_customer;

                  return (
                    <div
                      key={conv.id}
                      onClick={() => {
                        setSelectedConversationId(conv.id);
                        onAddLog('INFO', `Opening chat conversation: ${conv.seller_business_name}`);
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        hasUnread 
                          ? 'bg-slate-900/95 border-amber-500/35 shadow-md' 
                          : 'bg-slate-900 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex justify-between items-baseline gap-2">
                          <h4 className="text-[11px] font-bold text-slate-200 truncate">{conv.seller_business_name}</h4>
                          {conv.last_message_time && (
                            <span className="text-[8px] font-mono text-slate-500 shrink-0">
                              {new Date(conv.last_message_time).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                            </span>
                          )}
                        </div>

                        <p className="text-[10px] text-slate-400 truncate font-sans">
                          {conv.last_message_sender_role === 'CUSTOMER' && <span className="text-slate-500 font-mono">You: </span>}
                          {conv.last_message_content || 'No messages yet.'}
                        </p>

                        {conv.booking_id && (
                          <div className="inline-flex items-center gap-1 bg-slate-950 border border-slate-850 text-slate-500 font-mono text-[8px] px-1.5 py-0.5 rounded mt-1 uppercase">
                            Linked Contract ID: {conv.booking_id}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isBlocked && (
                          <span className="p-1 text-rose-400 bg-rose-950/20 border border-rose-900/30 rounded" title="Muted / Blocked">
                            <VolumeX className="w-3.5 h-3.5" />
                          </span>
                        )}

                        {hasUnread && (
                          <span className="w-4 h-4 bg-rose-500 text-white rounded-full font-mono font-bold text-[9px] flex items-center justify-center animate-pulse">
                            {conv.unread_customer_count}
                          </span>
                        )}

                        <ChevronRight className="w-4 h-4 text-slate-600" />
                      </div>

                    </div>
                  );
                });
              })()}
            </div>
          </div>
        ) : dashboardTab === 'NOTIFICATIONS' ? (
          /* NOTIFICATIONS TAB */
          <div className="space-y-3 animate-fadeIn">
            {/* Header / Actions row */}
            <div className="flex justify-between items-center text-[10px] font-mono border-b border-slate-900 pb-2 mb-2">
              <span className="text-slate-400 uppercase">
                Inbox: {myNotifications.length} alerts ({unreadNotificationsCount} unread)
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    reviewStore.markAllAsRead(customerEmail);
                    onAddLog('SUCCESS', 'All notifications marked as read.');
                  }}
                  className="text-amber-500 hover:text-amber-400 transition-colors"
                >
                  Mark All Read
                </button>
                <span className="text-slate-800">|</span>
                <button
                  onClick={() => {
                    reviewStore.clearNotifications(customerEmail);
                    onAddLog('INFO', 'Cleared notifications.');
                  }}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>

            {/* Simulated Push Notification Switcher */}
            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="text-slate-200 font-bold block text-[10px] uppercase font-mono">Mobile Push Alerts</span>
                <span className="text-slate-500 text-[9px] block">Receive sound notifications on actions.</span>
              </div>
              <button
                onClick={() => {
                  reviewStore.togglePushEnabled();
                  onAddLog('INFO', `Push notifications ${!reviewStore.pushEnabled ? 'ENABLED' : 'DISABLED'}`);
                }}
                className={`px-3 py-1 font-mono text-[9px] font-black rounded-lg uppercase tracking-wider transition-all ${
                  reviewStore.pushEnabled 
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10' 
                    : 'bg-slate-800 text-slate-500 border border-slate-700'
                }`}
              >
                {reviewStore.pushEnabled ? '● Active' : '○ Off'}
              </button>
            </div>

            {/* Notifications List */}
            <div className="space-y-2">
              {myNotifications.length > 0 ? (
                myNotifications.map((notif) => {
                  // Icon mapping based on type
                  let icon = '🔔';
                  let iconBg = 'bg-amber-500/10 border-amber-500/20 text-amber-400';
                  if (notif.type === 'BOOKING_ACCEPTED') {
                    icon = '🤝';
                    iconBg = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
                  } else if (notif.type === 'BOOKING_REJECTED') {
                    icon = '❌';
                    iconBg = 'bg-red-500/10 border-red-500/20 text-red-400';
                  } else if (notif.type === 'PAYMENT_RECEIVED') {
                    icon = '💰';
                    iconBg = 'bg-teal-500/10 border-teal-500/20 text-teal-400';
                  } else if (notif.type === 'REVIEW_REQUEST') {
                    icon = '⭐';
                    iconBg = 'bg-purple-500/10 border-purple-500/20 text-purple-400';
                  } else if (notif.type === 'REMINDER') {
                    icon = '📅';
                    iconBg = 'bg-blue-500/10 border-blue-500/20 text-blue-400';
                  } else if (notif.type === 'ADMIN_BROADCAST') {
                    icon = '📢';
                    iconBg = 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400';
                  }

                  return (
                    <div
                      key={notif.id}
                      onClick={() => {
                        reviewStore.markAsRead(notif.id);
                      }}
                      className={`p-3 rounded-2xl border transition-all relative overflow-hidden flex gap-3 cursor-pointer ${
                        notif.is_read
                          ? 'bg-slate-900/40 border-slate-900 text-slate-400'
                          : 'bg-slate-900 border-slate-800 text-slate-200'
                      }`}
                    >
                      {/* Read Indicator Dot */}
                      {!notif.is_read && (
                        <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-amber-500 rounded-full"></span>
                      )}

                      <div className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${iconBg} text-xs`}>
                        {icon}
                      </div>

                      <div className="flex-1 space-y-1 min-w-0">
                        <div className="flex justify-between items-baseline pr-3">
                          <h4 className="text-[10px] font-extrabold uppercase font-mono tracking-tight leading-none text-slate-100">
                            {notif.title}
                          </h4>
                          <span className="text-[7px] font-mono text-slate-600 shrink-0">
                            {new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </span>
                        </div>
                        <p className="text-[10px] leading-relaxed text-slate-300 font-sans">
                          {notif.body}
                        </p>

                        {/* Special Actions on Notification */}
                        {notif.type === 'REVIEW_REQUEST' && notif.booking_id && (
                          <div className="pt-1.5">
                            {reviewStore.reviews.some(r => r.booking_id === notif.booking_id) ? (
                              <span className="text-[8px] font-mono text-emerald-400 font-bold bg-emerald-950/20 px-2 py-0.5 rounded border border-emerald-900/30 inline-block">
                                ✓ Verified Review Submitted
                              </span>
                            ) : (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation(); // prevent markAsRead trigger
                                  reviewStore.markAsRead(notif.id);
                                  setReviewBookingId(notif.booking_id!);
                                  setReviewRating(5);
                                  setReviewContent('');
                                  setReviewPhotos([]);
                                  setIsReviewModalOpen(true);
                                }}
                                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[8px] rounded uppercase tracking-wider font-mono shadow-md flex items-center gap-1 transition-all"
                              >
                                ⭐ Leave Verified Review
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                  <BellOff className="w-8 h-8 text-slate-700 mx-auto" />
                  <p className="text-xs font-bold text-slate-400">All caught up!</p>
                  <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal">
                    You have no active alerts. Notifications about booking milestones, payments, and reviews appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* WALLET TAB */
          <div className="space-y-3 animate-fadeIn">
            {/* Wallet Header Card */}
            {(() => {
              const wallet = paymentStore.getWallet(customerEmail || 'sivachalam59@gmail.com', 'CUSTOMER');
              const customerLedger = paymentStore.ledger.filter(tx => 
                tx.sender_email.toLowerCase() === (customerEmail || 'sivachalam59@gmail.com').toLowerCase() ||
                tx.recipient_email.toLowerCase() === (customerEmail || 'sivachalam59@gmail.com').toLowerCase()
              );

              return (
                <div className="space-y-3">
                  {/* Ledger summary card */}
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/20">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <CreditCard className="w-24 h-24 text-slate-100" />
                    </div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[8px] font-mono font-bold tracking-widest text-slate-500 uppercase">Giggl Escrow Wallet</span>
                      <span className="text-[7px] font-mono bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">Secured via Razorpay</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-slate-400 block uppercase">Withdrawable Credit / Balance</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black font-sans text-amber-400">₹{wallet.balance.toLocaleString('en-IN')}</span>
                          <span className="text-[8px] font-mono text-slate-500 uppercase">INR</span>
                        </div>
                        <p className="text-[8px] text-slate-500 font-sans">Refunded cancellation credits instantly redeemable.</p>
                      </div>

                      <div className="space-y-1 border-l border-slate-800/80 pl-4">
                        <span className="text-[8px] font-mono text-slate-400 block uppercase">Active Escrow (Held Locked)</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black font-sans text-indigo-400">₹{wallet.escrow_held.toLocaleString('en-IN')}</span>
                          <span className="text-[8px] font-mono text-slate-500 uppercase">INR</span>
                        </div>
                        <p className="text-[8px] text-slate-500 font-sans">Funds safely locked until gig contract complete signoff.</p>
                      </div>
                    </div>
                  </div>

                  {/* Ledger history heading */}
                  <div className="flex justify-between items-center text-[10px] font-mono border-b border-slate-900 pb-1.5 pt-1">
                    <span className="text-slate-400 uppercase">Transactions Ledger History</span>
                    <span className="text-slate-600 uppercase font-bold text-[8px]">{customerLedger.length} Records found</span>
                  </div>

                  {/* Transaction cards list */}
                  <div className="space-y-2">
                    {customerLedger.length > 0 ? (
                      customerLedger.map((tx) => {
                        let txSign = '';
                        let txColor = 'text-slate-300';
                        let typeLabel: string = tx.type;

                        if (tx.type === 'ADVANCE_DEPOSIT') {
                          txSign = '-';
                          txColor = 'text-rose-400';
                          typeLabel = 'Escrow Advance Lock-In';
                        } else if (tx.type === 'CUSTOMER_REFUND') {
                          txSign = '+';
                          txColor = 'text-emerald-400';
                          typeLabel = 'Escrow Cancellation Refund';
                        } else if (tx.type === 'ESCROW_RELEASE') {
                          txSign = '-';
                          txColor = 'text-amber-500';
                          typeLabel = 'Contract Funds Released';
                        }

                        return (
                          <div key={tx.id} className="bg-slate-900 border border-slate-850 p-3 rounded-2xl flex justify-between items-center text-xs">
                            <div className="space-y-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[7px] font-mono text-slate-500 uppercase">ID: {tx.id}</span>
                                <span className="text-[7px] font-mono px-1.5 py-0.2 bg-slate-950 text-slate-400 border border-slate-800 rounded">{tx.booking_id}</span>
                              </div>
                              <span className="font-bold text-slate-200 block text-[10px] uppercase font-sans truncate">{typeLabel}</span>
                              <p className="text-[9px] text-slate-500 font-sans">{tx.notes}</p>
                              <span className="text-[8px] text-slate-600 block font-mono">{new Date(tx.created_at).toLocaleString()}</span>
                            </div>

                            <div className="text-right space-y-1.5 shrink-0 pl-3">
                              <span className={`text-xs font-black font-mono block ${txColor}`}>
                                {txSign}₹{tx.amount.toLocaleString()}
                              </span>
                              <button
                                onClick={() => {
                                  // Find the booking matching this tx
                                  const matchingB = store.bookings.find(b => b.id === tx.booking_id);
                                  if (matchingB) {
                                    setInvoiceBooking(matchingB);
                                    setIsInvoiceModalOpen(true);
                                  } else {
                                    alert(`Transaction receipt generated for TX #${tx.id}. Reference order ID: ${tx.order_id || 'N/A'}`);
                                  }
                                }}
                                className="py-0.5 px-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 text-[8px] font-mono font-bold rounded uppercase tracking-wider transition-colors"
                              >
                                View Receipt
                              </button>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-10 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                        <Receipt className="w-8 h-8 text-slate-700 mx-auto" />
                        <p className="text-xs font-bold text-slate-400">No transactions recorded</p>
                        <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal">
                          When you deposit payments into escrow or receive cancellation credits, your ledger ledger prints in real-time.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </div>
        )}

      </div>

      {/* FOOTER AUDITING BADGE */}
      <div className="mt-6 text-center text-[9px] text-slate-600 font-mono flex items-center justify-center gap-1 border-t border-slate-900 pt-3">
        <Activity className="w-3 h-3 text-slate-600" />
        <span>REAL-TIME LOCAL SYNC: ESCROW ENGINE v7.1</span>
      </div>

      {/* VERIFIED REVIEW WIZARD MODAL */}
      {isReviewModalOpen && (() => {
        const targetBooking = store.bookings.find(b => b.id === reviewBookingId);
        if (!targetBooking) return null;

        return (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-scaleIn">
              
              {/* Modal Header */}
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-850 flex justify-between items-center">
                <span className="text-[9px] font-mono text-amber-500 font-bold uppercase tracking-wider">
                  Verified Booking Handshake ⭐
                </span>
                <button
                  onClick={() => setIsReviewModalOpen(false)}
                  className="text-slate-400 hover:text-white font-bold text-xs"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 space-y-4">
                <div className="text-center">
                  <h4 className="text-xs font-bold text-slate-100 uppercase tracking-tight">{targetBooking.business_name}</h4>
                  <p className="text-[9px] text-slate-500 mt-0.5">Package: {targetBooking.package_name} • Locked-in on {targetBooking.event_date}</p>
                </div>

                {/* Stars input */}
                <div className="space-y-1 text-center">
                  <label className="text-[8px] text-slate-500 uppercase font-mono block">Your Verified Rating</label>
                  <div className="flex justify-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isSelected = star <= reviewRating;
                      return (
                        <button
                          key={star}
                          onClick={() => {
                            setReviewRating(star);
                            onAddLog('INFO', `Selected review rating: ${star} stars`);
                          }}
                          className="p-1 hover:scale-110 active:scale-95 transition-transform"
                        >
                          <Star 
                            className={`w-5 h-5 transition-all ${
                              isSelected 
                                ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.3)]' 
                                : 'text-slate-700'
                            }`} 
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="text-[10px] text-amber-400 font-bold font-mono">
                    {reviewRating === 1 && 'Disappointing 😟'}
                    {reviewRating === 2 && 'Average 😐'}
                    {reviewRating === 3 && 'Good Service 🙂'}
                    {reviewRating === 4 && 'Excellent Experience! 😄'}
                    {reviewRating === 5 && 'Cultural Masterpiece! 👑'}
                  </span>
                </div>

                {/* Comment Text */}
                <div className="space-y-1">
                  <label className="text-[8px] text-slate-500 uppercase font-mono block">Review Comments</label>
                  <textarea
                    rows={3}
                    placeholder="Describe your handshake guild experience. How was their punctuality, cultural expertise, and delivery?"
                    value={reviewContent}
                    onChange={(e) => setReviewContent(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-2.5 text-slate-200 placeholder-slate-700 text-xs focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Photos Simulator */}
                <div className="space-y-1.5">
                  <label className="text-[8px] text-slate-500 uppercase font-mono block">Verified Photos ({reviewPhotos.length} Attached)</label>
                  
                  {/* Photo previews */}
                  {reviewPhotos.length > 0 && (
                    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
                      {reviewPhotos.map((url, i) => (
                        <div key={i} className="relative w-12 h-12 rounded-lg overflow-hidden border border-slate-800 shrink-0">
                          <img src={url} className="w-full h-full object-cover" />
                          <button
                            onClick={() => setReviewPhotos(prev => prev.filter((_, idx) => idx !== i))}
                            className="absolute top-0.5 right-0.5 bg-slate-950/80 hover:bg-red-500 text-white rounded-full w-3.5 h-3.5 flex items-center justify-center text-[7px]"
                          >
                            ✕
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add simulated photo URL input or choose from presets */}
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      placeholder="Paste photo URL or use preset..."
                      value={photoInputUrl}
                      onChange={(e) => setPhotoInputUrl(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-850 rounded-lg px-2 py-1 text-slate-200 placeholder-slate-700 text-[10px] focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        if (photoInputUrl) {
                          setReviewPhotos(p => [...p, photoInputUrl]);
                          setPhotoInputUrl('');
                          onAddLog('SUCCESS', 'Simulated review photo attached.');
                        } else {
                          // select a beautiful preset photo
                          const presets = [
                            'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=400&q=80',
                            'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=400&q=80',
                            'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=400&q=80'
                          ];
                          const randomPreset = presets[Math.floor(Math.random() * presets.length)];
                          setReviewPhotos(p => [...p, randomPreset]);
                          onAddLog('SUCCESS', 'Attached premium Tamil cultural event photo preset.');
                        }
                      }}
                      className="bg-slate-800 hover:bg-slate-700 border border-slate-700 px-2.5 rounded-lg text-slate-200 text-[10px] font-bold uppercase font-mono"
                    >
                      + Preset
                    </button>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="bg-slate-950 px-4 py-3 border-t border-slate-850 flex gap-2">
                <button
                  onClick={() => setIsReviewModalOpen(false)}
                  className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 font-bold text-[10px] rounded-lg uppercase tracking-wider font-mono"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    if (!reviewContent) {
                      onAddLog('WARNING', 'Review comment is required!');
                      return;
                    }
                    reviewStore.addReview({
                      booking_id: reviewBookingId!,
                      customer_id: customerEmail || 'sivachalam59@gmail.com',
                      customer_name: customerEmail.split('@')[0],
                      seller_id: targetBooking.seller_id,
                      rating: reviewRating,
                      content: reviewContent,
                      photo_urls: reviewPhotos
                    }, onAddLog);
                    setIsReviewModalOpen(false);
                  }}
                  className="flex-1 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] rounded-lg uppercase tracking-wider font-mono shadow-md shadow-amber-500/10"
                >
                  Submit Review
                </button>
              </div>

            </div>
          </div>
        );
      })()}

      {/* RAZORPAY CHECKOUT POPUP SIMULATOR */}
      {isRazorpayOpen && razorpayBooking && (() => {
        const amt = razorpayAmount;
        const phone = '9876543210';
        const email = customerEmail || 'customer@giggl.com';
        const orderId = 'order_Gigl' + Math.random().toString(36).substring(2, 8).toUpperCase();

        const handleSimulatePayment = async (shouldFailSignature = false) => {
          setIsRazorpayProcessing(true);
          onAddLog('INFO', `Connecting with Razorpay endpoint... Awaiting payment authorization...`);
          
          const steps = [
            '[Razorpay] Initiating checkout handshakes...',
            `[Razorpay] Order ID ${orderId} verified. Amount ₹${amt.toLocaleString()} secure.`,
            `[Razorpay] Customer authorized payment using method: ${selectedPaymentMethod}`,
            '[Razorpay] Generating secure payment signature block...',
            '[System] Webhook received! Verifying cryptographic signature payload...',
          ];

          for (let i = 0; i < steps.length; i++) {
            await new Promise(resolve => setTimeout(resolve, 800));
            onAddLog(i === steps.length - 1 ? 'INFO' : 'DATABASE', steps[i]);
          }

          if (shouldFailSignature) {
            setIsRazorpayProcessing(false);
            setIsRazorpayOpen(false);
            onAddLog('ERROR', 'Razorpay Webhook Signature Verification FAILED! HMAC signature mismatch. Transaction aborted.');
            alert('Payment Simulation Error: Secure signature check failed. Integrity breach suspected.');
            return;
          }

          // Complete payment successfully
          const mockPaymentId = 'pay_' + Math.random().toString(36).substring(2, 10);
          const mockSignature = 'sig_' + Math.random().toString(36).substring(2, 10);
          const success = await paymentStore.verifyAndPayAdvance(
            razorpayBooking.id,
            amt,
            mockPaymentId,
            orderId,
            mockSignature,
            customerEmail || 'sivachalam59@gmail.com',
            razorpayBooking.seller_id,
            onAddLog
          );

          setIsRazorpayProcessing(false);
          setIsRazorpayOpen(false);
          if (success) {
            onAddLog('SUCCESS', `Razorpay transaction successfully verified! Advance locked-in. Receipt generated.`);
            alert(`Advance of ₹${amt.toLocaleString()} successfully paid into Escrow Wallet! Order ID: ${orderId}`);
          }
        };

        return (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-scaleIn">
              
              {/* Razorpay Brand Header */}
              <div className="bg-[#0f1c3f] p-4 flex justify-between items-center text-white border-b border-slate-800">
                <div className="flex items-center gap-1.5">
                  <div className="bg-[#1976d2] p-1.5 rounded-lg text-xs font-mono font-bold tracking-tighter">R</div>
                  <div>
                    <h4 className="text-xs font-black tracking-tight flex items-center gap-1">
                      <span>razorpay</span>
                      <span className="text-[7px] bg-[#1976d2] text-white px-1 py-0.2 rounded uppercase">Secured</span>
                    </h4>
                    <p className="text-[7px] text-slate-400">Giggl Creative Marketplace Escrow</p>
                  </div>
                </div>
                <button
                  onClick={() => !isRazorpayProcessing && setIsRazorpayOpen(false)}
                  className="text-slate-400 hover:text-white font-bold text-xs p-1"
                  disabled={isRazorpayProcessing}
                >
                  ✕
                </button>
              </div>

              {/* Order summary bar */}
              <div className="bg-slate-950/80 px-4 py-2.5 flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-900">
                <span className="truncate max-w-[150px]">GIG: {razorpayBooking.package_name}</span>
                <span className="text-emerald-400 font-bold font-sans text-xs">₹{amt.toLocaleString()}</span>
              </div>

              {/* Payment selection & content */}
              <div className="p-4 space-y-3">
                {isRazorpayProcessing ? (
                  <div className="py-8 text-center space-y-3 font-mono">
                    <div className="relative w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <p className="text-[10px] text-indigo-400 uppercase font-black">Connecting Razorpay Gateway...</p>
                    <p className="text-[8px] text-slate-500 leading-normal max-w-[200px] mx-auto">Simulating UPI/Card token generation and backend webhook signature checks...</p>
                  </div>
                ) : (
                  <>
                    {/* Customer Prefilled details */}
                    <div className="bg-slate-950 p-2 rounded-xl border border-slate-900 grid grid-cols-2 gap-2 text-[8px] font-mono text-slate-400">
                      <div>
                        <span className="text-slate-600 block">PHONE CONTACT</span>
                        <span className="text-slate-200">{phone}</span>
                      </div>
                      <div>
                        <span className="text-slate-600 block">BILLING EMAIL</span>
                        <span className="text-slate-200 truncate block">{email}</span>
                      </div>
                    </div>

                    {/* Method Selector */}
                    <div className="space-y-1">
                      <label className="text-[8px] text-slate-500 uppercase font-mono block">Choose Payment Method</label>
                      <div className="grid grid-cols-3 gap-1.5 text-[9px] font-mono">
                        <button
                          onClick={() => setSelectedPaymentMethod('UPI')}
                          className={`p-2 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                            selectedPaymentMethod === 'UPI' 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 font-black' 
                              : 'bg-slate-950 border-slate-850 text-slate-500 hover:border-slate-800'
                          }`}
                        >
                          <span>📱</span>
                          <span>UPI / QR</span>
                        </button>
                        <button
                          onClick={() => setSelectedPaymentMethod('CARD')}
                          className={`p-2 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                            selectedPaymentMethod === 'CARD' 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 font-black' 
                              : 'bg-slate-950 border-slate-850 text-slate-500 hover:border-slate-800'
                          }`}
                        >
                          <span>💳</span>
                          <span>Card Details</span>
                        </button>
                        <button
                          onClick={() => setSelectedPaymentMethod('NETBANKING')}
                          className={`p-2 rounded-xl border text-center flex flex-col items-center gap-1 transition-all ${
                            selectedPaymentMethod === 'NETBANKING' 
                              ? 'bg-indigo-500/10 border-indigo-500 text-indigo-400 font-black' 
                              : 'bg-slate-950 border-slate-850 text-slate-500 hover:border-slate-800'
                          }`}
                        >
                          <span>🏦</span>
                          <span>Net Banking</span>
                        </button>
                      </div>
                    </div>

                    {/* Form rendering based on selected method */}
                    {selectedPaymentMethod === 'UPI' && (
                      <div className="bg-slate-950 border border-slate-900 p-2.5 rounded-xl space-y-1.5 text-[9px] font-mono text-slate-400">
                        <label className="text-[8px] text-slate-600 uppercase block">Virtual UPI ID / VPA</label>
                        <input
                          type="text"
                          defaultValue={`${email.split('@')[0]}@okaxis`}
                          disabled
                          className="w-full bg-slate-900 border border-slate-850 rounded px-2 py-1 text-slate-300 text-[10px] focus:outline-none"
                        />
                        <p className="text-[7px] text-slate-500 leading-normal">Simulation will trigger standard push notification verification to your UPI app.</p>
                      </div>
                    )}

                    {selectedPaymentMethod === 'CARD' && (
                      <div className="bg-slate-950 border border-slate-900 p-2.5 rounded-xl space-y-2 text-[9px] font-mono text-slate-400">
                        <div className="space-y-0.5">
                          <label className="text-[7px] text-slate-600 uppercase">Card Number</label>
                          <input type="text" defaultValue="4111 2222 3333 4444" disabled className="w-full bg-slate-900 border border-slate-850 rounded px-2 py-0.5 text-slate-300 text-[9px]" />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-0.5">
                            <label className="text-[7px] text-slate-600 uppercase">Expiry Date</label>
                            <input type="text" defaultValue="12/28" disabled className="w-full bg-slate-900 border border-slate-850 rounded px-2 py-0.5 text-slate-300 text-[9px]" />
                          </div>
                          <div className="space-y-0.5">
                            <label className="text-[7px] text-slate-600 uppercase">CVV</label>
                            <input type="password" defaultValue="***" disabled className="w-full bg-slate-900 border border-slate-850 rounded px-2 py-0.5 text-slate-300 text-[9px]" />
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedPaymentMethod === 'NETBANKING' && (
                      <div className="bg-slate-950 border border-slate-900 p-2.5 rounded-xl text-[9px] font-mono text-slate-400">
                        <label className="text-[8px] text-slate-600 uppercase block">Popular Banks</label>
                        <select disabled className="w-full bg-slate-900 border border-slate-850 rounded p-1 text-slate-300 text-[9px] mt-1">
                          <option>State Bank of India (SBI)</option>
                          <option>HDFC Bank</option>
                          <option>ICICI Bank</option>
                        </select>
                      </div>
                    )}

                    {/* Payout actions */}
                    <div className="pt-2 space-y-2">
                      <button
                        onClick={() => handleSimulatePayment(false)}
                        className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-mono text-[10px] font-black rounded-xl uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-1.5"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Simulate Secure Payment</span>
                      </button>
                      <button
                        onClick={() => handleSimulatePayment(true)}
                        className="w-full py-1 text-red-500 hover:text-red-400 text-[8px] font-mono font-bold uppercase transition-all block text-center"
                      >
                        ⚠️ Simulate Signature Spoof Verification Failure
                      </button>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        );
      })()}

      {/* TAX INVOICE & RECEIPT VIEW MODAL */}
      {isInvoiceModalOpen && invoiceBooking && (() => {
        const booking = invoiceBooking;
        const totalAmount = parseAmountToNumber(booking.price);
        const advanceAmount = parseAmountToNumber(booking.advance);
        const balanceDue = totalAmount - advanceAmount;
        const invoiceNum = 'INV-GIGGL-' + booking.id.toUpperCase();
        const dateStr = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

        return (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-scaleIn">
              
              {/* Modal Header */}
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-850 flex justify-between items-center">
                <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Receipt className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Verified Escrow Invoice</span>
                </span>
                <button
                  onClick={() => setIsInvoiceModalOpen(false)}
                  className="text-slate-400 hover:text-white font-bold text-xs"
                >
                  ✕
                </button>
              </div>

              {/* Invoice Body */}
              <div className="p-5 space-y-4 text-xs font-sans text-slate-300">
                <div className="flex justify-between items-start border-b border-slate-800/80 pb-3">
                  <div>
                    <h3 className="font-extrabold text-slate-100 uppercase tracking-tight text-sm">GIGGL GIGS INC.</h3>
                    <p className="text-[8px] text-slate-500 leading-normal">Escrow Clearing Agency No. 9210-A<br />Chennai, Tamil Nadu, IN</p>
                  </div>
                  <div className="text-right font-mono text-[8px] text-slate-400">
                    <p className="font-bold text-slate-200">INVOICE</p>
                    <p>{invoiceNum}</p>
                    <p>{dateStr}</p>
                  </div>
                </div>

                {/* Billing Addresses */}
                <div className="grid grid-cols-2 gap-2 text-[9px] font-sans">
                  <div>
                    <span className="text-slate-500 font-mono text-[8px] uppercase block">BILLING CUSTOMER</span>
                    <strong className="text-slate-200 block">{customerEmail}</strong>
                    <span className="text-[8px] text-slate-500">{booking.venue}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 font-mono text-[8px] uppercase block">ASSIGNED GUILD ARTIST</span>
                    <strong className="text-slate-200 block">{booking.business_name}</strong>
                    <span className="text-[8px] text-slate-500">{booking.seller_id}</span>
                  </div>
                </div>

                {/* Line Items Table */}
                <div className="space-y-1.5 border-t border-b border-slate-850 py-3">
                  <div className="flex justify-between font-mono text-[8px] text-slate-500">
                    <span>ITEM DESCRIPTION</span>
                    <span>TOTAL PRICE</span>
                  </div>
                  
                  <div className="flex justify-between font-sans text-[10px] text-slate-200">
                    <div>
                      <p className="font-bold uppercase leading-none">{booking.package_name}</p>
                      <p className="text-[8px] text-slate-500">Service: {booking.event_type} • Date: {booking.event_date}</p>
                    </div>
                    <span className="font-mono font-bold text-slate-100">₹{totalAmount.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-[10px] border-t border-slate-850 pt-2 font-mono text-slate-400">
                    <span>20% Locked Escrow Advance:</span>
                    <span className="text-amber-400 font-bold">₹{advanceAmount.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-[10px] font-mono text-slate-500">
                    <span>Platform Commission Securing (10%):</span>
                    <span>₹{(advanceAmount * 0.1).toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>Remaining Balance Payable Post-Gig:</span>
                    <span>₹{balanceDue.toLocaleString()}</span>
                  </div>
                </div>

                {/* Status Watermark */}
                <div className="flex justify-between items-center bg-slate-950 p-2.5 rounded-xl border border-slate-900">
                  <div className="space-y-0.5">
                    <span className="text-[8px] text-slate-500 font-mono block leading-none">PAYMENT STATUS</span>
                    <span className="text-[10px] font-mono font-black uppercase text-emerald-400 tracking-wide flex items-center gap-1">
                      {booking.payment_status === 'ADVANCE_PAID' && '🛡️ ADVANCE SECURED IN ESCROW'}
                      {booking.payment_status === 'RELEASED' && '✅ CONTRACT COMPLETED & PAID'}
                      {booking.payment_status === 'REFUNDED' && '🔄 ADVANCE DEPOSIT FULLY REFUNDED'}
                      {booking.payment_status === 'DISPUTED' && '⚠️ FROZEN UNDER LITIGATION'}
                      {(!booking.payment_status || booking.payment_status === 'UNPAID') && '⚪ UNPAID / ESCROW PENDING'}
                    </span>
                  </div>
                  <div className="border border-slate-800 px-2 py-1 rounded text-[10px] font-black font-mono tracking-widest text-slate-400 uppercase rotate-[-3deg]">
                    GIGGL LEDGER
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="bg-slate-950 px-4 py-3 border-t border-slate-850 flex gap-2">
                <button
                  onClick={() => {
                    onAddLog('SUCCESS', `Generating print ledger copy of invoice: ${invoiceNum}`);
                    alert(`Invoice sent to printer queue. Reference ID: ${invoiceNum}`);
                  }}
                  className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-[10px] rounded-lg uppercase tracking-wider font-mono"
                >
                  🖨️ Print Invoice
                </button>
                <button
                  onClick={() => setIsInvoiceModalOpen(false)}
                  className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-[10px] rounded-lg uppercase tracking-wider font-mono"
                >
                  Done
                </button>
              </div>

            </div>
          </div>
        );
      })()}

      {/* DISPUTES FILING MODAL */}
      {isDisputeModalOpen && disputeBooking && (() => {
        const booking = disputeBooking;

        return (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl animate-scaleIn">
              
              {/* Modal Header */}
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-850 flex justify-between items-center">
                <span className="text-[9px] font-mono text-rose-500 font-bold uppercase tracking-wider flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5 text-rose-500" />
                  <span>Raise Escrow Contract Dispute</span>
                </span>
                <button
                  onClick={() => setIsDisputeModalOpen(false)}
                  className="text-slate-400 hover:text-white font-bold text-xs"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 space-y-3.5 text-xs">
                <div className="bg-rose-500/5 border border-rose-950/40 p-3 rounded-2xl space-y-1 text-[10px] leading-relaxed text-rose-300">
                  <p className="font-black flex items-center gap-1 text-[11px] uppercase tracking-wide">
                    <span>⚖️ Escrow Protection Warning</span>
                  </p>
                  <p>Filing a dispute locks the 20% advance payment (₹{(parseAmountToNumber(booking.advance)).toLocaleString()}) in our secured escrow contract. Payouts are suspended until an arbitrator arbitrates based on logs, chat receipts, and event reviews.</p>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] text-slate-500 uppercase font-mono block">Reason for Dispute</label>
                  <select
                    value={disputeReason}
                    onChange={(e) => setDisputeReason(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-2.5 text-slate-200 text-xs focus:outline-none focus:border-rose-500"
                  >
                    <option value="SERVICE_NOT_RENDERED">Creative No-Show / Did Not Perform</option>
                    <option value="POOR_QUALITY">Major Deviation From Contract Scope / Low Quality</option>
                    <option value="SCHEDULING_CONFLICT">Unapproved Last Minute Schedule Abuse</option>
                    <option value="HARASSMENT_OR_CONDUCT">Conduct / Professional Standard Breach</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[8px] text-slate-500 uppercase font-mono block">Elaborate details for giggl arbitration team</label>
                  <textarea
                    rows={4}
                    placeholder="Provide details about the issue. Attach dates, specifics, or chat logs..."
                    value={disputeDetails}
                    onChange={(e) => setDisputeDetails(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl p-2.5 text-slate-200 placeholder-slate-700 text-xs focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="bg-slate-950 px-4 py-3 border-t border-slate-850 flex gap-2">
                <button
                  onClick={() => setIsDisputeModalOpen(false)}
                  className="flex-1 py-2 bg-slate-900 hover:bg-slate-800 text-slate-400 font-bold text-[10px] rounded-lg uppercase tracking-wider font-mono"
                >
                  Go Back
                </button>
                <button
                  onClick={() => {
                    if (!disputeDetails) {
                      onAddLog('WARNING', 'Filing details are required for the Giggl arbitration team.');
                      return;
                    }
                    paymentStore.raiseDisputeTicket(
                      booking.id,
                      customerEmail || 'sivachalam59@gmail.com',
                      booking.seller_id,
                      'CUSTOMER',
                      disputeReason,
                      disputeDetails,
                      onAddLog
                    );
                    setIsDisputeModalOpen(false);
                    alert('Dispute officially recorded. Funds frozen in escrow. The Giggl arbitration team is investigating.');
                  }}
                  className="flex-1 py-2 bg-rose-600 hover:bg-rose-500 text-white font-black text-[10px] rounded-lg uppercase tracking-wider font-mono shadow-md shadow-rose-600/10"
                >
                  File Dispute
                </button>
              </div>

            </div>
          </div>
        );
      })()}

    </div>
  );
}
