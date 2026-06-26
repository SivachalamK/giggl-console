/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Image, 
  FileText, 
  Mic, 
  Square, 
  Play, 
  Pause, 
  ArrowLeft, 
  MoreVertical, 
  ShieldAlert, 
  Archive, 
  BookOpen, 
  Sparkles, 
  Eye, 
  CheckCheck, 
  Check, 
  Volume2, 
  UserX, 
  UserCheck, 
  FileCheck,
  Download,
  AlertCircle
} from 'lucide-react';
import { useChatStore } from '../data/chatStore';
import { useBookingStore } from '../data/bookingStore';
import { useDiscoveryStore } from '../data/discoveryStore';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessageRecord, ConversationRecord, MessageType } from '../types';

interface ChatRoomProps {
  conversationId: string;
  currentUserEmail: string;
  currentUserRole: 'CUSTOMER' | 'SELLER';
  onBack: () => void;
  onAddLog: (type: string, msg: string) => void;
}

export default function ChatRoom({
  conversationId,
  currentUserEmail,
  currentUserRole,
  onBack,
  onAddLog
}: ChatRoomProps) {
  const store = useChatStore();
  const bookingStore = useBookingStore();
  const discoveryStore = useDiscoveryStore();

  const conversation = store.conversations.find(c => c.id === conversationId);
  const messages = store.messages.filter(m => m.conversation_id === conversationId);

  const [inputMessage, setInputMessage] = useState('');
  const [showMenu, setShowMenu] = useState(false);
  
  // Voice Recording Simulation State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const recordingTimerRef = useRef<any>(null);

  // Playing Voice Notes States
  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [voicePlaybackProgress, setVoicePlaybackProgress] = useState(0);
  const voiceProgressRef = useRef<any>(null);

  // Reporting & Modals
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportReason, setReportReason] = useState('');
  const [reportDetails, setReportDetails] = useState('');

  // Attachment Previews
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);

  // Auto scroll to bottom
  const messageEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Mark messages as read upon entering
    store.markAsRead(conversationId, currentUserRole);
    messageEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationId, messages.length, currentUserRole]);

  // Handle typing simulation
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputMessage(e.target.value);
    
    // Toggle customer typing state
    store.setTyping(conversationId, currentUserRole, true);
    
    // Clear existing timeout
    if (store.typingTimeoutId) {
      clearTimeout(store.typingTimeoutId);
    }
    
    const timeout = setTimeout(() => {
      store.setTyping(conversationId, currentUserRole, false);
    }, 1500);

    // Store in global state (using useChatStore.setState or a custom setter)
    useChatStore.setState({ typingTimeoutId: timeout });
  };

  const handleSendText = () => {
    if (!inputMessage.trim()) return;
    store.sendMessage(
      conversationId,
      currentUserEmail,
      currentUserRole,
      inputMessage.trim(),
      'TEXT',
      undefined,
      undefined,
      undefined,
      onAddLog
    );
    setInputMessage('');
    store.setTyping(conversationId, currentUserRole, false);
  };

  // Simulate picking an image to send
  const handleSendImage = (presetUrl: string, name: string) => {
    store.sendMessage(
      conversationId,
      currentUserEmail,
      currentUserRole,
      `Shared a photo: ${name}`,
      'IMAGE',
      presetUrl,
      name,
      undefined,
      onAddLog
    );
    setShowAttachmentMenu(false);
  };

  // Simulate picking a document
  const handleSendDoc = (presetUrl: string, name: string) => {
    store.sendMessage(
      conversationId,
      currentUserEmail,
      currentUserRole,
      `Shared a document: ${name}`,
      'DOCUMENT',
      presetUrl,
      name,
      undefined,
      onAddLog
    );
    setShowAttachmentMenu(false);
  };

  // Voice message simulation
  const startRecording = () => {
    setIsRecording(true);
    setRecordingSeconds(0);
    recordingTimerRef.current = setInterval(() => {
      setRecordingSeconds(prev => prev + 1);
    }, 1000);
    onAddLog('INFO', 'Voice recorder initialized. Capturing microphone stream simulation...');
  };

  const stopAndSendVoice = () => {
    clearInterval(recordingTimerRef.current);
    setIsRecording(false);
    
    const duration = recordingSeconds || 5; // fallback to 5 seconds if clicked immediately
    const voiceId = `voice_mock_${Date.now()}.mp3`;
    
    store.sendMessage(
      conversationId,
      currentUserEmail,
      currentUserRole,
      'Voice Note',
      'VOICE',
      '#voice-stream',
      voiceId,
      duration,
      onAddLog
    );
    onAddLog('SUCCESS', `Voice message uploaded to storage (chat-voice/${voiceId}) and broadcasted.`);
    setRecordingSeconds(0);
  };

  const cancelRecording = () => {
    clearInterval(recordingTimerRef.current);
    setIsRecording(false);
    setRecordingSeconds(0);
    onAddLog('WARNING', 'Voice recording cancelled by user.');
  };

  // Play voice note progress simulator
  const handlePlayVoice = (msgId: string, duration: number) => {
    if (playingVoiceId === msgId) {
      // Pause
      setPlayingVoiceId(null);
      clearInterval(voiceProgressRef.current);
    } else {
      // Play
      setPlayingVoiceId(msgId);
      setVoicePlaybackProgress(0);
      
      const intervalTime = 100; // ms
      const steps = (duration * 1000) / intervalTime;
      let currentStep = 0;
      
      clearInterval(voiceProgressRef.current);
      voiceProgressRef.current = setInterval(() => {
        currentStep++;
        const percent = Math.min((currentStep / steps) * 100, 100);
        setVoicePlaybackProgress(percent);
        
        if (percent >= 100) {
          clearInterval(voiceProgressRef.current);
          setPlayingVoiceId(null);
          setVoicePlaybackProgress(0);
        }
      }, intervalTime);
    }
  };

  const handleReportSubmit = () => {
    if (!reportReason || !reportDetails) return;
    
    const reportedEmail = currentUserRole === 'CUSTOMER' 
      ? 'seller_professional_partner@giggl.tn' 
      : (conversation?.customer_email || 'customer@giggl.tn');

    store.reportUser(
      currentUserEmail,
      currentUserRole,
      reportedEmail,
      reportReason,
      reportDetails,
      conversationId,
      onAddLog
    );
    
    setShowReportModal(false);
    setReportReason('');
    setReportDetails('');
  };

  if (!conversation) {
    return (
      <div className="flex-1 bg-slate-950 p-6 flex flex-col items-center justify-center">
        <AlertCircle className="text-rose-500 w-12 h-12 mb-2" />
        <h3 className="text-slate-200 font-bold font-mono text-sm uppercase">Conversation Not Found</h3>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 rounded text-xs">
          Go Back
        </button>
      </div>
    );
  }

  // Find linked booking if any
  const linkedBooking = conversation.booking_id 
    ? bookingStore.bookings.find(b => b.id === conversation.booking_id)
    : null;

  // AI suggestions provider based on last message
  const lastIncomingMsg = messages.filter(m => m.sender_role !== currentUserRole).slice(-1)[0];
  const aiSuggestions = store.getAISuggestions(lastIncomingMsg?.content || '');

  // Static Preset images/docs for rich simulation
  const dummyImages = [
    { name: 'Stage Decor Proposal.jpg', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=400' },
    { name: 'Sound Rig Setup.png', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=400' },
    { name: 'Catering Buffet Layout.jpg', url: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80&w=400' },
  ];

  const dummyDocs = [
    { name: 'Quotation_Ledger_Final.pdf', url: '#pdf-doc' },
    { name: 'Venue_Acoustic_Audit.pdf', url: '#acoustics' },
    { name: 'TamilNadu_Event_Guidelines.pdf', url: '#legal' },
  ];

  const isBlocked = currentUserRole === 'CUSTOMER' ? conversation.is_blocked_by_customer : conversation.is_blocked_by_seller;
  const otherBlocked = currentUserRole === 'CUSTOMER' ? conversation.is_blocked_by_seller : conversation.is_blocked_by_customer;

  return (
    <div className="flex-1 bg-slate-950 flex flex-col h-full overflow-hidden relative border border-slate-900 rounded-2xl">
      {/* 1. TOP HEADER */}
      <div className="bg-slate-900 border-b border-slate-800 px-4 py-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          <button 
            id="chat-back-button"
            onClick={onBack}
            className="p-1 text-slate-400 hover:text-slate-100 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div>
            <h4 className="text-xs font-bold text-slate-100 font-sans tracking-tight">
              {currentUserRole === 'CUSTOMER' ? conversation.seller_business_name : conversation.customer_name}
            </h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`w-1.5 h-1.5 rounded-full ${otherBlocked ? 'bg-rose-500' : 'bg-emerald-500'} animate-pulse`} />
              <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">
                {otherBlocked ? 'Blocked' : 'Live Realtime'}
              </span>
            </div>
          </div>
        </div>

        {/* Action Menu */}
        <div className="relative">
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded transition-colors"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-1 w-48 bg-slate-900 border border-slate-800 rounded-lg shadow-xl py-1 z-50 text-xs">
              <button
                onClick={() => {
                  store.archiveConversation(conversationId, currentUserRole);
                  onAddLog('INFO', 'Moved conversation to Archive.');
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-slate-400 hover:text-slate-200 hover:bg-slate-850 flex items-center gap-2"
              >
                <Archive className="w-3.5 h-3.5" />
                Archive Conversation
              </button>

              <button
                onClick={() => {
                  store.toggleBlockConversation(conversationId, currentUserRole);
                  onAddLog('INFO', isBlocked ? 'Unblocked/unmuted user.' : 'Muted & blocked user communication.');
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-rose-400 hover:text-rose-300 hover:bg-rose-950/10 flex items-center gap-2 border-t border-slate-850"
              >
                <UserX className="w-3.5 h-3.5" />
                {isBlocked ? 'Unblock User' : 'Mute & Block User'}
              </button>

              <button
                onClick={() => {
                  setShowReportModal(true);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-amber-400 hover:text-amber-300 hover:bg-amber-950/10 flex items-center gap-2"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Report & Flag User
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 2. BOOKING CONTEXT HEADER (LINKED CONVERSATIONS) */}
      {linkedBooking && (
        <div className="bg-slate-900/80 border-b border-slate-800/60 px-4 py-2 flex items-center justify-between text-[11px] gap-2">
          <div className="flex items-center gap-2">
            <BookOpen className="w-3.5 h-3.5 text-amber-500" />
            <div>
              <span className="text-slate-300 font-semibold">{linkedBooking.package_name}</span>
              <span className="text-slate-500 mx-1.5">•</span>
              <span className="text-slate-400 font-mono text-[10px]">{linkedBooking.event_date} ({linkedBooking.event_time})</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-mono font-bold text-[10px]">{linkedBooking.price}</span>
            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase tracking-wider font-mono ${
              linkedBooking.status === 'ACCEPTED' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/30' :
              linkedBooking.status === 'PENDING' ? 'bg-amber-950/40 text-amber-400 border border-amber-800/30' :
              'bg-slate-900 text-slate-400 border border-slate-800'
            }`}>
              {linkedBooking.status}
            </span>
          </div>
        </div>
      )}

      {/* 3. MESSAGES SCROLL AREA */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-none bg-slate-950/40">
        {messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-500">
            <ShieldAlert className="w-8 h-8 text-slate-700 mb-2 animate-bounce" />
            <p className="text-[11px] font-mono uppercase tracking-wider max-w-xs">
              Secure SUPABASE end-to-end messaging active. Send a message to initiate local websocket handshake.
            </p>
          </div>
        ) : (
          messages.map((msg, index) => {
            const isMe = msg.sender_role === currentUserRole;
            return (
              <div 
                key={msg.id} 
                className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
              >
                {/* Message Body Bubble */}
                <div className={`max-w-[85%] rounded-2xl px-3 py-2 text-xs relative ${
                  isMe 
                    ? 'bg-slate-900 border border-slate-800 text-slate-100 rounded-tr-none' 
                    : 'bg-slate-900/40 border border-slate-850 text-slate-300 rounded-tl-none'
                }`}>
                  
                  {/* TEXT MESSAGE */}
                  {msg.message_type === 'TEXT' && (
                    <p className="leading-relaxed break-words">{msg.content}</p>
                  )}

                  {/* IMAGE MESSAGE */}
                  {msg.message_type === 'IMAGE' && (
                    <div className="space-y-1.5 max-w-[240px]">
                      <img 
                        src={msg.file_url} 
                        alt={msg.file_name} 
                        className="rounded-lg border border-slate-850 object-cover w-full max-h-40"
                        referrerPolicy="no-referrer"
                      />
                      <span className="text-[9px] text-slate-500 font-mono block truncate flex items-center gap-1">
                        <Image className="w-2.5 h-2.5 text-sky-400" />
                        {msg.file_name}
                      </span>
                    </div>
                  )}

                  {/* DOCUMENT MESSAGE */}
                  {msg.message_type === 'DOCUMENT' && (
                    <div className="bg-slate-950 p-2 rounded-lg border border-slate-850 flex items-center gap-2 max-w-[240px]">
                      <div className="p-1.5 bg-rose-950/30 text-rose-400 rounded">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-mono text-slate-200 truncate leading-tight">{msg.file_name}</p>
                        <span className="text-[8px] text-slate-500 uppercase tracking-wider font-mono">SUPABASE BUCKET</span>
                      </div>
                      <button 
                        onClick={() => onAddLog('SUCCESS', `Downloading file simulation: ${msg.file_name}`)}
                        className="p-1 text-slate-400 hover:text-slate-200"
                        title="Download Document"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  {/* VOICE MESSAGE */}
                  {msg.message_type === 'VOICE' && (
                    <div className="flex items-center gap-3 py-1 px-1.5 max-w-[240px]">
                      <button
                        onClick={() => handlePlayVoice(msg.id, msg.duration || 5)}
                        className={`p-2 rounded-full flex items-center justify-center ${
                          playingVoiceId === msg.id 
                            ? 'bg-amber-500/20 text-amber-400' 
                            : 'bg-slate-800 text-slate-300 hover:text-slate-100'
                        }`}
                      >
                        {playingVoiceId === msg.id ? (
                          <Pause className="w-3.5 h-3.5" />
                        ) : (
                          <Play className="w-3.5 h-3.5 fill-current" />
                        )}
                      </button>

                      <div className="flex-1">
                        <div className="h-4 flex items-center gap-0.5 w-28 relative">
                          {/* Animated fake soundwaves */}
                          {[1,2,3,4,5,6,7,8,9,10,11,12].map((wave) => {
                            const isPlaying = playingVoiceId === msg.id;
                            const h = isPlaying 
                              ? Math.sin(wave + voicePlaybackProgress/10) * 8 + 10 
                              : 4 + (wave % 3) * 3;
                            return (
                              <div 
                                key={wave} 
                                style={{ height: `${h}px` }}
                                className={`w-0.5 rounded-full transition-all duration-150 ${
                                  isPlaying ? 'bg-amber-400' : 'bg-slate-600'
                                }`}
                              />
                            );
                          })}
                        </div>
                        <div className="flex justify-between items-center mt-1 text-[8px] font-mono text-slate-500">
                          <span>{playingVoiceId === msg.id ? `Playing ${Math.round(voicePlaybackProgress)}%` : 'Voice Note'}</span>
                          <span>{msg.duration}s</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Footer metadata: time + read state */}
                  <div className="flex items-center justify-end gap-1.5 mt-1 text-[8px] text-slate-500 font-mono">
                    <span>{new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    {isMe && (
                      msg.is_read ? (
                        <CheckCheck className="w-3 h-3 text-sky-400" />
                      ) : (
                        <Check className="w-3 h-3 text-slate-600" />
                      )
                    )}
                  </div>

                </div>
              </div>
            );
          })
        )}

        {/* Dynamic Typing Indicator */}
        <AnimatePresence>
          {((currentUserRole === 'CUSTOMER' && conversation.seller_typing) ||
            (currentUserRole === 'SELLER' && conversation.customer_typing)) && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="flex items-center gap-1.5 text-slate-500 text-[10px] font-mono ml-2 py-1"
            >
              <div className="flex gap-0.5">
                <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1 h-1 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span>
                {currentUserRole === 'CUSTOMER' ? conversation.seller_business_name : 'Customer'} is typing...
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={messageEndRef} />
      </div>

      {/* 4. AI QUICK SUGGESTIONS SECTION */}
      {!isBlocked && (
        <div className="bg-slate-950 border-t border-slate-900/80 px-4 py-2 space-y-1.5">
          <div className="flex items-center gap-1 text-[9px] font-bold text-amber-500 uppercase tracking-wider font-mono">
            <Sparkles className="w-3 h-3 animate-spin text-amber-500" />
            AI Chat Assistance
          </div>
          <div className="flex flex-wrap gap-1.5 overflow-x-auto scrollbar-none py-0.5">
            {aiSuggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setInputMessage(suggestion);
                  onAddLog('INFO', `Applied AI smart response suggestion: "${suggestion}"`);
                }}
                className="text-[10px] px-2.5 py-1 bg-slate-900 hover:bg-slate-850 hover:border-slate-700 border border-slate-800 text-slate-300 rounded-full text-left max-w-xs truncate transition-all cursor-pointer font-sans"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 5. ATTACHMENTS PICKER OVERLAY PANEL */}
      {showAttachmentMenu && (
        <div className="absolute bottom-16 left-4 right-4 bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-2xl z-20 text-xs">
          <div className="flex justify-between items-center border-b border-slate-850 pb-2 mb-3">
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">Share Assets (Supabase Storage Simulation)</span>
            <button 
              onClick={() => setShowAttachmentMenu(false)}
              className="text-slate-500 hover:text-slate-300 text-[10px] uppercase font-mono"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Column 1: Images */}
            <div className="space-y-1.5">
              <h5 className="text-[9px] font-bold font-mono text-slate-500 uppercase flex items-center gap-1">
                <Image className="w-3 h-3 text-sky-400" /> Upload Images
              </h5>
              <div className="space-y-1">
                {dummyImages.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendImage(img.url, img.name)}
                    className="w-full text-left p-1.5 bg-slate-950 border border-slate-850 rounded hover:border-sky-500/20 text-slate-300 hover:text-slate-100 flex items-center gap-1.5 text-[10px] truncate"
                  >
                    <div className="w-6 h-6 rounded bg-slate-900 border border-slate-800 overflow-hidden shrink-0">
                      <img src={img.url} alt="" className="object-cover w-full h-full" referrerPolicy="no-referrer" />
                    </div>
                    <span className="truncate">{img.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Column 2: Documents */}
            <div className="space-y-1.5">
              <h5 className="text-[9px] font-bold font-mono text-slate-500 uppercase flex items-center gap-1">
                <FileText className="w-3 h-3 text-rose-400" /> Share Event Docs
              </h5>
              <div className="space-y-1">
                {dummyDocs.map((doc, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendDoc(doc.url, doc.name)}
                    className="w-full text-left p-1.5 bg-slate-950 border border-slate-850 rounded hover:border-rose-500/20 text-slate-300 hover:text-slate-100 flex items-center gap-1.5 text-[10px]"
                  >
                    <FileCheck className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                    <span className="truncate">{doc.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 6. INPUT CONTROL BAR */}
      <div className="bg-slate-900 border-t border-slate-800 px-4 py-3 flex items-center gap-2">
        {isBlocked ? (
          <div className="flex-1 bg-slate-950/50 p-2 rounded-lg border border-rose-950/20 text-center text-rose-400 text-[10px] font-mono uppercase tracking-wider">
            This conversation is muted or blocked. You cannot send messages.
          </div>
        ) : isRecording ? (
          /* Voice message recording display */
          <div className="flex-1 bg-slate-950/80 rounded-full px-4 py-2 border border-rose-500/20 flex items-center justify-between text-xs font-mono">
            <div className="flex items-center gap-2 text-rose-400">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping shrink-0" />
              <span>RECORDING VOICE ({recordingSeconds}s)</span>
            </div>
            
            {/* Animated mic sound bars */}
            <div className="flex gap-0.5 h-3 items-center">
              {[1,2,3,4,5,6].map((bar) => (
                <div 
                  key={bar} 
                  className="w-0.5 bg-rose-500 rounded-full animate-pulse" 
                  style={{ height: `${Math.random() * 8 + 4}px`, animationDelay: `${bar * 100}ms` }} 
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button 
                onClick={cancelRecording}
                className="px-2.5 py-1 text-slate-400 hover:text-slate-200 uppercase text-[9px] font-bold"
              >
                Cancel
              </button>
              <button 
                onClick={stopAndSendVoice}
                className="px-3 py-1 bg-rose-500 text-slate-950 hover:bg-rose-400 uppercase text-[9px] font-bold rounded-full flex items-center gap-1"
              >
                <Square className="w-2.5 h-2.5 fill-current" /> Send
              </button>
            </div>
          </div>
        ) : (
          /* Normal messaging controls */
          <>
            <button
              onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
              className={`p-2 rounded-full border transition-all ${
                showAttachmentMenu 
                  ? 'bg-slate-800 border-slate-700 text-sky-400' 
                  : 'bg-slate-950 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-800'
              }`}
              title="Share Attachments"
            >
              <Image className="w-4 h-4" />
            </button>

            <button
              onClick={startRecording}
              className="p-2 rounded-full bg-slate-950 border border-slate-850 text-slate-400 hover:text-rose-400 hover:border-rose-950 transition-colors"
              title="Record Voice"
            >
              <Mic className="w-4 h-4" />
            </button>

            <div className="flex-1 relative">
              <input
                type="text"
                value={inputMessage}
                onChange={handleInputChange}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendText();
                }}
                placeholder="Type your message, query or terms..."
                className="w-full bg-slate-950 border border-slate-850 text-slate-200 placeholder-slate-600 rounded-full pl-4 pr-10 py-2 text-xs focus:outline-none focus:border-slate-700 font-sans"
              />
              <button
                onClick={handleSendText}
                className="absolute right-1.5 top-1.5 p-1 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-emerald-400 rounded-full transition-all"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* 7. REPORT & FLAG USER MODAL */}
      <AnimatePresence>
        {showReportModal && (
          <div className="absolute inset-0 bg-slate-950/90 flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 max-w-sm w-full space-y-4"
            >
              <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
                <ShieldAlert className="w-5 h-5 text-amber-500" />
                <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider font-mono">Report Communication Violations</h4>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Reason for Report</label>
                  <select 
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 text-slate-300 rounded p-2 focus:outline-none"
                  >
                    <option value="">Select Reason...</option>
                    <option value="HATE_SPEECH">Abusive Language / Hate Speech</option>
                    <option value="OFF_PLATFORM_PAYMENT">Attempting Off-platform Payout requests</option>
                    <option value="SPAM_SCAM">Spam or Suspicious business claims</option>
                    <option value="OTHER">Other Professional misconduct</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">Details & Context</label>
                  <textarea
                    rows={3}
                    value={reportDetails}
                    onChange={(e) => setReportDetails(e.target.value)}
                    placeholder="Provide specific message details or payment ledger misconduct context..."
                    className="w-full bg-slate-950 border border-slate-800 text-slate-300 placeholder-slate-600 rounded p-2 focus:outline-none font-sans"
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-2 text-xs">
                <button 
                  onClick={() => setShowReportModal(false)}
                  className="px-3 py-1.5 border border-slate-800 hover:border-slate-750 text-slate-400 hover:text-slate-200 rounded uppercase font-mono text-[10px] tracking-wider"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleReportSubmit}
                  disabled={!reportReason || !reportDetails}
                  className="px-4 py-1.5 bg-rose-600 hover:bg-rose-500 disabled:opacity-50 text-white rounded uppercase font-mono text-[10px] tracking-wider font-bold"
                >
                  Submit Report
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
