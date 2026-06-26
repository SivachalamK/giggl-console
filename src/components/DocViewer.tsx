/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Compass, 
  Database, 
  FolderTree, 
  GitMerge, 
  Shield, 
  AlertTriangle, 
  ListChecks, 
  Search, 
  Copy, 
  Check, 
  ChevronRight, 
  ArrowRight,
  Sparkles,
  Layers,
  DatabaseZap,
  Info
} from 'lucide-react';
import { architectureDocs, ArchitectureDocSection } from '../data/architectureDocs';

// Helper component to render simple markdown cleanly in React with full Tailwind classes
const CustomMarkdown: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split('\n');
  let inList = false;
  let listItems: string[] = [];

  const parseInlineStyles = (content: string) => {
    // Escape standard text and render bold, inline code, and highlights
    const boldRegex = /\*\*(.*?)\*\*/g;
    const codeRegex = /`(.*?)`/g;
    
    let html = content
      .replace(boldRegex, '<strong class="font-semibold text-amber-100">$1</strong>')
      .replace(codeRegex, '<code class="bg-slate-800 text-amber-300 px-1.5 py-0.5 rounded font-mono text-xs border border-slate-700">$1</code>');
    
    return <span dangerouslySetInnerHTML={{ __html: html }} />;
  };

  return (
    <div className="space-y-4 text-slate-300 text-sm leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();

        // Headers
        if (trimmed.startsWith('### ')) {
          return (
            <h3 key={idx} className="text-lg font-semibold text-slate-100 font-sans tracking-tight mt-6 mb-3 border-b border-slate-800 pb-1 flex items-center gap-2">
              <span className="w-1.5 h-4 bg-amber-500 rounded"></span>
              {trimmed.substring(4)}
            </h3>
          );
        }
        if (trimmed.startsWith('#### ')) {
          return (
            <h4 key={idx} className="text-base font-medium text-amber-400 mt-4 mb-2">
              {trimmed.substring(5)}
            </h4>
          );
        }

        // Bullets
        if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
          return (
            <div key={idx} className="flex items-start gap-2.5 pl-2 my-1">
              <span className="text-amber-500 mt-1.5">●</span>
              <p className="flex-1 text-slate-300">{parseInlineStyles(trimmed.substring(2))}</p>
            </div>
          );
        }

        // Ordered list
        if (/^\d+\.\s+/.test(trimmed)) {
          const match = trimmed.match(/^(\d+)\.\s+(.*)/);
          if (match) {
            return (
              <div key={idx} className="flex items-start gap-2.5 pl-2 my-1">
                <span className="font-mono text-amber-500 font-bold bg-amber-950/40 text-xs px-1.5 py-0.5 rounded border border-amber-900/30">
                  {match[1]}
                </span>
                <p className="flex-1 text-slate-300 mt-0.5">{parseInlineStyles(match[2])}</p>
              </div>
            );
          }
        }

        // Empty line
        if (trimmed === '') {
          return <div key={idx} className="h-2"></div>;
        }

        // ASCII flow diagram blocks (center-styled mono container)
        if (trimmed.startsWith('[') || trimmed.startsWith('|') || trimmed.startsWith('/') || trimmed.startsWith('\\') || trimmed.startsWith('(')) {
          return (
            <pre key={idx} className="font-mono text-xs text-slate-400 bg-slate-950/60 p-2 rounded-lg border border-slate-900 overflow-x-auto text-center block leading-normal my-2">
              {line}
            </pre>
          );
        }

        // Standard Paragraph
        return (
          <p key={idx} className="text-slate-300">
            {parseInlineStyles(line)}
          </p>
        );
      })}
    </div>
  );
};

