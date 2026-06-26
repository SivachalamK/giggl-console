/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from 'zustand';
import { 
  ChatMessageRecord, 
  ConversationRecord, 
  UserReportRecord, 
  MessageType,
  SellerRecord
} from '../types';

/* ============================================================================
   SUPABASE POSTGRESQL SCHEMA (SQL Blueprint for Module 8)
   ============================================================================

   -- 1. Conversations Table
   CREATE TABLE conversations (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
       customer_email TEXT NOT NULL,
       customer_name TEXT NOT NULL,
       seller_id TEXT NOT NULL,
       seller_business_name TEXT NOT NULL,
       is_archived_by_customer BOOLEAN NOT NULL DEFAULT false,
       is_archived_by_seller BOOLEAN NOT NULL DEFAULT false,
       is_blocked_by_customer BOOLEAN NOT NULL DEFAULT false,
       is_blocked_by_seller BOOLEAN NOT NULL DEFAULT false,
       customer_typing BOOLEAN NOT NULL DEFAULT false,
       seller_typing BOOLEAN NOT NULL DEFAULT false,
       last_message_content TEXT,
       last_message_time TIMESTAMP WITH TIME ZONE,
       last_message_sender_role TEXT CHECK (last_message_sender_role IN ('CUSTOMER', 'SELLER')),
       unread_customer_count INTEGER NOT NULL DEFAULT 0,
       unread_seller_count INTEGER NOT NULL DEFAULT 0,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
   );

   -- 2. Messages Table
   CREATE TABLE chat_messages (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       conversation_id UUID REFERENCES conversations(id) ON DELETE CASCADE NOT NULL,
       sender_email TEXT NOT NULL,
       sender_role TEXT NOT NULL CHECK (sender_role IN ('CUSTOMER', 'SELLER')),
       content TEXT NOT NULL,
       message_type TEXT NOT NULL DEFAULT 'TEXT' CHECK (message_type IN ('TEXT', 'IMAGE', 'DOCUMENT', 'VOICE')),
       file_url TEXT,
       file_name TEXT,
       duration INTEGER, -- for voice notes in seconds
       is_read BOOLEAN NOT NULL DEFAULT false,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
   );

   -- 3. Reports Table
   CREATE TABLE user_reports (
       id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
       reporter_email TEXT NOT NULL,
       reporter_role TEXT NOT NULL CHECK (reporter_role IN ('CUSTOMER', 'SELLER')),
       reported_email TEXT NOT NULL,
       reason TEXT NOT NULL,
       details TEXT NOT NULL,
       status TEXT NOT NULL DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'RESOLVED')),
       conversation_id UUID REFERENCES conversations(id) ON DELETE SET NULL,
       created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
   );

   ============================================================================
   SUPABASE ROW LEVEL SECURITY (RLS) POLICIES
   ============================================================================

   -- Enable RLS
   ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
   ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
   ALTER TABLE user_reports ENABLE ROW LEVEL SECURITY;

   -- Conversations Policies
   CREATE POLICY "Users can select their own conversations"
   ON conversations FOR SELECT
   USING (
       auth.jwt() ->> 'email' = customer_email OR 
       auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = seller_id)
   );

   CREATE POLICY "Users can update their own conversations typing/archived/blocked states"
   ON conversations FOR UPDATE
   USING (
       auth.jwt() ->> 'email' = customer_email OR 
       auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = seller_id)
   );

   -- Messages Policies
   CREATE POLICY "Users can insert messages into conversations they belong to"
   ON chat_messages FOR INSERT
   WITH CHECK (
       EXISTS (
           SELECT 1 FROM conversations c
           WHERE c.id = conversation_id AND (
               auth.jwt() ->> 'email' = c.customer_email OR
               auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = c.seller_id)
           )
       )
   );

   CREATE POLICY "Users can select messages from conversations they belong to"
   ON chat_messages FOR SELECT
   USING (
       EXISTS (
           SELECT 1 FROM conversations c
           WHERE c.id = conversation_id AND (
               auth.jwt() ->> 'email' = c.customer_email OR
               auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = c.seller_id)
           )
       )
   );

   CREATE POLICY "Users can mark messages as read"
   ON chat_messages FOR UPDATE
   USING (
       EXISTS (
           SELECT 1 FROM conversations c
           WHERE c.id = conversation_id AND (
               auth.jwt() ->> 'email' = c.customer_email OR
               auth.jwt() ->> 'email' = (SELECT email FROM seller_profiles WHERE id = c.seller_id)
           )
       )
   );

   -- Reports Policies
   CREATE POLICY "Anyone can submit a report"
   ON user_reports FOR INSERT
   WITH CHECK (auth.jwt() ->> 'email' = reporter_email);

   CREATE POLICY "Only admins can select reports"
   ON user_reports FOR SELECT
   USING (auth.jwt() ->> 'role' = 'admin');

   ============================================================================
   SUPABASE STORAGE BUCKETS SETUP
   ============================================================================

   -- Create storage buckets for attachments
   -- 1. chat-images (for photo uploads)
   -- 2. chat-documents (for PDF contracts and sheets)
   -- 3. chat-voice (for recorded wav/mp3 notes)

   -- Example setup query in Supabase SQL Editor:
   INSERT INTO storage.buckets (id, name, public) VALUES ('chat-attachments', 'chat-attachments', true);

   -- RLS Policies for Storage bucket downloads/uploads:
   CREATE POLICY "Public Access to Attachments" 
   ON storage.objects FOR SELECT 
   USING (bucket_id = 'chat-attachments');

   CREATE POLICY "Authorized Users can upload chat attachments" 
   ON storage.objects FOR INSERT 
   WITH CHECK (bucket_id = 'chat-attachments' AND auth.role() = 'authenticated');
*/

