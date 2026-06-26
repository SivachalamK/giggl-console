/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertCircle, 
  Plus, 
  ShieldAlert, 
  Unlock, 
  FileText, 
  Check, 
  LogOut,
  Sliders,
  CalendarDays,
  Grid,
  MessageSquare,
  Search,
  Archive,
  VolumeX,
  Volume2,
  Trash2,
  Trash,
  Inbox,
  ChevronRight
} from 'lucide-react';
import { useBookingStore } from '../data/bookingStore';
import { useChatStore } from '../data/chatStore';
import { useReviewStore } from '../data/reviewStore';
import { BookingRecord } from '../types';
import ChatRoom from './ChatRoom';
import { Star, Bell, BellOff, CreditCard, Landmark, DollarSign, Receipt, Scale } from 'lucide-react';
import { usePaymentStore } from '../data/paymentStore';

interface SellerDashboardProps {
  sellerId: string;
  sellerEmail: string;
  onAddLog: (type: string, msg: string) => void;
  onNavigate: (screen: any) => void;
  onSignOut: () => void;
}

export default function SellerDashboard({
  sellerId,
  sellerEmail,
  onAddLog,
  onNavigate,
  onSignOut
}: SellerDashboardProps) {
  const store = useBookingStore();
  
  // Filter bookings belonging to this seller
  const myBookings = store.bookings.filter(b => b.seller_id === sellerId);
  const myBlocked = store.blockedDates.filter(b => b.seller_id === sellerId);

  // Active Tab inside Dashboard
  const [activeTab, setActiveTab] = useState<'BOOKINGS' | 'AVAILABILITY' | 'CHAT' | 'NOTIFICATIONS' | 'REVIEWS' | 'WALLET'>('BOOKINGS');
  const paymentStore = usePaymentStore();

  // Phase 9 - Review reply states
  const [isReplyingTo, setIsReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState<{ [reviewId: string]: string }>({});

  // Module 8 - Communication System Seller Inbox States
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [chatSearchQuery, setChatSearchQuery] = useState<string>('');
  const [showArchived, setShowArchived] = useState<boolean>(false);

  const chatStore = useChatStore();
  const reviewStore = useReviewStore();

  // Compute total unread seller messages
  const unreadCount = chatStore.conversations
    .filter(c => c.seller_id === sellerId && !c.is_archived_by_seller)
    .reduce((sum, c) => sum + c.unread_seller_count, 0);

  // Phase 9 - Seller Notifications and Reviews
  const myNotifications = reviewStore.notifications.filter(n =>
    n.recipient_email.toLowerCase() === (sellerEmail || 'shop@giggl.com').toLowerCase() ||
    n.recipient_email === 'ALL'
  );
  const unreadNotificationsCount = myNotifications.filter(n => !n.is_read).length;

  const myReviews = reviewStore.reviews.filter(r => r.seller_id === sellerId);

  // Booking action state (Alternative date form)
  const [suggestingForId, setSuggestingForId] = useState<string | null>(null);
  const [alternativeDateInput, setAlternativeDateInput] = useState<string>('');
  const [alternativeNotesInput, setAlternativeNotesInput] = useState<string>('');

  // Block date inputs
  const [blockDateVal, setBlockDateVal] = useState<string>('');
  const [blockReasonVal, setBlockReasonVal] = useState<string>('');
  const [blockError, setBlockError] = useState<string | null>(null);

  const handleAccept = (id: string) => {
    onAddLog('INFO', `Seller attempting to accept booking request: ${id}`);
    store.acceptBooking(id, sellerEmail, onAddLog);
    onAddLog('SUCCESS', `Accepted booking: ${id}. Escrow Locked.`);
  };

  const handleReject = (id: string) => {
    if (confirm('Are you sure you want to decline this booking request? This will inform the customer.')) {
      onAddLog('INFO', `Seller rejecting booking request: ${id}`);
      store.rejectBooking(id, 'Seller not available on this slot', sellerEmail, onAddLog);
      onAddLog('SUCCESS', `Rejected booking: ${id}`);
    }
  };

  const handleSuggestSubmit = (id: string) => {
    if (!alternativeDateInput) {
      alert('Please choose a valid alternative date.');
      return;
    }
    onAddLog('INFO', `Seller suggesting alternative date for booking ${id}: ${alternativeDateInput}`);
    store.suggestAlternativeDate(id, alternativeDateInput, alternativeNotesInput, sellerEmail, onAddLog);
    
    setSuggestingForId(null);
    setAlternativeDateInput('');
    setAlternativeNotesInput('');
  };

  const handleMarkCompleted = (id: string) => {
    if (confirm('Confirm service delivery? This initiates final escrow payout verification.')) {
      onAddLog('INFO', `Seller marking booking completed: ${id}`);
      store.markCompleted(id, sellerEmail, onAddLog);
      onAddLog('SUCCESS', `Marked booking completed: ${id}. Payout processed.`);
    }
  };

  const handleAddBlockDate = (e: React.FormEvent) => {
    e.preventDefault();
    setBlockError(null);

    if (!blockDateVal) {
      setBlockError('Please select a calendar date to block.');
      return;
    }

    const todayStr = new Date().toISOString().split('T')[0];
    if (blockDateVal < todayStr) {
      setBlockError('Cannot block a past date.');
      return;
    }

    onAddLog('INFO', `Seller blocking date: ${blockDateVal} / Reason: ${blockReasonVal}`);
    store.blockDate(sellerId, blockDateVal, blockReasonVal || 'Unavailable/Holiday', onAddLog);

    setBlockDateVal('');
    setBlockReasonVal('');
  };

  const handleUnblock = (date: string) => {
    onAddLog('INFO', `Seller unblocking date: ${date}`);
    store.unblockDate(sellerId, date, onAddLog);
    onAddLog('SUCCESS', `Unblocked date.`);
  };

  const getStatusBadge = (status: BookingRecord['status']) => {
    if (status === 'PENDING') {
      return (
        <span className="text-[8px] font-bold font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase">
          Awaiting Response
        </span>
      );
    }
    if (status === 'ACCEPTED') {
      return (
        <span className="text-[8px] font-bold font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
          Active / Scheduled
        </span>
      );
    }
    if (status === 'REJECTED') {
      return (
        <span className="text-[8px] font-bold font-mono px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20 uppercase">
          Declined
        </span>
      );
    }
    if (status === 'CANCELLED') {
      return (
        <span className="text-[8px] font-bold font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700 uppercase">
          Cancelled by Client
        </span>
      );
    }
    return (
      <span className="text-[8px] font-bold font-mono px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase">
        ✓ Completed / Paid Out
      </span>
    );
  };

  if (selectedConversationId) {
    return (
      <div className="flex-1 bg-slate-950 flex flex-col h-full p-2">
        <ChatRoom
          conversationId={selectedConversationId}
          currentUserEmail={sellerEmail || 'shop@giggl.com'}
          currentUserRole="SELLER"
          onBack={() => {
            setSelectedConversationId(null);
            onAddLog('INFO', 'Returned to seller control center.');
          }}
          onAddLog={onAddLog}
        />
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-950 flex flex-col justify-between overflow-y-auto scrollbar-none font-sans p-4">
      
      {/* HEADER ROW */}
      <div>
        <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
          <div className="flex items-center gap-1.5">
            <CalendarDays className="w-5 h-5 text-amber-500" />
            <div>
              <h3 className="text-xs font-black text-slate-100 uppercase tracking-wider font-mono">
                Seller Control Center
              </h3>
              <p className="text-[9px] text-slate-500">Live booking engine & availability calendar</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onSignOut}
              className="p-1 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-red-400 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>        {/* 5-WAY CONTROL TABS */}
        <div className="flex flex-wrap bg-slate-900/60 border border-slate-900 p-0.5 rounded-xl mb-4 font-mono font-bold text-[9px] gap-0.5">
          <button
            onClick={() => setActiveTab('BOOKINGS')}
            className={`flex-1 min-w-[60px] py-1.5 text-center rounded-lg transition-all flex items-center justify-center gap-1 ${
              activeTab === 'BOOKINGS'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sliders className="w-3 h-3 shrink-0" />
            <span className="truncate">Gigs ({myBookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('AVAILABILITY')}
            className={`flex-1 min-w-[60px] py-1.5 text-center rounded-lg transition-all flex items-center justify-center gap-1 ${
              activeTab === 'AVAILABILITY'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Calendar className="w-3 h-3 shrink-0" />
            <span className="truncate">Calendar</span>
          </button>

          <button
            onClick={() => setActiveTab('CHAT')}
            className={`flex-1 min-w-[60px] py-1.5 text-center rounded-lg transition-all flex items-center justify-center gap-1 relative ${
              activeTab === 'CHAT'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <MessageSquare className="w-3 h-3 shrink-0" />
            <span className="truncate">Chats</span>
            {unreadCount > 0 && (
              <span className="bg-rose-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-full animate-pulse shrink-0">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('NOTIFICATIONS')}
            className={`flex-1 min-w-[60px] py-1.5 text-center rounded-lg transition-all flex items-center justify-center gap-1 relative ${
              activeTab === 'NOTIFICATIONS'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bell className="w-3 h-3 shrink-0" />
            <span className="truncate">Alerts</span>
            {unreadNotificationsCount > 0 && (
              <span className="bg-amber-500 text-slate-950 font-mono text-[8px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
                {unreadNotificationsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('REVIEWS')}
            className={`flex-1 min-w-[60px] py-1.5 text-center rounded-lg transition-all flex items-center justify-center gap-1 relative ${
              activeTab === 'REVIEWS'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Star className="w-3 h-3 shrink-0" />
            <span className="truncate">Reviews ({myReviews.length})</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('WALLET');
              onAddLog('INFO', 'Viewing artist ledger and payouts summary.');
            }}
            className={`flex-1 min-w-[60px] py-1.5 text-center rounded-lg transition-all flex items-center justify-center gap-1 relative ${
              activeTab === 'WALLET'
                ? 'bg-amber-500 text-slate-950 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CreditCard className="w-3 h-3 shrink-0" />
            <span className="truncate">Wallet 💳</span>
          </button>
        </div>

        {/* TAB 1: BOOKINGS LIST */}
        {activeTab === 'BOOKINGS' && (
          <div className="space-y-3.5">
            {myBookings.length > 0 ? (
              myBookings.map((booking) => {
                const isSuggesting = suggestingForId === booking.id;

                return (
                  <div 
                    key={booking.id}
                    className="bg-slate-900 border border-slate-850 rounded-2xl p-3.5 space-y-3 relative hover:border-amber-500/25 transition-all"
                  >
                    {/* Header line */}
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[7px] font-mono text-slate-500 block">UID: {booking.id}</span>
                        <h4 className="text-[10px] font-bold text-slate-200 uppercase tracking-tight font-mono">
                          Client: {booking.customer_id}
                        </h4>
                      </div>
                      {getStatusBadge(booking.status)}
                    </div>

                    {/* Meta stats */}
                    <div className="grid grid-cols-2 gap-2 text-[10px] border-t border-slate-850/60 pt-2.5">
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <Calendar className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <div>
                          <span className="text-[7px] text-slate-500 block font-mono">CLIENT DATE</span>
                          <span className="font-bold">{booking.event_date}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-slate-300">
                        <Clock className="w-3.5 h-3.5 text-cyan-500 shrink-0" />
                        <div>
                          <span className="text-[7px] text-slate-500 block font-mono">CLIENT SLOT</span>
                          <span className="font-bold truncate block max-w-[120px]">{booking.event_time}</span>
                        </div>
                      </div>
                    </div>

                    {/* Booking parameters */}
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-850/40 text-[9px] text-slate-400 leading-relaxed font-sans">
                      <p>📍 <strong>Venue Address:</strong> {booking.venue}</p>
                      <p>👥 <strong>Expected Guests:</strong> {booking.guest_count} attendees</p>
                      <p>🎈 <strong>Event Occasion:</strong> {booking.event_type} Ceremony</p>
                      <p>📦 <strong>Chosen Package:</strong> {booking.package_name} ({booking.price})</p>
                      {booking.notes && (
                        <p className="mt-1 text-[8px] italic text-slate-500 font-mono">
                          "Customer Notes: {booking.notes}"
                        </p>
                      )}
                    </div>

                    {/* Under negotiating note */}
                    {booking.alternative_date_suggested && booking.status === 'PENDING' && (
                      <div className="bg-amber-500/5 border border-amber-500/20 p-2 rounded-xl text-[8px] font-mono text-amber-400">
                        ⏳ ALTERNATIVE NEGOTIATION SUBMITTED: Proposing {booking.alternative_date_suggested}.
                        {booking.alternative_notes && <p className="text-slate-500 text-[8px] mt-0.5">Reason: "{booking.alternative_notes}"</p>}
                      </div>
                    )}

                    {/* CTA DECISION PANEL */}
                    <div className="flex items-center justify-between border-t border-slate-850/50 pt-3">
                      <div className="text-[9px] text-slate-500 font-mono">
                        Advance: <span className="text-emerald-400 font-bold font-mono">{booking.advance}</span>
                      </div>

                      <div className="flex gap-1.5">
                        {/* Booking-Linked Chat Button - ALWAYS AVAILABLE FOR SELLER */}
                        <button 
                          onClick={() => {
                            const convId = chatStore.getOrCreateConversation(
                              booking.customer_id,
                              booking.customer_id.split('@')[0],
                              booking.seller_id,
                              booking.business_name,
                              booking.id
                            );
                            setSelectedConversationId(convId);
                            onAddLog('INFO', `Handshaking linked chat with client ${booking.customer_id} for Contract ${booking.id}...`);
                          }}
                          className="py-1 px-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-[9px] font-bold rounded-lg text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1 transition-all"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-amber-500" />
                          <span>Chat</span>
                        </button>

                        {booking.status === 'PENDING' && (
                          <>
                            <button
                              onClick={() => handleAccept(booking.id)}
                              className="py-1 px-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-0.5 shadow transition-all"
                            >
                              <Check className="w-3 h-3 text-slate-950" />
                              <span>Accept</span>
                            </button>

                            <button
                              onClick={() => {
                                setSuggestingForId(booking.id);
                                setNewBlockedDate();
                              }}
                              className="py-1 px-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-amber-500 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-0.5 transition-all"
                            >
                              <Calendar className="w-3 h-3 text-amber-500" />
                              <span>Suggest Date</span>
                            </button>

                            <button
                              onClick={() => handleReject(booking.id)}
                              className="py-1 px-2 bg-slate-950 hover:bg-red-950/20 border border-slate-800 hover:border-red-500/20 text-red-400 hover:text-red-300 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono transition-all"
                            >
                              Reject
                            </button>
                          </>
                        )}

                        {booking.status === 'ACCEPTED' && (
                          <button
                            onClick={() => handleMarkCompleted(booking.id)}
                            className="py-1 px-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 shadow transition-all"
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-slate-950" />
                            <span>Deliver & Close Gigs</span>
                          </button>
                        )}

                        {booking.status === 'COMPLETED' && (
                          <div className="flex items-center gap-1 text-[8px] text-emerald-400 font-mono uppercase bg-emerald-500/5 px-2 py-1 rounded-lg border border-emerald-500/20">
                            ✓ Ledger Cleared
                          </div>
                        )}
                      </div>
                    </div>

                    {/* INLINE SUGGEST DATE DRAWER FORM */}
                    {isSuggesting && (
                      <div className="mt-3 bg-slate-950 p-3 rounded-2xl border border-amber-500/30 space-y-2.5 animate-fadeIn">
                        <div className="flex justify-between items-center border-b border-slate-900 pb-1">
                          <span className="text-[8px] font-mono text-amber-400 uppercase font-bold">Propose alternative dates</span>
                          <button onClick={() => setSuggestingForId(null)} className="text-slate-500 text-[10px]">✕</button>
                        </div>

                        <div className="space-y-2">
                          <div className="space-y-0.5">
                            <label className="text-[7px] text-slate-500 uppercase font-mono block">Proposed Date</label>
                            <input 
                              type="date"
                              required
                              value={alternativeDateInput}
                              onChange={(e) => setAlternativeDateInput(e.target.value)}
                              className="bg-slate-900 border border-slate-800 text-[10px] text-slate-100 p-1 rounded-lg w-full focus:outline-none"
                            />
                          </div>
                          
                          <div className="space-y-0.5">
                            <label className="text-[7px] text-slate-500 uppercase font-mono block">Message / Reason</label>
                            <input 
                              type="text"
                              value={alternativeNotesInput}
                              onChange={(e) => setAlternativeNotesInput(e.target.value)}
                              placeholder="e.g. Fully booked in other city. Suggesting Sunday..."
                              className="bg-slate-900 border border-slate-800 text-[10px] text-slate-100 p-1 rounded-lg w-full focus:outline-none placeholder-slate-600 font-sans"
                            />
                          </div>
                        </div>

                        <button
                          onClick={() => handleSuggestSubmit(booking.id)}
                          className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[8px] py-1.5 rounded-lg uppercase tracking-wider font-mono shadow"
                        >
                          Send Negotiation Offer
                        </button>
                      </div>
                    )}

                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-900">
                <FileText className="w-8 h-8 text-slate-700 mx-auto" />
                <p className="text-xs font-bold text-slate-400">No active client contracts</p>
                <p className="text-[9px] text-slate-600 max-w-[160px] mx-auto leading-normal font-sans">
                  Booking contracts requested by clients from streets will list here in real-time.
                </p>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CALENDAR AVAILABILITY & BLOCKED DATES */}
        {activeTab === 'AVAILABILITY' && (
          <div className="space-y-4">
            {/* Block date submission Form */}
            <form onSubmit={handleAddBlockDate} className="bg-slate-900 border border-slate-850 rounded-2xl p-3.5 space-y-3 font-sans">
              <span className="text-[8px] font-mono text-amber-500 block uppercase font-bold tracking-wider">
                Block Calendar Day
              </span>

              {blockError && (
                <p className="text-[9px] text-red-400 font-medium">{blockError}</p>
              )}

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-0.5">
                  <label className="text-[7px] text-slate-500 uppercase font-mono block">Lock Date</label>
                  <input 
                    type="date"
                    required
                    value={blockDateVal}
                    onChange={(e) => {
                      setBlockDateVal(e.target.value);
                      setBlockError(null);
                    }}
                    className="bg-slate-950 border border-slate-800 text-[10px] text-slate-100 p-1.5 rounded-lg w-full focus:outline-none"
                  />
                </div>

                <div className="space-y-0.5">
                  <label className="text-[7px] text-slate-500 uppercase font-mono block">Notes / Reason</label>
                  <input 
                    type="text"
                    value={blockReasonVal}
                    onChange={(e) => setBlockReasonVal(e.target.value)}
                    placeholder="e.g. Kovil Vizha / Personal Holiday"
                    className="bg-slate-950 border border-slate-800 text-[10px] text-slate-100 p-1.5 rounded-lg w-full focus:outline-none placeholder-slate-700"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[9px] py-1.5 rounded-lg uppercase tracking-wider font-mono shadow flex items-center justify-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Lock-Out Boundary</span>
              </button>
            </form>

            {/* List of currently blocked dates */}
            <div className="space-y-2">
              <span className="text-[8px] font-mono text-slate-500 uppercase block">Active Calendar Blocks ({myBlocked.length})</span>
              
              {myBlocked.length > 0 ? (
                myBlocked.map((block) => (
                  <div 
                    key={block.id}
                    className="bg-slate-900 border border-slate-900/60 p-3 rounded-xl flex items-center justify-between text-xs hover:border-slate-800 transition-all font-sans"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-red-400 font-mono block">{block.blocked_date}</span>
                      <span className="text-[9px] text-slate-500 font-medium">Locked: "{block.reason}"</span>
                    </div>

                    <button
                      onClick={() => handleUnblock(block.blocked_date)}
                      className="py-1 px-2.5 bg-slate-950 hover:bg-emerald-950/20 border border-slate-800 hover:border-emerald-500/20 text-emerald-400 hover:text-emerald-300 font-bold text-[8px] rounded uppercase tracking-wider font-mono transition-all flex items-center gap-0.5"
                    >
                      <Unlock className="w-3 h-3 text-emerald-400" />
                      <span>Unlock</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 bg-slate-900/30 rounded-xl border border-slate-900 text-[10px] text-slate-600 font-medium font-sans">
                  No blocked days. Your storefront is fully open for orders!
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: SELLER NEGOTIATIONS CHAT INBOX */}
        {activeTab === 'CHAT' && (
          <div className="space-y-3 font-sans">
            {/* Search Box */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search chat, customer email, or quote terms..."
                value={chatSearchQuery}
                onChange={(e) => setChatSearchQuery(e.target.value)}
                className="w-full bg-slate-900 border border-slate-850 text-slate-200 placeholder-slate-600 rounded-xl pl-8 pr-4 py-1.5 text-xs focus:outline-none focus:border-slate-700"
              />
              <Search className="w-3.5 h-3.5 text-slate-600 absolute left-2.5 top-2.5" />
            </div>

            {/* Archive Toggle Filter */}
            <div className="flex justify-between items-center text-[10px] font-mono">
              <span className="text-slate-500 uppercase">
                {showArchived ? 'Archived folder' : 'Active Negotiations'}
              </span>
              <button
                type="button"
                onClick={() => setShowArchived(!showArchived)}
                className="text-amber-500 hover:text-amber-400 flex items-center gap-1 transition-colors"
              >
                <Archive className="w-3.5 h-3.5" />
                {showArchived ? 'View Active Chats' : 'View Archived Folder'}
              </button>
            </div>

            {/* Seller conversations list */}
            <div className="space-y-2">
              {(() => {
                const filtered = chatStore.conversations.filter(c => {
                  const isSeller = c.seller_id === sellerId;
                  const isArch = showArchived ? c.is_archived_by_seller : !c.is_archived_by_seller;
                  
                  const query = chatSearchQuery.toLowerCase();
                  const matchesSearch = !query || 
                    c.customer_email.toLowerCase().includes(query) ||
                    (c.last_message_content && c.last_message_content.toLowerCase().includes(query));

                  return isSeller && isArch && matchesSearch;
                });

                if (filtered.length === 0) {
                  return (
                    <div className="text-center py-10 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-900">
                      <Inbox className="w-8 h-8 text-slate-700 mx-auto" />
                      <p className="text-xs font-bold text-slate-400 font-sans">No conversations found</p>
                      <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal font-sans">
                        You have no {showArchived ? 'archived' : 'active'} customer inquiries currently.
                      </p>
                    </div>
                  );
                }

                return filtered.map(conv => {
                  const hasUnread = conv.unread_seller_count > 0;
                  const isBlocked = conv.is_blocked_by_seller;

                  return (
                    <div
                      key={conv.id}
                      onClick={() => {
                        setSelectedConversationId(conv.id);
                        onAddLog('INFO', `Seller opening chat room: ${conv.customer_email}`);
                      }}
                      className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                        hasUnread 
                          ? 'bg-slate-900/95 border-amber-500/35 shadow-md shadow-amber-500/5' 
                          : 'bg-slate-900 border-slate-850 hover:border-slate-850'
                      }`}
                    >
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex justify-between items-baseline gap-2">
                          <h4 className="text-[11px] font-bold text-slate-200 truncate">{conv.customer_email}</h4>
                          {conv.last_message_time && (
                            <span className="text-[8px] font-mono text-slate-500 shrink-0">
                              {new Date(conv.last_message_time).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                            </span>
                          )}
                        </div>

                        <p className="text-[10px] text-slate-400 truncate font-sans">
                          {conv.last_message_sender_role === 'SELLER' && <span className="text-slate-500 font-mono">You: </span>}
                          {conv.last_message_content || 'No messages yet.'}
                        </p>

                        {conv.booking_id && (
                          <div className="inline-flex items-center gap-1 bg-slate-950 border border-slate-850 text-slate-500 font-mono text-[8px] px-1.5 py-0.5 rounded mt-1 uppercase">
                            Booking-Linked: {conv.booking_id}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {isBlocked && (
                          <span className="p-1 text-rose-400 bg-rose-950/20 border border-rose-900/30 rounded" title="Blocked / Muted">
                            <VolumeX className="w-3.5 h-3.5" />
                          </span>
                        )}

                        {hasUnread && (
                          <span className="w-4 h-4 bg-rose-500 text-white rounded-full font-mono font-bold text-[9px] flex items-center justify-center animate-pulse">
                            {conv.unread_seller_count}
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
        )}

        {/* TAB 4: SELLER ALERTS/NOTIFICATIONS */}
        {activeTab === 'NOTIFICATIONS' && (
          <div className="space-y-3 animate-fadeIn">
            <div className="flex justify-between items-center text-[10px] font-mono border-b border-slate-900 pb-2 mb-2">
              <span className="text-slate-400 uppercase">
                Inbox: {myNotifications.length} alerts ({unreadNotificationsCount} unread)
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    reviewStore.markAllAsRead(sellerEmail);
                    onAddLog('SUCCESS', 'All seller notifications marked as read.');
                  }}
                  className="text-amber-500 hover:text-amber-400 transition-colors"
                >
                  Mark All Read
                </button>
                <span className="text-slate-800">|</span>
                <button
                  onClick={() => {
                    reviewStore.clearNotifications(sellerEmail);
                    onAddLog('INFO', 'Cleared alerts list.');
                  }}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  Clear All
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {myNotifications.length > 0 ? (
                myNotifications.map((notif) => {
                  let icon = '🔔';
                  let iconBg = 'bg-amber-500/10 border-amber-500/20 text-amber-400';
                  if (notif.type === 'BOOKING_ACCEPTED') {
                    icon = '🤝';
                    iconBg = 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
                  } else if (notif.type === 'PAYMENT_RECEIVED') {
                    icon = '💰';
                    iconBg = 'bg-teal-500/10 border-teal-500/20 text-teal-400';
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
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                  <BellOff className="w-8 h-8 text-slate-700 mx-auto" />
                  <p className="text-xs font-bold text-slate-400">All quiet</p>
                  <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal font-sans">
                    You have no active seller notifications. New gig requests, customer payments, and review alerts appear here.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: SELLER REVIEWS & REPLY ACTIONS */}
        {activeTab === 'REVIEWS' && (
          <div className="space-y-4 animate-fadeIn">
            {/* Reviews Summary Card */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-950 p-4 rounded-2xl border border-slate-850 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-black uppercase font-mono text-slate-300">Ratings Portfolio</h4>
                <p className="text-[9px] text-slate-500">Verified cultural handshake reviews.</p>
              </div>
              <div className="text-right">
                <span className="text-2xl font-black text-amber-400 font-mono">
                  {(myReviews.reduce((sum, r) => sum + r.rating, 0) / (myReviews.length || 1)).toFixed(1)}
                </span>
                <span className="text-[10px] text-slate-500 font-mono block">★ out of {myReviews.length} reviews</span>
              </div>
            </div>

            {/* Reviews List */}
            <div className="space-y-3">
              {myReviews.length > 0 ? (
                myReviews.map((rev) => {
                  const isReplying = isReplyingTo === rev.id;
                  const currentReplyVal = replyText[rev.id] || '';

                  return (
                    <div
                      key={rev.id}
                      className="bg-slate-900 border border-slate-850 rounded-2xl p-4.5 space-y-3 hover:border-slate-800 transition-colors"
                    >
                      {/* Customer info and stars */}
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] font-bold text-slate-200 block">{rev.customer_name}</span>
                          <span className="text-[8px] font-mono text-slate-500 uppercase">Contract: {rev.booking_id}</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="flex gap-0.5">
                            {'★'.repeat(rev.rating)}
                            {'☆'.repeat(5 - rev.rating)}
                          </div>
                          <span className="text-[7px] font-mono text-slate-600">
                            {new Date(rev.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' })}
                          </span>
                        </div>
                      </div>

                      {/* Content */}
                      <p className="text-[10px] leading-relaxed text-slate-300 font-sans">
                        {rev.content}
                      </p>

                      {/* Photo Attachments */}
                      {rev.photo_urls && rev.photo_urls.length > 0 && (
                        <div className="flex gap-2 pb-1 overflow-x-auto scrollbar-none">
                          {rev.photo_urls.map((photoUrl, index) => (
                            <img
                              key={index}
                              src={photoUrl}
                              referrerPolicy="no-referrer"
                              className="w-16 h-16 rounded-xl object-cover border border-slate-800 cursor-pointer hover:opacity-80 transition-opacity"
                              alt="Attached event photo"
                            />
                          ))}
                        </div>
                      )}

                      {/* Seller Reply display or form */}
                      {rev.seller_reply ? (
                        <div className="bg-slate-950 border border-amber-500/10 p-3 rounded-xl space-y-1">
                          <div className="flex justify-between items-baseline">
                            <span className="text-[8px] font-black text-amber-500 uppercase font-mono">Your Official Reply</span>
                            <span className="text-[7px] font-mono text-slate-600">
                              {rev.seller_reply_at ? new Date(rev.seller_reply_at).toLocaleDateString() : ''}
                            </span>
                          </div>
                          <p className="text-[9px] italic text-slate-400 font-sans leading-normal">
                            "{rev.seller_reply}"
                          </p>
                        </div>
                      ) : (
                        <div className="pt-1.5 border-t border-slate-850/40">
                          {isReplying ? (
                            <div className="space-y-2 animate-fadeIn">
                              <textarea
                                rows={2}
                                value={currentReplyVal}
                                onChange={(e) => setReplyText(p => ({ ...p, [rev.id]: e.target.value }))}
                                placeholder="Thank your client or respond to their feedback with cultural grace..."
                                className="w-full bg-slate-950 border border-slate-850 rounded-xl p-2.5 text-slate-200 placeholder-slate-700 text-[10px] focus:outline-none focus:border-amber-500"
                              />
                              <div className="flex gap-2 justify-end">
                                <button
                                  onClick={() => setIsReplyingTo(null)}
                                  className="px-2.5 py-1 bg-slate-950 border border-slate-850 hover:bg-slate-900 rounded font-mono text-[9px] font-bold text-slate-400 transition-colors"
                                >
                                  Cancel
                                </button>
                                <button
                                  onClick={() => {
                                    if (!currentReplyVal.trim()) return;
                                    reviewStore.replyToReview(rev.id, currentReplyVal, onAddLog);
                                    setIsReplyingTo(null);
                                    onAddLog('SUCCESS', `Replied officially to customer ${rev.customer_name}'s review.`);
                                  }}
                                  className="px-3 py-1 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded font-mono text-[9px] font-black uppercase transition-all"
                                >
                                  Publish Reply
                                </button>
                              </div>
                            </div>
                          ) : (
                            <button
                              onClick={() => setIsReplyingTo(rev.id)}
                              className="px-3 py-1 bg-slate-950 hover:bg-slate-900 border border-slate-800 text-amber-500 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono transition-colors"
                            >
                              ✍️ Reply officially
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-12 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                  <Star className="w-8 h-8 text-slate-700 mx-auto" />
                  <p className="text-xs font-bold text-slate-400">No reviews yet</p>
                  <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal font-sans">
                    Reviews from completed contracts are automatically verified and listed here. Keep delivering quality service to attract stars!
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 6: ARTIST WALLET & PAYOUTS LEDGER */}
        {activeTab === 'WALLET' && (
          <div className="space-y-3 animate-fadeIn">
            {(() => {
              const wallet = paymentStore.getWallet(sellerEmail || 'shop@giggl.com', 'SELLER');
              const sellerLedger = paymentStore.ledger.filter(tx => 
                tx.sender_email.toLowerCase() === (sellerEmail || 'shop@giggl.com').toLowerCase() ||
                tx.recipient_email.toLowerCase() === (sellerEmail || 'shop@giggl.com').toLowerCase()
              );

              return (
                <div className="space-y-3">
                  {/* Ledger summary card */}
                  <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950/20 font-sans">
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                      <Landmark className="w-24 h-24 text-amber-500" />
                    </div>
                    
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-[8px] font-mono font-bold tracking-widest text-slate-500 uppercase">Giggl Artist Wallet & Escrow</span>
                      <span className="text-[7px] font-mono bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded border border-amber-500/20">Guaranteed Clearing Vault</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-2">
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-slate-400 block uppercase">Withdrawable Balance (Earnings)</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black font-sans text-emerald-400 font-bold">₹{wallet.balance.toLocaleString('en-IN')}</span>
                          <span className="text-[8px] font-mono text-slate-500 uppercase">INR</span>
                        </div>
                        <p className="text-[8px] text-slate-500 font-sans">Available for immediate wire transfer settlement.</p>
                      </div>

                      <div className="space-y-1 border-l border-slate-800/80 pl-4">
                        <span className="text-[8px] font-mono text-slate-400 block uppercase">In Escrow (Pending Delivery)</span>
                        <div className="flex items-baseline gap-1">
                          <span className="text-xl font-black font-sans text-amber-500 font-bold">₹{wallet.escrow_held.toLocaleString('en-IN')}</span>
                          <span className="text-[8px] font-mono text-slate-500 uppercase">INR</span>
                        </div>
                        <p className="text-[8px] text-slate-500 font-sans">Locked securely in clearing. Released once contract completes.</p>
                      </div>
                    </div>

                    {/* Withdrawal Button */}
                    {wallet.balance > 0 && (
                      <div className="mt-4 border-t border-slate-800/80 pt-3 flex justify-between items-center">
                        <div className="text-[8px] text-slate-400 font-sans">
                          Registered Bank: <span className="font-mono text-slate-200">HDFC BANK (IFSC: HDFC0001211)</span>
                        </div>
                        <button
                          onClick={() => {
                            const bal = wallet.balance;
                            onAddLog('INFO', `Requesting immediate wire transfer payout of ₹${bal.toLocaleString()} to registered bank details...`);
                            
                            // Call withdraw
                            const successObj = paymentStore.withdrawSellerFunds(
                              sellerEmail || 'shop@giggl.com',
                              bal,
                              { accountNum: '50100293104921', ifsc: 'HDFC0001211' },
                              onAddLog
                            );
                            if (successObj.success) {
                              alert(`Payout request submitted! ₹${bal.toLocaleString()} is being cleared via NEFT/IMPS. Payout transaction logged.`);
                            } else {
                              alert(`Payout failed: ${successObj.error}`);
                            }
                          }}
                          className="py-1.5 px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-[8px] uppercase tracking-wider rounded-xl transition-all shadow-md shadow-emerald-500/10 flex items-center gap-1"
                        >
                          <Landmark className="w-3 h-3" />
                          <span>Request NEFT Wire Payout</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Ledger history heading */}
                  <div className="flex justify-between items-center text-[10px] font-mono border-b border-slate-900 pb-1.5 pt-1">
                    <span className="text-slate-400 uppercase font-bold">Artist Clearing Ledger</span>
                    <span className="text-slate-600 uppercase font-bold text-[8px]">{sellerLedger.length} Records found</span>
                  </div>

                  {/* Transaction cards list */}
                  <div className="space-y-2">
                    {sellerLedger.length > 0 ? (
                      sellerLedger.map((tx) => {
                        let txSign = '';
                        let txColor = 'text-slate-300';
                        let typeLabel: string = tx.type;

                        if (tx.type === 'ADVANCE_DEPOSIT') {
                          txSign = '+';
                          txColor = 'text-amber-500';
                          typeLabel = 'Escrow Deposit Held';
                        } else if (tx.type === 'ESCROW_RELEASE') {
                          txSign = '+';
                          txColor = 'text-emerald-400';
                          typeLabel = 'Gig Completed & Cleared';
                        } else if (tx.type === 'WALLET_WITHDRAWAL') {
                          txSign = '-';
                          txColor = 'text-rose-400';
                          typeLabel = 'Bank Wire Payout';
                        } else if (tx.type === 'CUSTOMER_REFUND') {
                          txSign = '-';
                          txColor = 'text-rose-500';
                          typeLabel = 'Cancellation Reversal';
                        } else if (tx.type === 'PLATFORM_COMMISSION') {
                          txSign = '-';
                          txColor = 'text-slate-500';
                          typeLabel = 'Giggl Escrow Platform Fee';
                        }

                        return (
                          <div key={tx.id} className="bg-slate-900 border border-slate-850 p-3 rounded-2xl flex justify-between items-center text-xs">
                            <div className="space-y-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[7px] font-mono text-slate-500">ID: {tx.id}</span>
                                <span className="text-[7px] font-mono px-1.5 py-0.2 bg-slate-950 text-slate-400 border border-slate-800 rounded">{tx.booking_id}</span>
                              </div>
                              <span className="font-bold text-slate-200 block text-[10px] uppercase font-sans truncate">{typeLabel}</span>
                              <p className="text-[9px] text-slate-500 font-sans">{tx.notes}</p>
                              <span className="text-[8px] text-slate-600 block font-mono">{new Date(tx.created_at).toLocaleString()}</span>
                            </div>

                            <div className="text-right space-y-1 shrink-0 pl-3">
                              <span className={`text-xs font-black font-mono block ${txColor}`}>
                                {txSign}₹{tx.amount.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-10 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                        <Receipt className="w-8 h-8 text-slate-700 mx-auto" />
                        <p className="text-xs font-bold text-slate-400">No transactions recorded</p>
                        <p className="text-[10px] text-slate-600 max-w-[180px] mx-auto leading-normal">
                          When clients deposit advance fees into escrow or you complete contract requirements, your ledger prints instantly in real-time.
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

      {/* FOOTER METRICS AND SECURITY */}
      <div className="mt-6 text-center text-[8px] text-slate-600 font-mono flex items-center justify-center gap-1 border-t border-slate-900 pt-3 uppercase">
        <ShieldAlert className="w-3.5 h-3.5 text-slate-700" />
        <span>Supabase Sync Service Enabled</span>
      </div>

    </div>
  );

  // Helper
  function setNewBlockedDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    setAlternativeDateInput(tomorrow.toISOString().split('T')[0]);
  }
}