// ER Diagram visualization
const InteractiveERDiagram: React.FC = () => {
  const [activeGroup, setActiveGroup] = useState<'placement' | 'bookings' | 'chat_wallets' | 'knowledge'>('placement');
  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  const tableGroups = {
    placement: {
      label: 'Core Placement & Shops',
      tables: [
        {
          name: 'districts',
          desc: 'Primary geographical hubs of Tamil Nadu (e.g. Chennai, Madurai)',
          color: 'border-cyan-500',
          bg: 'bg-cyan-950/20',
          text: 'text-cyan-400',
          badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'name', type: 'VARCHAR', key: 'UNIQUE' },
            { name: 'regional_name', type: 'VARCHAR', key: 'Tamil' },
            { name: 'is_active', type: 'BOOLEAN', key: '' }
          ]
        },
        {
          name: 'categories',
          desc: 'Taxonomy of services (e.g. Photography, Catering)',
          color: 'border-blue-500',
          bg: 'bg-blue-950/20',
          text: 'text-blue-400',
          badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'name', type: 'VARCHAR', key: 'UNIQUE' },
            { name: 'slug', type: 'VARCHAR', key: 'UNIQUE' },
            { name: 'icon_name', type: 'VARCHAR', key: '' }
          ]
        },
        {
          name: 'streets',
          desc: 'Virtual avenues tying a category to a district',
          color: 'border-indigo-500',
          bg: 'bg-indigo-950/20',
          text: 'text-indigo-400',
          badge: 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'district_id', type: 'UUID', key: 'FK districts.id' },
            { name: 'category_id', type: 'UUID', key: 'FK categories.id' },
            { name: 'name', type: 'VARCHAR', key: '' }
          ]
        },
        {
          name: 'shops',
          desc: 'Service provider storefronts (with Tier size and design scaling)',
          color: 'border-amber-500',
          bg: 'bg-amber-950/20',
          text: 'text-amber-400',
          badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK, FK auth.users' },
            { name: 'owner_name', type: 'VARCHAR', key: '' },
            { name: 'business_name', type: 'VARCHAR', key: '' },
            { name: 'tier', type: 'seller_tier', key: 'ENUM' },
            { name: 'phone', type: 'VARCHAR', key: '' },
            { name: 'rating', type: 'DECIMAL', key: '' }
          ]
        },
        {
          name: 'shop_locations',
          desc: 'Spatial positioning mapping shops to buildings on streets',
          color: 'border-emerald-500',
          bg: 'bg-emerald-950/20',
          text: 'text-emerald-400',
          badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'shop_id', type: 'UUID', key: 'FK shops.id' },
            { name: 'street_id', type: 'UUID', key: 'FK streets.id' },
            { name: 'building_slot', type: 'INTEGER', key: 'Slot 1-20' }
          ]
        },
        {
          name: 'shop_media',
          desc: 'Pinterest masonry, widescreen videos, and dynamic Reels assets',
          color: 'border-pink-500',
          bg: 'bg-pink-950/20',
          text: 'text-pink-400',
          badge: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'shop_id', type: 'UUID', key: 'FK shops.id' },
            { name: 'type', type: 'media_type', key: 'ENUM' },
            { name: 'url', type: 'TEXT', key: '' }
          ]
        }
      ]
    },
    bookings: {
      label: 'Bookings & Schedules',
      tables: [
        {
          name: 'packages',
          desc: 'Tiered service packages and rate cards provided by shops',
          color: 'border-amber-500',
          bg: 'bg-amber-950/20',
          text: 'text-amber-400',
          badge: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'shop_id', type: 'UUID', key: 'FK shops.id' },
            { name: 'tier', type: 'package_tier', key: 'ENUM' },
            { name: 'title', type: 'VARCHAR', key: '' },
            { name: 'price', type: 'DECIMAL', key: '' }
          ]
        },
        {
          name: 'bookings',
          desc: 'Service appointments scheduled by customers',
          color: 'border-emerald-500',
          bg: 'bg-emerald-950/20',
          text: 'text-emerald-400',
          badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'customer_id', type: 'UUID', key: 'FK auth.users' },
            { name: 'shop_id', type: 'UUID', key: 'FK shops.id' },
            { name: 'package_id', type: 'UUID', key: 'FK packages.id' },
            { name: 'booking_date', type: 'DATE', key: '' }
          ]
        },
        {
          name: 'booking_status',
          desc: 'Audit trail of states (Initiated, Pending Advance, Confirmed, Completed)',
          color: 'border-purple-500',
          bg: 'bg-purple-950/20',
          text: 'text-purple-400',
          badge: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'booking_id', type: 'UUID', key: 'FK bookings.id' },
            { name: 'status', type: 'status_type', key: 'ENUM' },
            { name: 'changed_by', type: 'UUID', key: 'FK auth.users' }
          ]
        },
        {
          name: 'reviews',
          desc: 'Booking-locked feedback provided by customers post-completion',
          color: 'border-rose-500',
          bg: 'bg-rose-950/20',
          text: 'text-rose-400',
          badge: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'booking_id', type: 'UUID', key: 'FK bookings.id UNIQUE' },
            { name: 'customer_id', type: 'UUID', key: 'FK auth.users' },
            { name: 'shop_id', type: 'UUID', key: 'FK shops.id' },
            { name: 'rating', type: 'INTEGER', key: '1 to 5' }
          ]
        },
        {
          name: 'review_images',
          desc: 'Visual uploads attached to seller reviews',
          color: 'border-pink-500',
          bg: 'bg-pink-950/20',
          text: 'text-pink-400',
          badge: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'review_id', type: 'UUID', key: 'FK reviews.id' },
            { name: 'image_url', type: 'TEXT', key: '' }
          ]
        }
      ]
    },
    chat_wallets: {
      label: 'Messaging & Wallets Ledger',
      tables: [
        {
          name: 'chat_rooms',
          desc: 'Direct conversation threads between customer and provider',
          color: 'border-teal-500',
          bg: 'bg-teal-950/20',
          text: 'text-teal-400',
          badge: 'bg-teal-500/10 text-teal-300 border-teal-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'customer_id', type: 'UUID', key: 'FK auth.users' },
            { name: 'shop_id', type: 'UUID', key: 'FK shops.id' }
          ]
        },
        {
          name: 'messages',
          desc: 'Real-time messages sent inside chat rooms',
          color: 'border-green-500',
          bg: 'bg-green-950/20',
          text: 'text-green-400',
          badge: 'bg-green-500/10 text-green-300 border-green-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'chat_room_id', type: 'UUID', key: 'FK chat_rooms.id' },
            { name: 'sender_id', type: 'UUID', key: 'FK auth.users' },
            { name: 'content', type: 'TEXT', key: '' }
          ]
        },
        {
          name: 'wallets',
          desc: 'Central ledger escrow wallets holding deposit balances',
          color: 'border-yellow-500',
          bg: 'bg-yellow-950/20',
          text: 'text-yellow-400',
          badge: 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'user_id', type: 'UUID', key: 'FK auth.users' },
            { name: 'balance', type: 'DECIMAL', key: '' }
          ]
        },
        {
          name: 'payments',
          desc: 'Razorpay or native gateway transaction details',
          color: 'border-violet-500',
          bg: 'bg-violet-950/20',
          text: 'text-violet-400',
          badge: 'bg-violet-500/10 text-violet-300 border-violet-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'booking_id', type: 'UUID', key: 'FK bookings.id' },
            { name: 'gateway', type: 'payment_gateway', key: 'ENUM' },
            { name: 'state', type: 'payment_state', key: 'ENUM' }
          ]
        },
        {
          name: 'transactions',
          desc: 'Double-entry wallet ledgers for credit/debit audits',
          color: 'border-orange-500',
          bg: 'bg-orange-950/20',
          text: 'text-orange-400',
          badge: 'bg-orange-500/10 text-orange-300 border-orange-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'wallet_id', type: 'UUID', key: 'FK wallets.id' },
            { name: 'amount', type: 'DECIMAL', key: '' },
            { name: 'category', type: 'transaction_category', key: 'ENUM' }
          ]
        },
        {
          name: 'notifications',
          desc: 'Real-time alert log channel tracking bookings, payments, replies, and review prompts',
          color: 'border-rose-400',
          bg: 'bg-rose-950/20',
          text: 'text-rose-300',
          badge: 'bg-rose-400/10 text-rose-200 border-rose-400/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'user_id', type: 'UUID', key: 'FK auth.users' },
            { name: 'type', type: 'notification_type', key: 'ENUM' },
            { name: 'title', type: 'VARCHAR', key: '' },
            { name: 'is_read', type: 'BOOLEAN', key: '' }
          ]
        }
      ]
    },
    knowledge: {
      label: 'Helpdesk & Knowledge Base',
      tables: [
        {
          name: 'knowledge_base',
          desc: 'Consolidated public system documentation topics',
          color: 'border-blue-500',
          bg: 'bg-blue-950/20',
          text: 'text-blue-400',
          badge: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'title', type: 'VARCHAR', key: '' },
            { name: 'slug', type: 'VARCHAR', key: 'UNIQUE' },
            { name: 'category', type: 'VARCHAR', key: '' }
          ]
        },
        {
          name: 'faq',
          desc: 'Frequently Asked Questions items linked to knowledge base',
          color: 'border-emerald-500',
          bg: 'bg-emerald-950/20',
          text: 'text-emerald-400',
          badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'knowledge_base_id', type: 'UUID', key: 'FK knowledge_base.id' },
            { name: 'question', type: 'TEXT', key: '' },
            { name: 'answer', type: 'TEXT', key: '' }
          ]
        },
        {
          name: 'vendor_guides',
          desc: 'Visual tutorial guides and videos explaining marketplace rules to sellers',
          color: 'border-pink-500',
          bg: 'bg-pink-950/20',
          text: 'text-pink-400',
          badge: 'bg-pink-500/10 text-pink-300 border-pink-500/20',
          fields: [
            { name: 'id', type: 'UUID', key: 'PK' },
            { name: 'title', type: 'VARCHAR', key: '' },
            { name: 'content', type: 'TEXT', key: '' },
            { name: 'video_url', type: 'TEXT', key: 'NULLABLE' }
          ]
        }
      ]
    }
  };

  const getActiveGroupTables = () => {
    return tableGroups[activeGroup].tables;
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 mb-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-2">
          <DatabaseZap className="w-5 h-5 text-amber-500" />
          <h4 className="text-sm font-semibold text-slate-100 font-sans tracking-tight">
            Giggl City Schema Entity-Relationship Explorer (17 Tables)
          </h4>
        </div>
        <span className="text-xs text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800 flex items-center gap-1.5 self-start sm:self-auto">
          <Info className="w-3.5 h-3.5 text-blue-400" />
          Click tables to view relationships
        </span>
      </div>

      {/* Group Navigation */}
      <div className="flex flex-wrap gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 mb-4">
        {(Object.keys(tableGroups) as Array<keyof typeof tableGroups>).map((groupKey) => {
          const isActive = groupKey === activeGroup;
          return (
            <button
              key={groupKey}
              onClick={() => {
                setActiveGroup(groupKey);
                setSelectedTable(null);
              }}
              className={`flex-1 min-w-[120px] text-center px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                isActive 
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900'
              }`}
            >
              {tableGroups[groupKey].label}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {getActiveGroupTables().map((tbl) => {
          const isSelected = selectedTable === tbl.name;
          return (
            <div
              key={tbl.name}
              onClick={() => setSelectedTable(selectedTable === tbl.name ? null : tbl.name)}
              className={`cursor-pointer transition-all duration-300 rounded-lg border-2 p-3.5 bg-slate-950 ${
                isSelected 
                  ? `${tbl.color} shadow-lg shadow-amber-500/5 ring-1 ring-amber-500/20` 
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className={`font-mono font-bold text-xs ${tbl.text} truncate max-w-[140px]`}>
                  {tbl.name}
                </span>
                <span className={`text-[8px] font-medium px-1 py-0.5 rounded border uppercase ${tbl.badge}`}>
                  Table
                </span>
              </div>
              <p className="text-[10px] text-slate-400 mb-3 leading-snug line-clamp-2 h-7">
                {tbl.desc}
              </p>

              <div className="space-y-1 bg-slate-900/50 p-2 rounded border border-slate-900">
                {tbl.fields.map((fld) => (
                  <div key={fld.name} className="flex justify-between items-center text-[10px]">
                    <span className="font-mono text-slate-200 truncate max-w-[80px]">{fld.name}</span>
                    <div className="flex items-center gap-1">
                      <span className="font-mono text-slate-500 text-[9px]">{fld.type}</span>
                      {fld.key && (
                        <span className="text-[8px] text-amber-400 bg-amber-500/5 border border-amber-500/10 px-1 rounded-sm font-mono scale-90 origin-right">
                          {fld.key}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Relational Insights Card */}
      <div className="bg-slate-950 p-3 rounded-lg border border-slate-800">
        <h5 className="text-xs font-semibold text-amber-500 flex items-center gap-1 mb-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          Active Relationship Context:
        </h5>
        {selectedTable ? (
          <div className="text-xs text-slate-300 leading-normal">
            {selectedTable === 'districts' && (
              <p>The <strong className="text-cyan-400">districts</strong> table forms the base anchor of Giggl Geography. It maps 1:N with <strong className="text-indigo-400">streets</strong>, ensuring each district contains unique themed streets.</p>
            )}
            {selectedTable === 'categories' && (
              <p>The <strong className="text-blue-400">categories</strong> table establishes the core taxnomy (e.g., Photography, Catering). It links 1:N to <strong className="text-indigo-400">streets</strong> and <strong className="text-amber-400">packages</strong>.</p>
            )}
            {selectedTable === 'streets' && (
              <p>The <strong className="text-indigo-400">streets</strong> table links <strong className="text-cyan-400">districts</strong> and <strong className="text-blue-400">categories</strong>, generating virtual avenues. Tapping a category in Chennai redirects the customer to a street holding relevant <strong className="text-emerald-400">shop_locations</strong>.</p>
            )}
            {selectedTable === 'shops' && (
              <p>The <strong className="text-amber-400">shops</strong> table represents full vendor identities. It forms a 1:1 link with <strong className="text-emerald-400">shop_locations</strong>, a 1:N relationship with <strong className="text-pink-400">shop_media</strong>, <strong className="text-teal-400">chat_rooms</strong>, and service <strong className="text-amber-500">packages</strong>.</p>
            )}
            {selectedTable === 'shop_locations' && (
              <p>The <strong className="text-emerald-400">shop_locations</strong> table places a shop at a physical slot coordinate on a themed <strong className="text-indigo-400">street</strong>, supporting 3D-like scrolling street building grids.</p>
            )}
            {selectedTable === 'shop_media' && (
              <p>The <strong className="text-pink-400">shop_media</strong> table stores media URLs flagged as PHOTO, VIDEO, or REEL, directly feeding the Pinterest bento grids, widescreen cinema logs, and Instagram reel loops.</p>
            )}
            {selectedTable === 'packages' && (
              <p>The <strong className="text-amber-500">packages</strong> table manages the itemized deliverables, standard rates, and required advance escrow percentages (e.g. 20%) set by a shop owner.</p>
            )}
            {selectedTable === 'bookings' && (
              <p>The <strong className="text-emerald-400">bookings</strong> table tracks transactions. It stores booking events, links packages to buyers, and maintains records in <strong className="text-purple-400">booking_status</strong> and <strong className="text-violet-400">payments</strong>.</p>
            )}
            {selectedTable === 'booking_status' && (
              <p>The <strong className="text-purple-400">booking_status</strong> table logs state transitions (Initiated ➔ Confirmed ➔ Completed). This secure log serves as the reference point for releasing funds from escrow.</p>
            )}
            {selectedTable === 'chat_rooms' && (
              <p>The <strong className="text-teal-400">chat_rooms</strong> table binds a Customer and a Shop. This unique double-key pairing hosts 1:N real-time <strong className="text-green-400">messages</strong>.</p>
            )}
            {selectedTable === 'messages' && (
              <p>The <strong className="text-green-400">messages</strong> table tracks real-time DMs. Leveraging Supabase Realtime client sockets, messages sync instantly across device frames.</p>
            )}
            {selectedTable === 'wallets' && (
              <p>The <strong className="text-yellow-400">wallets</strong> table registers deposit balances. It logs double-entry ledgers via the <strong className="text-orange-400">transactions</strong> table for ultimate security.</p>
            )}
            {selectedTable === 'payments' && (
              <p>The <strong className="text-violet-400">payments</strong> table records incoming gateway checkouts. Once Razorpay returns SUCCESS, the system transfers the advance amount into escrow.</p>
            )}
            {selectedTable === 'transactions' && (
              <p>The <strong className="text-orange-400">transactions</strong> table is the ultimate double-entry ledger. It ensures that funds are strictly tracked during escrow holds, wallet funds, refunds, or vendor payouts.</p>
            )}
            {selectedTable === 'knowledge_base' && (
              <p>The <strong className="text-blue-400">knowledge_base</strong> table holds core documentation articles, linked directly to structured <strong className="text-emerald-400">FAQs</strong> for rapid buyer support.</p>
            )}
            {selectedTable === 'faq' && (
              <p>The <strong className="text-emerald-400">faq</strong> table structures query answers, helping customers solve standard inquiries without opening live support threads.</p>
            )}
            {selectedTable === 'vendor_guides' && (
              <p>The <strong className="text-pink-400">vendor_guides</strong> table hosts visual tutorials and manuals helping new service providers configure high-retention Pinterest, YouTube, or Reels portfolio profiles.</p>
            )}
          </div>
        ) : (
          <p className="text-xs text-slate-400 leading-normal">
            Group: <strong className="text-amber-400 font-medium">{tableGroups[activeGroup].label}</strong>. Select any table in the active row to examine its relational foreign keys, column fields, and specific functions inside the Chennai Virtual City.
          </p>
        )}
      </div>
    </div>
  );
};

// Main Document Viewer
export const DocViewer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('functional-spec');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  // Filter sections by search query
  const filteredDocs = architectureDocs.filter(doc => 
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.contentMarkdown.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeDoc = architectureDocs.find(doc => doc.id === activeTab) || architectureDocs[0];

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return <Compass className="w-4 h-4" />;
      case 'Database': return <Database className="w-4 h-4" />;
      case 'FolderTree': return <FolderTree className="w-4 h-4" />;
      case 'GitMerge': return <GitMerge className="w-4 h-4" />;
      case 'Shield': return <Shield className="w-4 h-4" />;
      case 'AlertTriangle': return <AlertTriangle className="w-4 h-4" />;
      case 'ListChecks': return <ListChecks className="w-4 h-4" />;
      default: return <Compass className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      {/* Search Header */}
      <div className="p-4 bg-slate-900 border-b border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-500" />
          <h2 className="text-base font-semibold text-slate-100 tracking-tight font-sans">
            Giggl Technical Blueprint
          </h2>
        </div>
        
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search specifications..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition-colors"
          />
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto scrollbar-none scroll-smooth">
        {architectureDocs.map((doc) => {
          const isActive = doc.id === activeTab;
          return (
            <button
              key={doc.id}
              onClick={() => setActiveTab(doc.id)}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-medium border-b-2 transition-all duration-200 whitespace-nowrap outline-none ${
                isActive 
                  ? 'border-amber-500 text-amber-400 bg-amber-500/5' 
                  : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/30'
              }`}
            >
              {getIconComponent(doc.icon)}
              {doc.title}
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-800">
        {/* If search query entered and yields no result */}
        {searchQuery && filteredDocs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertTriangle className="w-8 h-8 text-amber-500 mb-2" />
            <p className="text-sm font-medium text-slate-300">No matching specification found</p>
            <p className="text-xs text-slate-500 mt-1">Try another keyword or browse direct tabs above.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header info */}
            <div>
              <div className="inline-flex items-center gap-1.5 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold px-2 py-0.5 rounded-full mb-2">
                <Sparkles className="w-3 h-3" />
                PHASE 1 ARCHITECTURE
              </div>
              <h3 className="text-xl font-bold text-slate-100 font-sans tracking-tight mb-2">
                {activeDoc.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
                {activeDoc.summary}
              </p>
            </div>

            {/* Special Interactive Section: ER Diagram on Database schema tab */}
            {activeDoc.id === 'database-schema' && <InteractiveERDiagram />}

            {/* Render direct markdown */}
            <div className="bg-slate-900/30 border border-slate-900/50 rounded-xl p-5">
              <CustomMarkdown text={activeDoc.contentMarkdown} />
            </div>

            {/* Code Blocks / Schema Definitions */}
            {activeDoc.codeBlocks && activeDoc.codeBlocks.length > 0 && (
              <div className="space-y-4">
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-amber-500" />
                  Planned Code & Database Assets
                </h4>
                
                {activeDoc.codeBlocks.map((block, idx) => {
                  const blockId = `${activeDoc.id}-code-${idx}`;
                  const isCopied = copiedIndex === blockId;

                  return (
                    <div key={idx} className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden flex flex-col">
                      <div className="flex items-center justify-between px-4 py-2 bg-slate-900/80 border-b border-slate-800">
                        <span className="font-mono text-[10px] text-slate-400 flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                          {block.filename || 'Source Code'}
                        </span>
                        
                        <button
                          onClick={() => handleCopyCode(block.code, blockId)}
                          className="text-[10px] text-slate-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              <span className="text-emerald-400">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>

                      <pre className="p-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-amber-200/90 bg-slate-950 max-h-[350px] scrollbar-thin">
                        <code>{block.code}</code>
                      </pre>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