// Simulated Initial seed data
const initialConversations: ConversationRecord[] = [
  {
    id: 'conv_1',
    booking_id: 'bk_1',
    customer_email: 'sivachalam59@gmail.com',
    customer_name: 'Sivachalam S',
    seller_id: 'sel_photographer_1',
    seller_business_name: 'Annamalai Wedding Lens',
    is_archived_by_customer: false,
    is_archived_by_seller: false,
    is_blocked_by_customer: false,
    is_blocked_by_seller: false,
    customer_typing: false,
    seller_typing: false,
    last_message_content: 'Yes sir, we have locked the lenses for your Wedding on Coimbatore Grand Hall!',
    last_message_time: '2026-06-25T14:30:00Z',
    last_message_sender_role: 'SELLER',
    unread_customer_count: 0,
    unread_seller_count: 0,
    created_at: '2026-06-24T10:00:00Z'
  },
  {
    id: 'conv_2',
    customer_email: 'sivachalam59@gmail.com',
    customer_name: 'Sivachalam S',
    seller_id: 'sel_decor_1',
    seller_business_name: 'Madurai Meenakshi Malai Mandapam Decorators',
    is_archived_by_customer: false,
    is_archived_by_seller: false,
    is_blocked_by_customer: false,
    is_blocked_by_seller: false,
    customer_typing: false,
    seller_typing: false,
    last_message_content: 'Hi, can we adjust the stage setup size to 40x20 ft?',
    last_message_time: '2026-06-25T16:15:00Z',
    last_message_sender_role: 'CUSTOMER',
    unread_customer_count: 0,
    unread_seller_count: 1,
    created_at: '2026-06-25T12:00:00Z'
  }
];

const initialMessages: ChatMessageRecord[] = [
  {
    id: 'msg_1_1',
    conversation_id: 'conv_1',
    sender_email: 'sivachalam59@gmail.com',
    sender_role: 'CUSTOMER',
    content: 'Vanakkam! I completed the escrow advance deposit. Can you verify if you received the alert?',
    message_type: 'TEXT',
    is_read: true,
    created_at: '2026-06-25T14:25:00Z'
  },
  {
    id: 'msg_1_2',
    conversation_id: 'conv_1',
    sender_email: 'annamala wedding lens email placeholder', // seller email
    sender_role: 'SELLER',
    content: 'Yes sir, we have locked the lenses for your Wedding on Coimbatore Grand Hall!',
    message_type: 'TEXT',
    is_read: true,
    created_at: '2026-06-25T14:30:00Z'
  },
  {
    id: 'msg_2_1',
    conversation_id: 'conv_2',
    sender_email: 'sivachalam59@gmail.com',
    sender_role: 'CUSTOMER',
    content: 'Hi, can we adjust the stage setup size to 40x20 ft?',
    message_type: 'TEXT',
    is_read: false,
    created_at: '2026-06-25T16:15:00Z'
  }
];

interface ChatState {
  conversations: ConversationRecord[];
  messages: ChatMessageRecord[];
  reports: UserReportRecord[];
  currentChatId: string | null;
  typingTimeoutId: any | null;

  // Actions
  getOrCreateConversation: (
    customerEmail: string,
    customerName: string,
    sellerId: string,
    sellerBusinessName: string,
    bookingId?: string
  ) => string;
  
  sendMessage: (
    conversationId: string,
    senderEmail: string,
    senderRole: 'CUSTOMER' | 'SELLER',
    content: string,
    messageType?: MessageType,
    fileUrl?: string,
    fileName?: string,
    duration?: number,
    onAddLog?: (type: string, msg: string) => void
  ) => void;

  setTyping: (conversationId: string, role: 'CUSTOMER' | 'SELLER', isTyping: boolean) => void;
  markAsRead: (conversationId: string, readerRole: 'CUSTOMER' | 'SELLER') => void;
  archiveConversation: (conversationId: string, role: 'CUSTOMER' | 'SELLER') => void;
  unarchiveConversation: (conversationId: string, role: 'CUSTOMER' | 'SELLER') => void;
  toggleBlockConversation: (conversationId: string, role: 'CUSTOMER' | 'SELLER') => void;
  
  // Reporting & Moderation
  reportUser: (
    reporterEmail: string,
    reporterRole: 'CUSTOMER' | 'SELLER',
    reportedEmail: string,
    reason: string,
    details: string,
    conversationId?: string,
    onAddLog?: (type: string, msg: string) => void
  ) => void;

  resolveReport: (reportId: string, onAddLog?: (type: string, msg: string) => void) => void;
  deleteMessageAsAdmin: (messageId: string, onAddLog?: (type: string, msg: string) => void) => void;

  // Real-Time Responder Simulator (Fakes responses for immersive testing)
  simulateLiveResponse: (
    conversationId: string,
    onAddLog?: (type: string, msg: string) => void
  ) => void;

  // AI suggestions provider
  getAISuggestions: (lastMessage: string) => string[];
}

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: initialConversations,
  messages: initialMessages,
  reports: [],
  currentChatId: null,
  typingTimeoutId: null,

  getOrCreateConversation: (customerEmail, customerName, sellerId, sellerBusinessName, bookingId) => {
    const state = get();
    // Check if conversation exists
    let existing = state.conversations.find(
      c => c.customer_email.toLowerCase() === customerEmail.toLowerCase() && 
           c.seller_id === sellerId &&
           (!bookingId || c.booking_id === bookingId)
    );

    if (existing) {
      return existing.id;
    }

    // Create a new one
    const newId = `conv_${Date.now()}`;
    const newConv: ConversationRecord = {
      id: newId,
      booking_id: bookingId,
      customer_email: customerEmail,
      customer_name: customerName,
      seller_id: sellerId,
      seller_business_name: sellerBusinessName,
      is_archived_by_customer: false,
      is_archived_by_seller: false,
      is_blocked_by_customer: false,
      is_blocked_by_seller: false,
      customer_typing: false,
      seller_typing: false,
      unread_customer_count: 0,
      unread_seller_count: 0,
      created_at: new Date().toISOString()
    };

    set({
      conversations: [newConv, ...state.conversations]
    });

    return newId;
  },

  sendMessage: (conversationId, senderEmail, senderRole, content, messageType = 'TEXT', fileUrl, fileName, duration, onAddLog) => {
    const state = get();
    const msgId = `msg_${Date.now()}`;
    
    // Check block list before sending
    const conv = state.conversations.find(c => c.id === conversationId);
    if (!conv) return;

    if (conv.is_blocked_by_customer || conv.is_blocked_by_seller) {
      if (onAddLog) onAddLog('WARNING', `Message blocked: Conversation is muted or blocked.`);
      return;
    }

    const newMsg: ChatMessageRecord = {
      id: msgId,
      conversation_id: conversationId,
      sender_email: senderEmail,
      sender_role: senderRole,
      content,
      message_type: messageType,
      file_url: fileUrl,
      file_name: fileName,
      duration,
      is_read: false,
      created_at: new Date().toISOString()
    };

    // Update conversation metadata
    const updatedConversations = state.conversations.map(c => {
      if (c.id === conversationId) {
        return {
          ...c,
          last_message_content: messageType === 'TEXT' ? content : `[Sent a ${messageType.toLowerCase()}]`,
          last_message_time: new Date().toISOString(),
          last_message_sender_role: senderRole,
          unread_customer_count: senderRole === 'SELLER' ? c.unread_customer_count + 1 : c.unread_customer_count,
          unread_seller_count: senderRole === 'CUSTOMER' ? c.unread_seller_count + 1 : c.unread_seller_count
        };
      }
      return c;
    });

    set({
      messages: [...state.messages, newMsg],
      conversations: updatedConversations
    });

    if (onAddLog) {
      onAddLog('SUCCESS', `Chat broadcasted successfully: "${content.substring(0, 30)}${content.length > 30 ? '...' : ''}" (${messageType})`);
    }

    // Trigger opponent response simulation if sender is customer, to keep it fun and highly testable!
    if (senderRole === 'CUSTOMER') {
      setTimeout(() => {
        get().simulateLiveResponse(conversationId, onAddLog);
      }, 3000);
    }
  },

  setTyping: (conversationId, role, isTyping) => {
    set(state => ({
      conversations: state.conversations.map(c => {
        if (c.id === conversationId) {
          return role === 'CUSTOMER' 
            ? { ...c, customer_typing: isTyping }
            : { ...c, seller_typing: isTyping };
        }
        return c;
      })
    }));
  },

  markAsRead: (conversationId, readerRole) => {
    set(state => ({
      // Mark all incoming messages in this conversation as read
      messages: state.messages.map(m => {
        if (m.conversation_id === conversationId && m.sender_role !== readerRole) {
          return { ...m, is_read: true };
        }
        return m;
      }),
      // Reset unread count for this role
      conversations: state.conversations.map(c => {
        if (c.id === conversationId) {
          return readerRole === 'CUSTOMER'
            ? { ...c, unread_customer_count: 0 }
            : { ...c, unread_seller_count: 0 };
        }
        return c;
      })
    }));
  },

  archiveConversation: (conversationId, role) => {
    set(state => ({
      conversations: state.conversations.map(c => {
        if (c.id === conversationId) {
          return role === 'CUSTOMER'
            ? { ...c, is_archived_by_customer: true }
            : { ...c, is_archived_by_seller: true };
        }
        return c;
      })
    }));
  },

  unarchiveConversation: (conversationId, role) => {
    set(state => ({
      conversations: state.conversations.map(c => {
        if (c.id === conversationId) {
          return role === 'CUSTOMER'
            ? { ...c, is_archived_by_customer: false }
            : { ...c, is_archived_by_seller: false };
        }
        return c;
      })
    }));
  },

  toggleBlockConversation: (conversationId, role) => {
    set(state => ({
      conversations: state.conversations.map(c => {
        if (c.id === conversationId) {
          return role === 'CUSTOMER'
            ? { ...c, is_blocked_by_customer: !c.is_blocked_by_customer }
            : { ...c, is_blocked_by_seller: !c.is_blocked_by_seller };
        }
        return c;
      })
    }));
  },

  reportUser: (reporterEmail, reporterRole, reportedEmail, reason, details, conversationId, onAddLog) => {
    const newReport: UserReportRecord = {
      id: `rep_${Date.now()}`,
      reporter_email: reporterEmail,
      reporter_role: reporterRole,
      reported_email: reportedEmail,
      reason,
      details,
      status: 'PENDING',
      conversation_id: conversationId,
      created_at: new Date().toISOString()
    };

    set(state => ({
      reports: [newReport, ...state.reports]
    }));

    if (onAddLog) {
      onAddLog('WARNING', `Filed user report against ${reportedEmail}. Admin team notified.`);
    }
  },

  resolveReport: (reportId, onAddLog) => {
    set(state => ({
      reports: state.reports.map(r => r.id === reportId ? { ...r, status: 'RESOLVED' as const } : r)
    }));
    if (onAddLog) onAddLog('SUCCESS', `Resolved report ID: ${reportId}`);
  },

  deleteMessageAsAdmin: (messageId, onAddLog) => {
    set(state => ({
      messages: state.messages.filter(m => m.id !== messageId)
    }));
    if (onAddLog) onAddLog('SUCCESS', `Deleted chat message as administrator.`);
  },

  simulateLiveResponse: (conversationId, onAddLog) => {
    const conv = get().conversations.find(c => c.id === conversationId);
    if (!conv || conv.is_blocked_by_seller || conv.is_blocked_by_customer) return;

    // Show Seller typing indicator
    get().setTyping(conversationId, 'SELLER', true);
    if (onAddLog) onAddLog('INFO', `${conv.seller_business_name} is typing a response...`);

    // Array of professional Tamil Nadu responses matching service context
    const responses = [
      'Vanakkam, yes we have received your update! We are fully committed to making this event grand.',
      'Thank you for details. I will adjust the crew logistics and share the contract ledger update shortly.',
      'Kandippa (surely), we will incorporate your special requirements. Sound levels will be custom set.',
      'Could you share if traditional South Indian meals or buffet style is planned so our team can coordinate?',
      'Yes, the suggested timings are optimal. Our professional equipment takes 90 mins for setup.',
      'I have reviewed the venue. It has excellent acoustics and spacing for our team and instruments!',
      'Got it! We will focus the lenses as per your requested priority list.'
    ];

    const randomResp = responses[Math.floor(Math.random() * responses.length)];

    setTimeout(() => {
      // Turn off typing
      get().setTyping(conversationId, 'SELLER', false);

      const msgId = `msg_${Date.now()}`;
      const sellerMsg: ChatMessageRecord = {
        id: msgId,
        conversation_id: conversationId,
        sender_email: 'seller@professional.com',
        sender_role: 'SELLER',
        content: randomResp,
        message_type: 'TEXT',
        is_read: false,
        created_at: new Date().toISOString()
      };

      set(state => ({
        messages: [...state.messages, sellerMsg],
        conversations: state.conversations.map(c => {
          if (c.id === conversationId) {
            return {
              ...c,
              last_message_content: randomResp,
              last_message_time: new Date().toISOString(),
              last_message_sender_role: 'SELLER',
              unread_customer_count: c.unread_customer_count + 1
            };
          }
          return c;
        })
      }));

      if (onAddLog) {
        onAddLog('DATABASE', `Real-time broadcast from ${conv.seller_business_name}: "${randomResp.substring(0, 20)}..."`);
      }
    }, 4000);
  },

  getAISuggestions: (lastMessage: string) => {
    if (!lastMessage) {
      return [
        'Vanakkam! Let\'s schedule a call.',
        'What packages do you recommend?',
        'Is the advance non-refundable?'
      ];
    }
    
    const lower = lastMessage.toLowerCase();
    if (lower.includes('price') || lower.includes('cost') || lower.includes('rate') || lower.includes('escrow') || lower.includes('advance')) {
      return [
        'Yes, I verified the 20% advance ledger is locked.',
        'Do you offer custom pricing splits?',
        'When will the final escrow release occur?'
      ];
    }
    
    if (lower.includes('date') || lower.includes('time') || lower.includes('muhurtham') || lower.includes('session') || lower.includes('calendar')) {
      return [
        'Yes, this session matches our astrologic Muhurtham perfectly.',
        'Could we adjust to the Evening Session?',
        'Excellent, let\'s lock-in this slot in the calendar.'
      ];
    }

    if (lower.includes('venue') || lower.includes('hall') || lower.includes('address') || lower.includes('location')) {
      return [
        'It is very close to the landmark in Chennai.',
        'Does the venue have full power backup and AC?',
        'I will share the GPS coordinates here.'
      ];
    }

    return [
      'Perfect, I accept this adjustment!',
      'Vanakkam, let\'s proceed with these terms.',
      'Could we negotiate details about food/sound options?'
    ];
  }
}));
