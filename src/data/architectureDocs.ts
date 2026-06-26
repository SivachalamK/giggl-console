/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ArchitectureDocSection {
  id: string;
  title: string;
  icon: string;
  summary: string;
  contentMarkdown: string;
  codeBlocks?: { language: string; filename?: string; code: string }[];
}

export const architectureDocs: ArchitectureDocSection[] = [
  {
    id: 'functional-spec',
    title: 'Functional Specification & Placement Rules',
    icon: 'Compass',
    summary: 'Core Giggl marketplace city geography, seller tier scales, package hierarchies, and transaction-locked reviews.',
    contentMarkdown: `### 1. Giggl City Placement Rules

Giggl completely replaces dry, list-based grids with an immersive, visual virtual city. Inside this world, navigation is highly structured and mirrors physical spatial exploration.

The placement hierarchy flows strictly as follows:
**District** ➔ **Category** ➔ **Street** ➔ **Shop Building**

#### A. Tamil Nadu District System
The platform maps out seven primary regional hubs of Tamil Nadu:
1.  **Chennai**: The capital hub, featuring high-density creative districts and colonial-contemporary architectural fusion.
2.  **Coimbatore**: The industrial powerhouse streetscapes, with modern glass-paneled storefront designs.
3.  **Madurai**: Heritage-rich corridors featuring cultural motifs, temple towers as background landmarks, and traditional entry gates.
4.  **Salem**: Steel and textile avenues featuring heavy metallic accents and geometric bento storefront structures.
5.  **Trichy**: Central crossroads dominated by rock-fort background silhouettes and grand multi-tier shop buildings.
6.  **Erode**: River-side and agricultural wholesale themed avenues with warm earthen hues and spacious, sprawling layouts.
7.  **Tirunelveli**: Halwa-famed heritage avenues with colonial arches, water fountains, and compact, vibrant bazaar stalls.

#### B. Category Streets
Every district houses six specialized creative avenues. Tapping a category instantly transports the customer to that specific high-fidelity street:
*   **Photography Street**: A 2.5D visual avenue filled with camera lens structures, flashing neon neon signs, and glass gallery storefronts.
*   **Catering Street**: Dominated by sizzling copper pot structures, visual steam particles, aromatic cafes, and banquet-hall facades.
*   **Decoration Street**: Flanked by beautiful floral arches, dynamic fairy-light strings, drapery banners, and glowing lanterns.
*   **Makeup Street**: Adorned with mirror frames, velvet dressing screens, cosmetic display glass, and warm, direct studio lighting.
*   **DJ Street**: Heavy with subwoofer speaker stacks, pulsating neon equalizer lines, record tables, and ambient disco spotlights.
*   **Travel Street**: Sporting vintage buses, road-map trails, luxury car outlines, and suitcase-themed building entrances.

#### C. Shop Placement Rules
Sellers are assigned exact logical slot coordinates along their respective street:
*   **Hierarchy**: District ➔ Category ➔ Street ➔ Building Slot
*   **Example**: Chennai ➔ Photography ➔ Photography Street ➔ Building #12.
*   **Slot Coordinates**: Physical slots (numbered 1 to 20) define the shop's position on the animated street viewport.

#### D. Building Design Rules & Seller Tier System
Shop storefront appearance and size are dynamically compiled at runtime based on their designated **Seller Tier**:
*   **Silver Tier (Small Shop)**: A humble single-story standard boutique building with basic branding banners and a standard wooden door.
*   **Gold Tier (Medium Shop)**: A double-story glass-fronted modern store showcasing interactive window portfolios, glowing signage, and a dedicated banner rail.
*   **Platinum Tier (Premium Shop)**: A triple-story futuristic architecture with dynamic banner scrolls, glowing spotlights, customized door entry effects, and a prominent verified check badge.
*   **Diamond Tier (Mega Landmark)**: A custom-designed architectural marvel with animated particle effects (confetti, star halos), maximum scale, a flashing spotlight tower, and priority "Featured" pinning at the front of the street avenue.

#### E. City Navigation System
Moving between districts and streets is highly visual and gamified:
*   **Bus**: An animated transit bus crosses the screen to simulate long-range travel during District-to-District hops.
*   **Road**: Wide asphalt background textures binding individual shops with yellow dotted divider lines.
*   **Street**: The secondary horizontal scrolling 2.5D layer hosting shop buildings, active pedestrian avatars, and themed streetlights.
*   **District Gate**: A monumental arch representing the heritage of the selected Tamil Nadu city (e.g. Madurai's Gopuram Arch) separating the splash gateway from active shopping zones.
*   **Landmarks**: District-specific colossal background silhouettes (e.g. Chennai's Central Station, Trichy's Rockfort) providing immediate spatial anchoring.

---

### 2. Immersive Core Systems

#### A. Seller Profile Architecture (4-Tab Layout)
Once a customer taps on an active Shop Building, they slide open a 4-tab dashboard:
1.  **Tab 1: Photos (Pinterest Style)**: Interlocking staggered masonry grid layout. Hosts category-tagged high-resolution wedding or event portfolios.
2.  **Tab 2: Videos (YouTube Style)**: Sleek cinematic 16:9 widescreen card grid with hover play-states, custom descriptions, and duration clocks.
3.  **Tab 3: Reels (Instagram Style)**: Hardware-accelerated vertical 9:16 swiper loops allowing fast double-tap feedback.
4.  **Tab 4: Profile & Transactions**: Houses the comprehensive shop information:
    *   **Logo & Banner**: High-retention branding headers.
    *   **Description**: Rich text specialties, achievements, and languages.
    *   **Packages**: Comparison matrix showcasing pricing structures.
    *   **Ratings & Reviews**: Aggregated customer stars.
    *   **Chat Action**: Immediate encrypted room setup.
    *   **Book Now Action**: Calendar portal spawning specific package bookings.
    *   **Pay Advance Action**: Direct Escrow checkout gateway.

#### B. Tiered Package System
Rather than simplified listings, sellers present standard event rate cards enabling rapid customer comparisons:
*   **Basic**: Standard low-overhead coverage (e.g., ₹10,000 for standard 4-hour photography, single photographer, basic color grade).
*   **Standard**: Mid-range comprehensive coverage (e.g., ₹25,000 for full-day event, dual photographers, photobook deliverables).
*   **Premium**: High-end flagship coverage (e.g., ₹50,000 for full multi-day coverage, candid lead, drone visuals, cinematic video highlight).
*   **Custom**: Dynamic client proposal portal allowing on-demand scope adjusting.

#### C. Booking-Locked Review System
To maintain 100% genuine reviews and combat fake feedback, the system enforces a strict transactional lock:
*   **Constraint Rule**: Customers are **STRICTLY FORBIDDEN** from posting a review unless they have an active booking record in the database marked as **\`COMPLETED\`**.
*   **Verification Flow**: Selecting "Write a Review" queries \`bookings\` with status \`COMPLETED\` matching the customer ID and shop ID. If none is found, the review form is locked.

#### D. Notification Dispatcher
A real-time notification engine tracking key escrow and communication events:
1.  **Booking Accepted**: Dispatched when a seller approves an appointment slot.
2.  **Payment Success**: Triggered immediately upon successful deposit escrow validation.
3.  **Seller Replied**: Sent when a seller sends a live message and the customer is offline or in another screen.
4.  **Review Request**: Triggered automatically 24 hours after a booking status transitions to \`COMPLETED\`.`,
    codeBlocks: [
      {
        language: 'text',
        filename: 'placement-rules-flow.txt',
        code: `[ DISTRICT SELECTION ] Chennai | Coimbatore | Madurai | Salem | Trichy | Erode | Tirunelveli
   │
   ├── [ TRANSIT BUS ANIMATION ] Crosses city boundaries
   ▼
[ CATEGORY SELECTOR ] Photography | Catering | Decoration | Makeup | DJ | Travel
   │
   ├── [ DISTRICT GATE ] Pass through regional arch landmarks
   ▼
[ 2.5D THEMED STREET ] Photography Street | Catering Street | Decoration Street...
   │
   ├── [ SELLER TIER STYLING ]
   │     ├── Silver   ➔ Small Shop Storefront
   │     ├── Gold     ➔ Medium Shop Storefront
   │     ├── Platinum ➔ Premium Shop Storefront
   │     └── Diamond  ➔ Mega Landmark Storefront
   ▼
[ SELLER SHOP BUILDING ] clicked
   │
   ├── Tab 1 ➔ Photos (Pinterest Masonry)
   ├── Tab 2 ➔ Videos (YouTube Cinema Grid)
   ├── Tab 3 ➔ Reels (Instagram Vertical Swiper)
   └── Tab 4 ➔ Profile Details
               ├── Logo / Banner / Description / Ratings
               ├── Tiered Packages (Basic ₹10K | Standard ₹25K | Premium ₹50K | Custom)
               ├── Booking-Locked Reviews (Only completed reservations can review)
               └── Action Suite (Chat DM / Book Now Calendar / Razorpay Advance Gate)`
      }
    ]
  },
  {
    id: 'database-schema',
    title: 'Complete Relational Database Schema',
    icon: 'Database',
    summary: 'The 20-table Postgres SQL architecture supporting districts, shops, packages, bookings, reviews, notifications, and ledger systems.',
    contentMarkdown: `### 3. Database Schema Overview (20 Tables)

To support the complete transactional marketplace model, we transition from the basic Phase 1 schema to a highly normalized, scalable relational database built on **Supabase PostgreSQL**.

The updated model introduces:
1.  **Immersive Geography**: \`districts\`, \`streets\`, and \`shop_locations\` supporting category-street mappings.
2.  **Core Taxonomy**: \`categories\` separating services from districts.
3.  **Visual Assets & Tiers**: \`shops\` (featuring \`seller_tier\` configurations) and \`shop_media\` supporting Pinterest/YouTube/Reels layouts.
4.  **Service Pricing**: \`packages\` mapping out direct catalog offerings divided into Basic, Standard, Premium, and Custom.
5.  **Booking Engine**: \`bookings\` and \`booking_status\` tracking reservation schedules.
6.  **Direct-Lock Reviews**: \`reviews\` and \`review_images\` with strict check constraints restricting feedback to finished transactions.
7.  **Real-Time Chat**: \`chat_rooms\` and \`messages\` mapping out instant communication channels.
8.  **Escrow Ledgers**: \`wallets\`, \`payments\`, and \`transactions\` tracking escrow advances.
9.  **Real-time Notifications**: \`notifications\` dispatching triggers for bookings, wallets, and chat threads.
10. **Helpdesk Systems**: \`knowledge_base\`, \`faq\`, and \`vendor_guides\` for user guidance.

---

### 4. Interactive Diagram Database Fields

See the SQL Blueprint block below for constraints, indexes, foreign keys, and cascading triggers.`,
    codeBlocks: [
      {
        language: 'sql',
        filename: 'giggl-complete-schema.sql',
        code: `-- ====================================================================
-- GIGGL COMPLETE MARKETPLACE DATABASE SCHEMA (20 ENTITIES)
-- ====================================================================

-- 1. DISTRICTS
CREATE TABLE public.districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  regional_name VARCHAR(100), -- Tamil translations (e.g. சென்னை)
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 2. CATEGORIES
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  slug VARCHAR(100) NOT NULL UNIQUE,
  icon_name VARCHAR(50),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 3. STREETS
CREATE TABLE public.streets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  district_id UUID REFERENCES public.districts(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE NOT NULL,
  name VARCHAR(150) NOT NULL,
  theme_color VARCHAR(20) DEFAULT '#f59e0b', -- Visual customization code
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(district_id, category_id) -- One dedicated street per category per district
);

-- 4. SELLER TIERS ENUM
CREATE TYPE seller_tier AS ENUM ('SILVER', 'GOLD', 'PLATINUM', 'DIAMOND');

-- 5. SHOPS (With dynamic tier scaling)
CREATE TABLE public.shops (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  owner_name VARCHAR(150) NOT NULL,
  business_name VARCHAR(150) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  description TEXT,
  logo_url TEXT,
  banner_url TEXT,
  tier seller_tier DEFAULT 'SILVER' NOT NULL, -- Tier affecting shop size & design
  is_verified BOOLEAN DEFAULT FALSE,
  rating DECIMAL(3,2) DEFAULT 0.00,
  review_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 6. SHOP_LOCATIONS (Placed inside streets)
CREATE TABLE public.shop_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE UNIQUE,
  street_id UUID REFERENCES public.streets(id) ON DELETE SET NULL,
  building_slot INTEGER NOT NULL, -- Logical grid alignment (e.g. 1 to 20)
  latitude DECIMAL(9,6),
  longitude DECIMAL(9,6),
  address TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 7. SHOP_MEDIA (Pinterest, YouTube, Reels)
CREATE TYPE media_type AS ENUM ('PHOTO', 'VIDEO', 'REEL');

CREATE TABLE public.shop_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  type media_type NOT NULL,
  url TEXT NOT NULL,
  thumbnail_url TEXT,
  title VARCHAR(150),
  description TEXT,
  views_count INTEGER DEFAULT 0,
  likes_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 8. PACKAGE TIERS ENUM
CREATE TYPE package_tier AS ENUM ('BASIC', 'STANDARD', 'PREMIUM', 'CUSTOM');

-- 9. PACKAGES
CREATE TABLE public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  tier package_tier DEFAULT 'STANDARD' NOT NULL, -- Price-card classification
  title VARCHAR(150) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  advance_payment_percentage DECIMAL(5,2) DEFAULT 20.00, -- Advance required
  delivery_timeline VARCHAR(100),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 10. BOOKINGS
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL NOT NULL,
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  package_id UUID REFERENCES public.packages(id) ON DELETE SET NULL NOT NULL,
  booking_date DATE NOT NULL,
  event_time TIME,
  location_details TEXT,
  total_amount DECIMAL(10,2) NOT NULL,
  advance_amount DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 11. BOOKING_STATUS
CREATE TYPE status_type AS ENUM ('INITIATED', 'PENDING_ADVANCE', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'DISPUTED');

CREATE TABLE public.booking_status (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL,
  status status_type DEFAULT 'INITIATED' NOT NULL,
  notes TEXT,
  changed_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 12. REVIEWS (Booking-locked, completed transactions only)
CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE UNIQUE NOT NULL, -- Strict 1 review per booking
  customer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 13. REVIEW_IMAGES
CREATE TABLE public.review_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID REFERENCES public.reviews(id) ON DELETE CASCADE NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 14. CHAT_ROOMS
CREATE TABLE public.chat_rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(customer_id, shop_id)
);

-- 15. MESSAGES
CREATE TABLE public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chat_room_id UUID REFERENCES public.chat_rooms(id) ON DELETE CASCADE NOT NULL,
  sender_id UUID REFERENCES auth.users(id) NOT NULL,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 16. WALLETS (For escrow management)
CREATE TABLE public.wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  balance DECIMAL(12,2) DEFAULT 0.00 NOT NULL,
  currency VARCHAR(10) DEFAULT 'INR' NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 17. PAYMENTS
CREATE TYPE payment_gateway AS ENUM ('RAZORPAY', 'STRIPE', 'GIGGL_WALLET');
CREATE TYPE payment_state AS ENUM ('PENDING', 'SUCCESS', 'FAILED', 'REFUNDED');

CREATE TABLE public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  gateway payment_gateway NOT NULL,
  gateway_transaction_id VARCHAR(150),
  state payment_state DEFAULT 'PENDING' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 18. TRANSACTIONS (Wallet ledgers)
CREATE TYPE transaction_category AS ENUM ('ESCROW_HOLD', 'ESCROW_RELEASE', 'WALLET_FUND', 'REFUND', 'PAYOUT');

CREATE TABLE public.transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wallet_id UUID REFERENCES public.wallets(id) ON DELETE CASCADE NOT NULL,
  amount DECIMAL(10,2) NOT NULL, -- Positive for credits, negative for debits
  category transaction_category NOT NULL,
  reference_id UUID, -- Links to bookings, payments or payouts
  description VARCHAR(250),
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 19. NOTIFICATIONS
CREATE TYPE notification_type AS ENUM ('BOOKING_ACCEPTED', 'PAYMENT_SUCCESS', 'SELLER_REPLIED', 'REVIEW_REQUEST');

CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  type notification_type NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 20. KNOWLEDGE_BASE
CREATE TABLE public.knowledge_base (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(250) NOT NULL,
  slug VARCHAR(250) NOT NULL UNIQUE,
  content TEXT NOT NULL,
  category VARCHAR(100) NOT NULL, -- e.g. Customer, Vendor, Admin
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 21. FAQ (linked to knowledge base)
CREATE TABLE public.faq (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  knowledge_base_id UUID REFERENCES public.knowledge_base(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- 22. VENDOR_GUIDES (Tutorial manuals)
CREATE TABLE public.vendor_guides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(250) NOT NULL,
  content TEXT NOT NULL,
  video_url TEXT, -- Explanatory tutorial video
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- ====================================================================
-- BUSINESS VERIFICATION TRIGGERS & CONSTRAINTS
-- ====================================================================

-- Trigger: Enforce that only COMPLETED bookings can be reviewed
CREATE OR REPLACE FUNCTION public.check_booking_completed_before_review()
RETURNS TRIGGER AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM public.booking_status bs
    WHERE bs.booking_id = NEW.booking_id AND bs.status = 'COMPLETED'
  ) THEN
    RAISE EXCEPTION 'Constraint Violation: Reviews are strictly locked to completed service bookings.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_verify_completed_booking_review
  BEFORE INSERT ON public.reviews
  FOR EACH ROW
  EXECUTE FUNCTION public.check_booking_completed_before_review();

-- ====================================================================
-- SEED PERFORMANCE INDEXES
-- ====================================================================
CREATE INDEX idx_streets_lookup ON public.streets(district_id, category_id);
CREATE INDEX idx_shop_loc_street ON public.shop_locations(street_id);
CREATE INDEX idx_media_shop ON public.shop_media(shop_id, type);
CREATE INDEX idx_bookings_lookup ON public.bookings(customer_id, shop_id);
CREATE INDEX idx_messages_room ON public.messages(chat_room_id, created_at DESC);
CREATE INDEX idx_reviews_shop ON public.reviews(shop_id);
CREATE INDEX idx_notifications_user ON public.notifications(user_id, is_read);`
      }
    ]
  },
  {
    id: 'folder-structure',
    title: 'Complete Mobile Folder Structure',
    icon: 'FolderTree',
    summary: 'Sleek, modular folder tree mapping files, routers, stores, and media elements across all 17 entities.',
    contentMarkdown: `### 5. Expo Router Phase 2 Directory Map

To incorporate wallets, payments, chatrooms, bookings, and help desks, our folder layout is organized into sub-modules under standard file-based route blocks.

The architecture emphasizes clear separation of visual concerns, keeping complex map computations away from standard profile states.`,
    codeBlocks: [
      {
        language: 'text',
        filename: 'expo-router-p2-tree.txt',
        code: `giggl-mobile-app/
├── app/                           # Expo Router Root
│   ├── _layout.tsx                # Context providers (Zustand, Query, Razorpay)
│   ├── index.tsx                  # Gateway & Splash router
│   ├── (auth)/                    # Dual-Role OTP Portal
│   ├── (customer)/                # Customer Experience
│   │   ├── _layout.tsx            # Bottom tab controller
│   │   ├── district.tsx           # TN Visual Hub selection
│   │   ├── street/[id].tsx        # Street canvas (District -> Category -> Street)
│   │   ├── shop/[id].tsx          # 4-Tab Immersive Shop Profile
│   │   │   ├── photos.tsx         # Pinterest Masonry view
│   │   │   ├── videos.tsx         # YouTube-style movie theater view
│   │   │   ├── reels.tsx          # Instagram-style vertical swiper
│   │   │   └── profile.tsx        # Details, Packages, Ratings, and Booking Buttons
│   │   ├── bookings/              # Customer Booking Hub
│   │   │   ├── new.tsx            # Appointment form & schedule selector
│   │   │   ├── [id].tsx           # Active booking detail status & Razorpay Advance gate
│   │   │   └── index.tsx          # Past schedules & upcoming ledgers
│   │   ├── chat/                  # Customer Communication Hub
│   │   │   ├── room/[id].tsx      # Encrypted messenger portal
│   │   │   └── index.tsx          # Active thread folders
│   │   ├── wallet.tsx             # Customer Wallet Ledger & top-up module
│   │   └── helpdesk/              # FAQ & Knowledge Base Reader
│   │       ├── faq.tsx            # Interactive category lists
│   │       └── guides.tsx         # Guides lookup
│   ├── (seller)/                  # Partner Shop dashboard
│   │   ├── register.tsx           # Multi-step KYC & Street positioning registry
│   │   ├── dashboard.tsx          # Quick stat widgets
│   │   ├── catalog.tsx            # Package rates & deliverables manager
│   │   ├── scheduler.tsx          # Service calendars
│   │   ├── wallet.tsx             # Earnings, commission balances, & payout ledgers
│   │   └── help/                  # Vendor guides & tutorial logs
│   └── admin/                     # Administrative Control Suite
└── src/                           # Shared Service Infrastructure
    ├── components/
    │   ├── CityCanvas/            # Lottie particles, street buildings & slots
    │   ├── PinterestGrid/         # Column height modular list
    │   ├── YouTubeCinema/         # Widescreen cinematic player container
    │   └── ReelSwiper/            # Fast hardware-accelerated swiping feed
    ├── store/                     # Zustand central state managers
    │   ├── walletStore.ts         # Ledgers & transactions cache
    │   ├── chatStore.ts           # Messages & notifications triggers
    │   └── bookingStore.ts        # Dynamic schedules & status trackers
    └── services/
        └── razorpay.ts            # Payment processor APIs`
      }
    ]
  },
  {
    id: 'storage-architecture',
    title: 'Supabase Storage Architecture',
    icon: 'Shield',
    summary: 'Cloud storage buckets, security levels, and dynamic presigned URL configurations.',
    contentMarkdown: `### 6. Storage Bucket Taxonomy & Security Levels

The complete Giggl marketplace requires high-performance content delivery network (CDN) structures to support Pinterest, YouTube, and Instagram-style assets, while preserving bulletproof encryption for personal KYC data.

We define three major storage divisions inside Supabase Storage:

| Bucket Name | Target Assets | Access Level | Cache TTL | Security Rule |
| :--- | :--- | :--- | :--- | :--- |
| **\`seller-branding\`** | Logos, Banners | Public | 30 Days | Anyone can read. Authenticated seller can write their folder path. |
| **\`seller-media\`** | Pinterest Photos, YouTube Thumbnails, Reels | Public / CDN | 1 Year | Distributed via edge network. Owners upload. Admin has delete overrides. |
| **\`seller-documents\`** | Aadhaar Cards, PAN Cards, GST Papers | Private | Disabled | Strictly blocked. Visible only to uploading seller and verified admins via 5-min presigned JWT tokens. |

---

### 7. RLS Storage Policies

\`\`\`sql
-- 1. Enable secure upload on seller-media bucket
CREATE POLICY "Sellers can upload media"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'seller-media' AND
    auth.uid()::text = (storage.foldername(name))[1]
  );

-- 2. Restrict documents bucket exclusively
CREATE POLICY "Strict KYC isolation"
  ON storage.objects FOR SELECT
  USING (
    bucket_id = 'seller-documents' AND (
      auth.uid()::text = (storage.foldername(name))[1] OR
      public.is_admin()
    )
  );
\`\`\``
  },
  {
    id: 'implementation-plan',
    title: 'Phase 2 Step-by-Step Plan',
    icon: 'ListChecks',
    summary: 'Meticulous 6-Milestone technical roadmap transitioning from Phase 1 to full implementation.',
    contentMarkdown: `### 8. Phase 2 Implementation Roadmap

Following the approval of our redesigned schema and folder layout, the Phase 2 implementation plan is structured into **6 clear, sequential milestones**, designed for clean construction and robust validation.

---

#### Milestone 1: Relational Database & Migration
*   **Tasks**:
    1.  Deploy complete PostgreSQL schema update with 20 tables and custom enums (\`seller_tier\`, \`package_tier\`, \`media_type\`, \`status_type\`, \`payment_gateway\`, \`payment_state\`, \`transaction_category\`, \`notification_type\`).
    2.  Configure table structures for \`reviews\`, \`review_images\`, and \`notifications\`.
    3.  Set up foreign key constraints, index keys, and sync triggers on Supabase.
    4.  Install the transactional DB function constraint check trigger block (\`trg_verify_completed_booking_review\`).
    5.  Seed baseline Tamil Nadu districts (Chennai, Coimbatore, Madurai, Salem, Trichy, Erode, Tirunelveli), category definitions, and default vendor guide tutorials.
*   **Verification**: Run schema consistency checkers. Verify file-writing permissions on all buckets. Try creating an unauthorized review without a completed booking to ensure the trigger blocks it.

#### Milestone 2: City Street Canvas Engine (District ➔ Category ➔ Street ➔ Building Slot)
*   **Tasks**:
    1.  Build district selection router linking dynamically to category sliders covering 7 Tamil Nadu cities.
    2.  Create physical 2.5D visual avenue component representing the 6 category streets (e.g. Photography Street, Catering Street).
    3.  Distribute verified shop buildings along grid slot coordinates based on \`shop_locations.building_slot\` values.
    4.  Apply dynamic building styling based on the seller tier (Silver ➔ Small Shop, Gold ➔ Medium Shop, Platinum ➔ Premium Shop, Diamond ➔ Mega Landmark).
    5.  Animate environmental items (transit bus, yellow yellow road yellow divider yellow lines, district heritage entry gates, city landmark backgrounds).
*   **Verification**: Ensure smooth 60fps canvas panning and tap events correctly redirecting to building IDs. Check that Gold tiers render double-story storefronts while Silver tiers render single-story structures.

#### Milestone 3: Immersive 4-Tab Profile Visualizer & Tiered Packages
*   **Tasks**:
    1.  **Tab 1 (Photos)**: Construct Pinterest-style columns with dynamic grid heights and full-screen viewers.
    2.  **Tab 2 (Videos)**: Integrate 16:9 widescreen layout with embedded video structures.
    3.  **Tab 3 (Reels)**: Build vertical hardware-accelerated 9:16 vertical video swipe containers.
    4.  **Tab 4 (Profile)**: Place detailed branding components, ratings, transaction controls, and the **Tiered Package Comparison Matrix** (Basic, Standard, Premium, Custom comparison rules).
    5.  **Review System**: Place transaction-locked review forms checking database logs for \`COMPLETED\` status prior to enabling user entry.
*   **Verification**: Test rapid tab transitions under low-memory parameters. Verify carousel animations. Confirm review block states.

#### Milestone 4: Real-time Message Engine & Notifications
*   **Tasks**:
    1.  Initialize \`chat_rooms\` unique relationships mapping customers to sellers.
    2.  Create active threads list showing message counts and typing states.
    3.  Integrate Supabase Realtime listeners inside \`messages\` tables to stream instant message bubbles.
    4.  Integrate the notifications table dispatching real-time notifications for \`BOOKING_ACCEPTED\`, \`PAYMENT_SUCCESS\`, \`SELLER_REPLIED\`, and \`REVIEW_REQUEST\`.
*   **Verification**: Launch concurrent simulator threads. Verify message order. Send mock chat messages and ensure notifications are generated correctly.

#### Milestone 5: Booking Engine, Wallets, & Escrow ledgers
*   **Tasks**:
    1.  Develop appointment schedule picker linked to specific packages.
    2.  Implement Razorpay checkout service on advance percentages (e.g., 20%).
    3.  Configure ledger ledgers updating customer wallets and holding escrow balances.
    4.  Establish status workflow tracking booking transitions (Initiated ➔ Confirmed ➔ Completed).
    5.  Automatically trigger the Review Request notification 24 hours post-completion.
*   **Verification**: Perform end-to-end booking transactions. Assert ledger entries equal total deposit amounts.

#### Milestone 6: Helpdesk FAQ & Vendor Guides
*   **Tasks**:
    1.  Develop interactive buyer help center showing categories and FAQs.
    2.  Build seller tutorial hub streaming vendor training guides and instruction videos.
    3.  Embed support request forms routing directly to Giggl Admin queues.
*   **Verification**: Validate global knowledge base queries and verify video player stability.`
  },
  {
    id: 'module-1-plan',
    title: 'Module 1: Auth & Role Detection Code & Plan',
    icon: 'Shield',
    summary: 'Comprehensive folder map, complete code assets, DB triggers, and testing protocols for the Expo + Zustand + Supabase Auth Engine.',
    contentMarkdown: `### Module 1: Authentication & Role Detection

This module implements a production-grade, secure, and bulletproof user session and role management engine for Giggl using **Supabase Auth** and a reactive **Zustand** client-side state store. It handles custom-role redirections (Customer, Seller, Admin) during startup and prevents unauthorized page transitions via Route Guards.

---

### 1. Unified Mobile Folder Structure
The directory layout under Expo Router (SDK 53) isolates auth concerns and handles route redirection automatically:

\`\`\`text
giggl-mobile-app/
├── app/                           # Expo Router Root Directory
│   ├── _layout.tsx                # Global Router Root (Zustand provider + Auth listener)
│   ├── index.tsx                  # Root Switchboard / Splash Redirector
│   ├── (auth)/                    # Unified Authentication Group
│   │   ├── _layout.tsx            # Auth Layout (Configures headerless stack view)
│   │   ├── entry.tsx              # Role Entry Selection Screen (Customer vs. Seller)
│   │   ├── customer-login.tsx     # OTP / Password login for Customers
│   │   └── seller-login.tsx       # OTP / Password login for Partner Sellers
│   ├── (customer)/                # Customer Experience Tabs Layout
│   │   └── _layout.tsx            # Verifies role === 'CUSTOMER', else redirects
│   ├── (seller)/                  # Seller Partner Dashboard Layout
│   │   └── _layout.tsx            # Verifies role === 'SELLER', else redirects
│   └── admin/                     # Admin Console Layout
│       └── _layout.tsx            # Verifies role === 'ADMIN', else redirects
└── src/                           # Shared Business Logic & Services
    ├── lib/
    │   └── supabase.ts            # Configures Supabase Client with storage keys
    ├── store/
    │   └── authStore.ts           # State machine for current session & role cache
    └── hooks/
        └── useAuth.ts             # Clean interface hook wrapping authentication events
\`\`\`

---

### 2. Core Database Schema & Setup Queries
To facilitate instant role detection, we maintain user profile records synchronized with Supabase's internal auth table (\`auth.users\`).

\`\`\`sql
-- A. Create Roles Enum
CREATE TYPE user_role AS ENUM ('CUSTOMER', 'SELLER', 'ADMIN');

-- B. Create Central User Profiles table to manage roles and metadata
CREATE TABLE public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email VARCHAR(255) NOT NULL UNIQUE,
  role user_role DEFAULT 'CUSTOMER' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- C. Enable Row Level Security (RLS) on Profiles
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to user profiles"
  ON public.user_profiles FOR SELECT
  TO authenticated, anon
  USING (true);

CREATE POLICY "Allow users to update their own profiles"
  ON public.user_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id);

-- D. PostgreSQL Trigger: Sync auth.users with public.user_profiles automatically
CREATE OR REPLACE FUNCTION public.handle_new_user_signup()
RETURNS TRIGGER AS $$
DECLARE
  assigned_role user_role := 'CUSTOMER';
BEGIN
  -- Set admin dynamically for the specific administrative email
  IF NEW.email = 'sivachalam59@gmail.com' THEN
    assigned_role := 'ADMIN';
  -- Set seller if specified in raw metadata during sign up (metadata metadata)
  ELSIF (NEW.raw_user_meta_data->>'is_seller')::boolean = true THEN
    assigned_role := 'SELLER';
  END IF;

  INSERT INTO public.user_profiles (id, email, role)
  VALUES (NEW.id, NEW.email, assigned_role);
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER trg_sync_user_signup
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user_signup();
\`\`\`

---

### 3. Installation Commands
Before launching the development workflow, install the critical, type-safe runtime libraries:

\`\`\`bash
# 1. Install Zustand for lightweight global state management
npm install zustand

# 2. Install Supabase JS Client
npm install @supabase/supabase-js

# 3. Install Expo Secure Store for secure keychain storage on iOS and Android
npx expo install expo-secure-store

# 4. Install essential helper for JWT decoding & navigation
npm install jwt-decode
\`\`\`

---

### 4. Secure Environment Variables Configuration
Configure the secure keys inside your local root environment file. Do not commit actual secrets to production version control.

\`\`\`env
# Local Environment Configuration (.env)
EXPO_PUBLIC_SUPABASE_URL=https://rywsem5k3y7caovbrmnh5x.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ5d3NlbTVrM3k3Y2FvdmJybW5oNXgiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTcwNTA0NjA0NCwiZXhwIjoyMDIwNjA0MDQ0fQ.xxx
\`\`\`

---

### 5. Robust Verification & Testing Protocols

Follow these structural testing routines inside the emulator to confirm 100% compliance:

1.  **Splash Transition Protocol**:
    *   Initialize the emulator. Validate that the Splash logo displays for exactly 2000ms.
    *   Verify the loading spinner animates, transitioning cleanly to the Entry selector screen.
2.  **District Administrator Detection**:
    *   Sign in using the administrative email address \`sivachalam59@gmail.com\`.
    *   Verify that the trigger successfully assigns the \`ADMIN\` role.
    *   Assert that the router overrides standard flows and navigates immediately to the Secure Administrator Panel.
3.  **Customer Isolation Routing**:
    *   Sign in with a standard email (e.g., \`customer@gmail.com\`).
    *   Verify immediate routing to the active **Tamil Nadu Immersive Districts selection** workspace.
    *   Attempt to access \`/admin\` directly. Confirm that the Route Guard intercepts and redirects back to the customer homepage.
4.  **Seller Verification Flow**:
    *   Sign in with a partner email (e.g., \`lensmaster@gmail.com\`).
    *   Verify the system boots into the registration screen if pending verification, or into the seller analytics center if approved.`,
    codeBlocks: [
      {
        language: 'typescript',
        filename: 'src/lib/supabase.ts',
        code: `import 'react-native-url-polyfill/auto';
import * as SecureStore from 'expo-secure-store';
import { createClient } from '@supabase/supabase-js';

// Custom Storage adapter mapping Supabase Session persistence securely to Expo Keychain SecureStore
const ExpoSecureStoreAdapter = {
  getItem: async (key: string) => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string) => {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (e) {
      // Graceful fallback
    }
  },
  removeItem: async (key: string) => {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch {
      // Graceful fallback
    }
  },
};

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});`
      },
      {
        language: 'typescript',
        filename: 'src/store/authStore.ts',
        code: `import { create } from 'zustand';
import { Session, User } from '@supabase/supabase-js';
import { supabase } from '../lib/supabase';

export type UserRole = 'CUSTOMER' | 'SELLER' | 'ADMIN';

interface AuthState {
  session: Session | null;
  user: User | null;
  role: UserRole | null;
  isLoading: boolean;
  error: string | null;
  setSession: (session: Session | null) => Promise<void>;
  fetchUserRole: (userId: string) => Promise<UserRole>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  user: null,
  role: null,
  isLoading: true,
  error: null,

  setSession: async (session) => {
    if (!session) {
      set({ session: null, user: null, role: null, isLoading: false });
      return;
    }

    set({ session, user: session.user, isLoading: true });
    
    try {
      const role = await get().fetchUserRole(session.user.id);
      set({ role, isLoading: false, error: null });
    } catch (err: any) {
      set({ role: 'CUSTOMER', isLoading: false, error: err?.message || 'Failed to sync profile role' });
    }
  },

  fetchUserRole: async (userId) => {
    const { data, error } = await supabase
      .from('user_profiles')
      .select('role')
      .eq('id', userId)
      .single();

    if (error || !data) {
      throw new Error(error?.message || 'Profile record not found');
    }

    return data.role as UserRole;
  },

  logout: async () => {
    set({ isLoading: true });
    await supabase.auth.signOut();
    set({ session: null, user: null, role: null, isLoading: false, error: null });
  }
}));`
      },
      {
        language: 'typescript',
        filename: 'app/_layout.tsx',
        code: `import React, { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../src/store/authStore';
import { supabase } from '../src/lib/supabase';

export default function RootLayout() {
  const { session, role, isLoading, setSession } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  // A. Initialize Session Listeners
  useEffect(() => {
    // Check current active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Stream state transitions (Sign-in, sign-out, token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // B. Enforce Strict Route Guards
  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';
    const inCustomerGroup = segments[0] === '(customer)';
    const inSellerGroup = segments[0] === '(seller)';
    const inAdminGroup = segments[0] === 'admin';

    if (!session) {
      // User is offline. Force-route to landing selection if they attempt authorized screens
      if (!inAuthGroup) {
        router.replace('/(auth)/entry');
      }
    } else {
      // User is online. Route based on verified role
      if (role === 'ADMIN') {
        if (!inAdminGroup) {
          router.replace('/admin/dashboard');
        }
      } else if (role === 'SELLER') {
        if (!inSellerGroup) {
          router.replace('/(seller)/dashboard');
        }
      } else {
        // Customer
        if (!inCustomerGroup) {
          router.replace('/(customer)/district');
        }
      }
    }
  }, [session, role, isLoading, segments]);

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="(auth)" />
      <Stack.Screen name="(customer)" />
      <Stack.Screen name="(seller)" />
      <Stack.Screen name="admin" />
    </Stack>
  );
}`
      },
      {
        language: 'typescript',
        filename: 'app/index.tsx',
        code: `import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../src/store/authStore';

export default function SplashScreen() {
  const [isReady, setIsReady] = useState(false);
  const { isLoading } = useAuthStore();
  const router = useRouter();

  // Ensure high-fidelity splash branding remains visible for exactly 2000ms
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#020617', alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 80, height: 80, backgroundColor: '#f59e0b', borderRadius: 24, alignItems: 'center', justifyContent: 'center', elevation: 5 }}>
        <Text style={{ fontSize: 40, fontWeight: 'bold', color: '#0f172a' }}>G</Text>
      </View>
      
      <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#f8fafc', marginTop: 16 }}>
        Giggl<Text style={{ color: '#f59e0b' }}>.</Text>
      </Text>
      <Text style={{ fontSize: 12, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: 1.5, marginTop: 4 }}>
        Tamil Nadu Immersive Marketplace
      </Text>

      <View style={{ marginTop: 40, flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <ActivityIndicator size="small" color="#f59e0b" />
        <Text style={{ fontSize: 10, color: '#f59e0b', fontWeight: 'bold', textTransform: 'uppercase' }}>
          Loading City Canvas
        </Text>
      </View>
    </View>
  );
}`
      }
    ]
  },
  {
    id: 'module-2-plan',
    title: 'Module 2: Verification & Admin Approvals',
    icon: 'FileCheck',
    summary: 'Comprehensive folder map, complete database SQL, private storage buckets, Zustand store, and complete verification screens.',
    contentMarkdown: `### Module 2: Seller Verification & Admin Approval Workflow

This module implements the complete onboarding verification and administrative gatekeeping subsystem of the **Giggl Tamil Nadu Marketplace**. It ensures all participating sellers are thoroughly vetted via secure KYC documents (Aadhaar, PAN) before physical slots are provisioned for them on the 2.5D City Canvas.

---

### 1. High-Fidelity Folder Structure
The directory layout under Expo Router (SDK 53) isolates verification, private storage interactions, and the administrative dashboard:

\`\`\`text
giggl-mobile-app/
├── app/                           # Expo Router Root
│   ├── (seller)/                  # Seller Workspace Group
│   │   ├── _layout.tsx            # Role checks & verification route guard
│   │   └── dashboard.tsx          # Real-time state-dependent control panel
│   └── admin/                     # Ops Management Console Group
│       ├── _layout.tsx            # Confirms role === 'ADMIN', blocks intruders
│       └── dashboard.tsx          # Master review console (Approve / Reject / Changes)
└── src/                           # Core shared packages
    ├── services/
    │   └── verificationService.ts # File uploads & database transaction queries
    └── store/
        └── verificationStore.ts   # Syncs onboarding queues & active profile
\`\`\`

---

### 2. Relational Database SQL Schema
Deploy the following PostgreSQL tables, constraints, transaction logs, RLS policies, and indexing optimization rules directly on Supabase.

\`\`\`sql
-- A. Create Custom Enums for Verification
DO $$ BEGIN
    CREATE TYPE verification_status AS ENUM ('PENDING', 'APPROVED', 'REJECTED', 'CHANGES_REQUESTED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- B. Create Seller Verification Profile Table
CREATE TABLE public.seller_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  business_name VARCHAR(150) NOT NULL,
  owner_name VARCHAR(150) NOT NULL,
  phone_number VARCHAR(150) NOT NULL,
  district VARCHAR(100) NOT NULL,
  category VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  logo_url TEXT,
  banner_url TEXT,
  aadhaar_url TEXT NOT NULL,
  pan_url TEXT NOT NULL,
  gst_number VARCHAR(150),
  status verification_status DEFAULT 'PENDING' NOT NULL,
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- C. Create Verification Audit Log Table (Historical Traceability)
CREATE TABLE public.verification_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  seller_id UUID REFERENCES public.seller_profiles(id) ON DELETE CASCADE NOT NULL,
  admin_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  previous_status verification_status,
  new_status verification_status NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- D. Configure Row Level Security (RLS)
ALTER TABLE public.seller_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verification_logs ENABLE ROW LEVEL SECURITY;

-- E. Custom Security Policies
-- Allow users to see their own profile status
CREATE POLICY "Sellers can view own profile"
  ON public.seller_profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

-- Allow users to insert their draft profile
CREATE POLICY "Sellers can register own profile"
  ON public.seller_profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Allow users to update their profile ONLY if changes are requested
CREATE POLICY "Sellers can update profile under correction"
  ON public.seller_profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id AND status = 'CHANGES_REQUESTED')
  WITH CHECK (auth.uid() = id);

-- Full access granted to administrators
CREATE POLICY "Admins have total profile authority"
  ON public.seller_profiles FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.user_profiles
      WHERE user_profiles.id = auth.uid() AND user_profiles.role = 'ADMIN'
    )
  );

-- Verification Logs security rules
CREATE POLICY "Sellers can inspect own logs"
  ON public.verification_logs FOR SELECT
  TO authenticated
  USING (seller_id = auth.uid());

-- Admins have total logs access
CREATE POLICY "Admins have total logs access"
  ON public.verification_logs FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.user_profiles
      WHERE user_profiles.id = auth.uid() AND user_profiles.role = 'ADMIN'
    )
  );

-- F. Performance Indexes
CREATE INDEX idx_seller_profiles_status ON public.seller_profiles(status);
CREATE INDEX idx_verification_logs_seller ON public.verification_logs(seller_id);
\`\`\`

---

### 3. Storage Bucket Configuration & Secure Uploads
Set up the following storage structure. Aadhaar and PAN documents must reside in an encrypted private space, while logos/banners are open to public CDNs.

#### A. Bucket Structure & Settings
1.  **Bucket 1**: \`seller-branding\`
    *   **Public Access**: True (Generates immediate public URLs for app cards)
    *   **Folder format**: \`{user_id}/logo.png\`, \`{user_id}/banner.png\`
2.  **Bucket 2**: \`seller-documents\`
    *   **Public Access**: False (Private encryption enabled)
    *   **Folder format**: \`{user_id}/aadhaar.pdf\`, \`{user_id}/pan.pdf\`

#### B. Storage RLS Rules
\`\`\`sql
-- 1. Branding Bucket RLS (Public Select, Auth-locked upload)
CREATE POLICY "Branding Public Read Access"
  ON storage.objects FOR SELECT
  TO public
  USING (bucket_id = 'seller-branding');

CREATE POLICY "Branding Seller Write Permission"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'seller-branding' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

-- 2. Sensitive Credentials Bucket RLS (Private Select, Admin Bypass)
CREATE POLICY "Credentials Secure Upload"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'seller-documents' AND
    (storage.foldername(name))[1] = auth.uid()::text
  );

CREATE POLICY "Credentials Authorized Read Access"
  ON storage.objects FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'seller-documents' AND (
      (storage.foldername(name))[1] = auth.uid()::text OR
      EXISTS (
        SELECT 1 FROM public.user_profiles
        WHERE user_profiles.id = auth.uid() AND user_profiles.role = 'ADMIN'
      )
    )
  );
\`\`\`

---

### 4. Robust Verification & Testing Protocols

Ensure the following operational paths are validated to guarantee flawless execution:

1.  **Multi-step Onboarding Validation**:
    *   Sign in with a new partner seller email.
    *   Proceed through the steps of the onboarding wizard. Try to submit without attaching documents. Assert that the validation engine stops navigation.
    *   Complete and submit the application. Verify that status switches to **PENDING** immediately.
2.  **The Wait-Room & Locker Isolation**:
    *   Confirm that while the profile is **PENDING**, the "Create Shop" button remains disabled, and the screen is locked inside the appraisal status view.
    *   Attempt to bypass and access customer streets. Verify the Route Guard rejects access.
3.  **Administrator Correction Workflow (Changes Requested)**:
    *   Sign in as the admin (\`sivachalam59@gmail.com\`).
    *   Navigate to the Ops Backoffice dashboard. View the pending files.
    *   Trigger "Request Changes" and write: *"Aadhaar is blurry, please re-upload."*
    *   Re-login as the seller. Verify that the UI redirects back to the wizard, populating previous draft variables, and displays the administrative instructions prominently.
4.  **Admin Approval / Action Block**:
    *   Admin selects "Approve" for the seller file.
    *   Verify that the seller dashboard automatically unlocks the full **"Create Shop"** functional layout.`,
    codeBlocks: [
      {
        language: 'typescript',
        filename: 'src/store/verificationStore.ts',
        code: `import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export type VerificationStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CHANGES_REQUESTED';

export interface SellerProfile {
  id: string;
  business_name: string;
  owner_name: string;
  phone_number: string;
  district: string;
  category: string;
  description: string;
  logo_url?: string;
  banner_url?: string;
  aadhaar_url: string;
  pan_url: string;
  gst_number?: string;
  status: VerificationStatus;
  admin_notes?: string;
  created_at?: string;
  updated_at?: string;
}

interface VerificationState {
  activeProfile: SellerProfile | null;
  pendingSellers: SellerProfile[];
  approvedSellers: SellerProfile[];
  rejectedSellers: SellerProfile[];
  isLoading: boolean;
  error: string | null;

  fetchVerificationStatus: (userId: string) => Promise<SellerProfile | null>;
  submitVerification: (userId: string, data: Omit<SellerProfile, 'id' | 'status'>) => Promise<void>;
  fetchAdminQueues: () => Promise<void>;
  approveSeller: (sellerId: string, adminId: string, notes?: string) => Promise<void>;
  rejectSeller: (sellerId: string, adminId: string, notes: string) => Promise<void>;
  requestChanges: (sellerId: string, adminId: string, notes: string) => Promise<void>;
}

export const useVerificationStore = create<VerificationState>((set, get) => ({
  activeProfile: null,
  pendingSellers: [],
  approvedSellers: [],
  rejectedSellers: [],
  isLoading: false,
  error: null,

  fetchVerificationStatus: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('seller_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error && error.code !== 'PGRST116') { // PGRST116 is empty result code
        throw error;
      }

      set({ activeProfile: data || null, isLoading: false });
      return data || null;
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      return null;
    }
  },

  submitVerification: async (userId, data) => {
    set({ isLoading: true, error: null });
    try {
      const payload = {
        id: userId,
        ...data,
        status: 'PENDING',
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('seller_profiles')
        .upsert(payload);

      if (error) throw error;
      
      set({ activeProfile: payload as any, isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  fetchAdminQueues: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('seller_profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const profiles = (data || []) as SellerProfile[];
      set({
        pendingSellers: profiles.filter(p => p.status === 'PENDING'),
        approvedSellers: profiles.filter(p => p.status === 'APPROVED'),
        rejectedSellers: profiles.filter(p => p.status === 'REJECTED' || p.status === 'CHANGES_REQUESTED'),
        isLoading: false
      });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  approveSeller: async (sellerId, adminId, notes = '') => {
    set({ isLoading: true, error: null });
    try {
      // 1. Update Profile Status
      const { error: profileError } = await supabase
        .from('seller_profiles')
        .update({ status: 'APPROVED', admin_notes: notes })
        .eq('id', sellerId);

      if (profileError) throw profileError;

      // 2. Log History Audit
      const { error: logError } = await supabase
        .from('verification_logs')
        .insert({
          seller_id: sellerId,
          admin_id: adminId,
          previous_status: 'PENDING',
          new_status: 'APPROVED',
          notes: notes
        });

      if (logError) throw logError;

      // 3. Refresh admin views locally
      await get().fetchAdminQueues();
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  rejectSeller: async (sellerId, adminId, notes) => {
    set({ isLoading: true, error: null });
    try {
      const { error: profileError } = await supabase
        .from('seller_profiles')
        .update({ status: 'REJECTED', admin_notes: notes })
        .eq('id', sellerId);

      if (profileError) throw profileError;

      const { error: logError } = await supabase
        .from('verification_logs')
        .insert({
          seller_id: sellerId,
          admin_id: adminId,
          previous_status: 'PENDING',
          new_status: 'REJECTED',
          notes: notes
        });

      if (logError) throw logError;
      await get().fetchAdminQueues();
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  requestChanges: async (sellerId, adminId, notes) => {
    set({ isLoading: true, error: null });
    try {
      const { error: profileError } = await supabase
        .from('seller_profiles')
        .update({ status: 'CHANGES_REQUESTED', admin_notes: notes })
        .eq('id', sellerId);

      if (profileError) throw profileError;

      const { error: logError } = await supabase
        .from('verification_logs')
        .insert({
          seller_id: sellerId,
          admin_id: adminId,
          previous_status: 'PENDING',
          new_status: 'CHANGES_REQUESTED',
          notes: notes
        });

      if (logError) throw logError;
      await get().fetchAdminQueues();
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  }
}));`
      },
      {
        language: 'typescript',
        filename: 'src/services/verificationService.ts',
        code: `import { supabase } from '../lib/supabase';

export const verificationService = {
  /**
   * Safe upload wrapper wrapping media-asset transfers for public and private spaces
   */
  async uploadFile(bucket: 'seller-branding' | 'seller-documents', userId: string, fileName: string, fileBlob: Blob): Promise<string> {
    const extension = fileName.split('.').pop() || 'png';
    const filePath = \`\${userId}/\${Date.now()}.\${extension}\`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, fileBlob, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) {
      throw error;
    }

    // Retrieve storage asset paths
    if (bucket === 'seller-branding') {
      const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
      return data.publicUrl;
    } else {
      // Returns secure private storage path to lock unauthorized view operations
      return filePath;
    }
  },

  /**
   * Fetch secure document decryption signature keys for authorized administrators
   */
  async getSecureDocumentUrl(filePath: string): Promise<string> {
    const { data, error } = await supabase.storage
      .from('seller-documents')
      .createSignedUrl(filePath, 300); // 5 Minutes temporary link

    if (error || !data) {
      throw new Error(error?.message || 'Access Denied: Private document signature failed.');
    }

    return data.signedUrl;
  }
};`
      },
      {
        language: 'typescript',
        filename: 'app/(seller)/_layout.tsx',
        code: `import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';
import { useVerificationStore } from '../../src/store/verificationStore';

export default function SellerLayout() {
  const { session, role, isLoading: authLoading } = useAuthStore();
  const { fetchVerificationStatus, activeProfile, isLoading: profileLoading } = useVerificationStore();
  const [isVetted, setIsVetted] = useState<boolean | null>(null);
  const router = useRouter();

  useEffect(() => {
    if (authLoading || !session) return;

    if (role !== 'SELLER') {
      // Intruders routed immediately back to customer home
      router.replace('/(customer)/district');
      return;
    }

    // Inspect user KYC enrollment statuses
    fetchVerificationStatus(session.user.id).then((profile) => {
      setIsVetted(true);
    });
  }, [session, role, authLoading]);

  if (authLoading || isVetted === null) {
    return (
      <View style={{ flex: 1, backgroundColor: '#020617', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#f59e0b" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="dashboard" />
    </Stack>
  );
}`
      },
      {
        language: 'typescript',
        filename: 'app/(seller)/dashboard.tsx',
        code: `import React, { useState } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { useAuthStore } from '../../src/store/authStore';
import { useVerificationStore } from '../../src/store/verificationStore';

export default function SellerDashboard() {
  const { user, logout } = useAuthStore();
  const { activeProfile, submitVerification, isLoading } = useVerificationStore();

  // Onboarding Wizard Draft Variables
  const [businessName, setBusinessName] = useState(activeProfile?.business_name || '');
  const [ownerName, setOwnerName] = useState(activeProfile?.owner_name || '');
  const [phone, setPhone] = useState(activeProfile?.phone_number || '');
  const [district, setDistrict] = useState(activeProfile?.district || 'Chennai');
  const [category, setCategory] = useState(activeProfile?.category || 'Photography & Videography');
  const [description, setDescription] = useState(activeProfile?.description || '');
  const [aadhaarUrl, setAadhaarUrl] = useState(activeProfile?.aadhaar_url || '');
  const [panUrl, setPanUrl] = useState(activeProfile?.pan_url || '');

  const handleSubmit = async () => {
    if (!user) return;
    try {
      await submitVerification(user.id, {
        business_name: businessName,
        owner_name: ownerName,
        phone_number: phone,
        district,
        category,
        description,
        aadhaar_url: aadhaarUrl || 'scanned_aadhaar.pdf',
        pan_url: panUrl || 'scanned_pan.pdf',
      });
    } catch (e) {
      // Catch exceptions
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#020617', padding: 24 }}>
      {/* 1. APP TITLE ACCENT */}
      <View style={{ marginBottom: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#f8fafc' }}>
          Seller <Text style={{ color: '#f59e0b' }}>Hub</Text>
        </Text>
        <TouchableOpacity onPress={logout} style={{ backgroundColor: '#1e293b', paddingHorizontal: 12, py: 6, borderRadius: 8 }}>
          <Text style={{ color: '#94a3b8', fontSize: 11, fontWeight: 'bold' }}>Sign Out</Text>
        </TouchableOpacity>
      </View>

      {/* 2. VERIFICATION STATUS BOARD CARD */}
      {!activeProfile ? (
        <View style={{ backgroundColor: '#0f172a', p: 16, borderRadius: 16, borderSize: 1, borderColor: '#1e293b', marginBottom: 24 }}>
          <Text style={{ color: '#f59e0b', fontSize: 14, fontWeight: 'bold', textTransform: 'uppercase', marginBottom: 4 }}>
            Verification Required
          </Text>
          <Text style={{ color: '#94a3b8', fontSize: 11, lineHeight: 16 }}>
            Please submit your structural KYC credentials. We will verify your company status within 2-4 hours.
          </Text>
        </View>
      ) : (
        <View style={{ 
          backgroundColor: activeProfile.status === 'APPROVED' ? '#022c22' : activeProfile.status === 'CHANGES_REQUESTED' ? '#451a03' : '#0f172a',
          padding: 16, 
          borderRadius: 16, 
          borderWidth: 1, 
          borderColor: activeProfile.status === 'APPROVED' ? '#059669' : activeProfile.status === 'CHANGES_REQUESTED' ? '#d97706' : '#1e293b',
          marginBottom: 24 
        }}>
          <Text style={{ 
            color: activeProfile.status === 'APPROVED' ? '#34d399' : activeProfile.status === 'CHANGES_REQUESTED' ? '#fbbf24' : '#f59e0b', 
            fontSize: 14, 
            fontWeight: 'bold', 
            textTransform: 'uppercase' 
          }}>
            Status: {activeProfile.status}
          </Text>
          {activeProfile.admin_notes && (
            <Text style={{ color: '#f1f5f9', fontSize: 12, marginTop: 8, fontStyle: 'italic', backgroundColor: '#00000033', padding: 8, borderRadius: 6 }}>
              Reviewer Notes: "{activeProfile.admin_notes}"
            </Text>
          )}

          {/* Create Shop Option Enabled / Disabled block */}
          <TouchableOpacity 
            disabled={activeProfile.status !== 'APPROVED'}
            style={{ 
              backgroundColor: activeProfile.status === 'APPROVED' ? '#10b981' : '#1e293b', 
              paddingVertical: 12, 
              borderRadius: 8, 
              alignItems: 'center', 
              marginTop: 16 
            }}
          >
            <Text style={{ color: activeProfile.status === 'APPROVED' ? '#020617' : '#475569', fontWeight: 'bold', fontSize: 12 }}>
              {activeProfile.status === 'APPROVED' ? '⚡ Create Shop Slot Now' : 'Create Shop (Awaiting Approval)'}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {/* 3. MULTI-STEP VERIFICATION FIELDS */}
      {(!activeProfile || activeProfile.status === 'CHANGES_REQUESTED') && (
        <View style={{ gap: 12, marginBottom: 40 }}>
          <Text style={{ color: '#f8fafc', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase' }}>Onboarding Registry</Text>
          
          <TextInput 
            placeholder="Business Name" 
            placeholderTextColor="#475569"
            value={businessName} 
            onChangeText={setBusinessName} 
            style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 12 }} 
          />
          <TextInput 
            placeholder="Owner Full Name" 
            placeholderTextColor="#475569"
            value={ownerName} 
            onChangeText={setOwnerName} 
            style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 12 }} 
          />
          <TextInput 
            placeholder="Phone Number" 
            placeholderTextColor="#475569"
            value={phone} 
            onChangeText={setPhone} 
            style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 12 }} 
          />
          <TextInput 
            placeholder="Description of Services" 
            placeholderTextColor="#475569"
            value={description} 
            onChangeText={setDescription} 
            multiline
            numberOfLines={3}
            style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 12, minHeight: 60 }} 
          />

          <TouchableOpacity onPress={handleSubmit} style={{ backgroundColor: '#f59e0b', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 8 }}>
            <Text style={{ color: '#020617', fontWeight: 'bold' }}>Submit Application for Review</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}`
      }
    ]
  },
  {
    id: 'module-3-plan',
    title: 'Module 3: Shop Creation & Placement Engine',
    icon: 'Store',
    summary: 'Detailed database schemas, automatic coordinate slot distribution calculations, bucket permissions, and fully integrated dashboard editors for creating shops.',
    contentMarkdown: `### Module 3: Shop Creation & Grid Slot Placement Engine

This module builds the central shop enrollment systems and the structural positioning layer of **Giggl**. Only sellers who have successfully obtained administrative \`APPROVED\` credentials are authorized to establish a storefront. The placement algorithm automatically binds the store to the physical category avenue grid inside the target district.

---

### 1. High-Fidelity Mobile Folder Structure
The directory structure under Expo Router (SDK 53) separates active shop profiles and layout slots:

\`\`\`text
giggl-mobile-app/
├── app/                           # Expo Router Root
│   ├── (seller)/                  # Seller Core Experience
│   │   ├── create-shop.tsx        # Storefront initialization Form
│   │   └── dashboard.tsx          # Updates to support active shop status
│   └── admin/                     # System Backoffice Console
│       └── shops.tsx              # Moderation ledger to Publish / Suspend / Delete storefronts
└── src/                           # Business logic directory
    ├── services/
    │   └── placementService.ts    # Auto-calculates vacant grid slot IDs
    └── store/
        └── shopStore.ts           # State machine managing active shop & directory listings
\`\`\`

---

### 2. Relational Database SQL Schema
Deploy the following tables, custom enum types, constraints, automatic coordinate triggers, and search optimization indices on Supabase:

\`\`\`sql
-- A. Create Enums for Shop Management
DO $$ BEGIN
    CREATE TYPE seller_tier AS ENUM ('SILVER', 'GOLD', 'PLATINUM', 'DIAMOND');
    CREATE TYPE shop_status AS ENUM ('DRAFT', 'PENDING_REVIEW', 'PUBLISHED', 'SUSPENDED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- B. Districts Data Table (Pre-seeded Tamil Nadu Capitals)
CREATE TABLE public.districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) UNIQUE NOT NULL,
  heritage_banner_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- C. Market Category Mapping Table
CREATE TABLE public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) UNIQUE NOT NULL,
  street_name_suffix VARCHAR(150) NOT NULL, -- e.g. "Photography Street"
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- D. Streets Table mapping Categories to Districts (Dynamic 2.5D Canvas Roads)
CREATE TABLE public.streets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  district_id UUID REFERENCES public.districts(id) ON DELETE CASCADE NOT NULL,
  category_id UUID REFERENCES public.categories(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(district_id, category_id)
);

-- E. Master Shops Table (Linked to approved vendor profiles)
CREATE TABLE public.shops (
  id UUID PRIMARY KEY REFERENCES public.seller_profiles(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL,
  name VARCHAR(150) UNIQUE NOT NULL,
  description TEXT NOT NULL,
  category_id UUID REFERENCES public.categories(id) NOT NULL,
  district_id UUID REFERENCES public.districts(id) NOT NULL,
  tier seller_tier DEFAULT 'SILVER' NOT NULL,
  status shop_status DEFAULT 'DRAFT' NOT NULL,
  logo_url TEXT,
  banner_url TEXT,
  service_tags TEXT[], -- array of search keywords
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  FOREIGN KEY (owner_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

-- F. Shop Coordinate Grid Allocation Table (Grid locations 1 to 20 per street)
CREATE TABLE public.shop_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE UNIQUE NOT NULL,
  street_id UUID REFERENCES public.streets(id) ON DELETE CASCADE NOT NULL,
  building_slot INT CHECK (building_slot >= 1 AND building_slot <= 20) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  UNIQUE(street_id, building_slot) -- Prevents slot double-booking
);

-- G. Seed Baseline Data
INSERT INTO public.districts (name) VALUES 
  ('Chennai'), ('Coimbatore'), ('Madurai'), ('Salem'), ('Trichy'), ('Erode'), ('Tirunelveli')
ON CONFLICT (name) DO NOTHING;

INSERT INTO public.categories (name, street_name_suffix) VALUES 
  ('Photography & Videography', 'Photography Street'),
  ('Catering & Culinary', 'Catering Street'),
  ('Traditional Music & Dance', 'Art & Dance Boulevard'),
  ('Floral & Decor Design', 'Decor Avenue'),
  ('Traditional Attire & Makeup', 'Bridal Street'),
  ('Priests & Festive Rituals', 'Rituals Alley')
ON CONFLICT (name) DO NOTHING;
\`\`\`

---

### 3. Row Level Security (RLS) Policies
Apply strict data isolation policies directly inside your Supabase cluster:

\`\`\`sql
-- Enable RLS
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shop_locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.streets ENABLE ROW LEVEL SECURITY;

-- A. Public Reads for Districts, Categories, Streets
CREATE POLICY "Public Read Districts" ON public.districts FOR SELECT TO public USING (true);
CREATE POLICY "Public Read Categories" ON public.categories FOR SELECT TO public USING (true);
CREATE POLICY "Public Read Streets" ON public.streets FOR SELECT TO public USING (true);

-- B. Shops Security Rules
CREATE POLICY "Allow public read of published shops"
  ON public.shops FOR SELECT
  TO public
  USING (status = 'PUBLISHED');

CREATE POLICY "Allow owners to view/manage their draft/suspended shops"
  ON public.shops FOR ALL
  TO authenticated
  USING (owner_id = auth.uid())
  WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Admins have complete control over all shops"
  ON public.shops FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.user_profiles
      WHERE user_profiles.id = auth.uid() AND user_profiles.role = 'ADMIN'
    )
  );

-- C. Shop Locations Security Rules
CREATE POLICY "Public view locations" ON public.shop_locations FOR SELECT TO public USING (true);

CREATE POLICY "Allow automated system inserts for owners"
  ON public.shop_locations FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.shops
      WHERE shops.id = shop_id AND shops.owner_id = auth.uid()
    )
  );

CREATE POLICY "Admins have full command over placements"
  ON public.shop_locations FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.user_profiles
      WHERE user_profiles.id = auth.uid() AND user_profiles.role = 'ADMIN'
    )
  );
\`\`\`

---

### 4. Storage Bucket Policies
Configure the following policies on the newly established bucket channels to store merchant graphic assets:

#### A. Target Buckets
1.  **Bucket 1**: \`shop-logo\` (Public Access: True)
2.  **Bucket 2**: \`shop-banner\` (Public Access: True)

#### B. Storage Security Rules
\`\`\`sql
CREATE POLICY "Public shop logos read access"
  ON storage.objects FOR SELECT TO public USING (bucket_id = 'shop-logo');

CREATE POLICY "Owners can upload shop logos"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'shop-logo' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Public shop banners read access"
  ON storage.objects FOR SELECT TO public USING (bucket_id = 'shop-banner');

CREATE POLICY "Owners can upload shop banners"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'shop-banner' AND (storage.foldername(name))[1] = auth.uid()::text);
\`\`\`

---

### 5. Robust Verification & Testing Protocols
Ensure the following operational paths are validated to guarantee flawless execution:

1.  **Unvetted Enrolment Lockout**:
    *   Sign in with a seller who is NOT yet \`APPROVED\` (e.g. status is \`PENDING\` or \`REJECTED\`).
    *   Attempt to navigate directly to \`/create-shop\`. Confirm that the app's internal guard blocks insertion, warning the user of their pending KYC.
2.  **Vacant Space Auto-Distribution**:
    *   Submit a new storefront registry under "Chennai" + "Photography".
    *   Verify that the backend checks the placement grid, automatically maps or establishes the matching \`streets\` association, and claims the lowest vacant building slot coordinate (e.g. Slot #1).
    *   Trigger concurrent enrollments to ensure that Slot double-bookings are systematically blocked via unique database constraints.
3.  **Active Status State transitions**:
    *   Confirm that while the shop is in \`DRAFT\` or \`PENDING_REVIEW\` mode, it remains invisible on customer-facing districts.
    *   Approve the shop from the Administrator backoffice workspace. Verify that it immediately appears as published on the street layout maps.
4.  **Admin Shop Control**:
    *   Admin selects "Suspend Shop" for a violator.
    *   Verify that the store is immediately unlinked and removed from customer search results, but the owner is notified and retains the dashboard panel to review compliance notes.`,
    codeBlocks: [
      {
        language: 'typescript',
        filename: 'src/store/shopStore.ts',
        code: `import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export type SellerTier = 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND';
export type ShopStatus = 'DRAFT' | 'PENDING_REVIEW' | 'PUBLISHED' | 'SUSPENDED';

export interface Shop {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  category_id: string;
  district_id: string;
  tier: SellerTier;
  status: ShopStatus;
  logo_url?: string;
  banner_url?: string;
  service_tags: string[];
  created_at?: string;
  updated_at?: string;
}

export interface ShopLocation {
  id: string;
  shop_id: string;
  street_id: string;
  building_slot: number;
}

interface ShopState {
  myShop: Shop | null;
  myLocation: ShopLocation | null;
  directoryShops: Shop[];
  isLoading: boolean;
  error: string | null;

  createShop: (userId: string, data: Omit<Shop, 'id' | 'owner_id' | 'status' | 'tier'>) => Promise<void>;
  updateShop: (shopId: string, updates: Partial<Shop>) => Promise<void>;
  fetchMyShop: (userId: string) => Promise<void>;
  assignLocation: (shopId: string, districtId: string, categoryId: string) => Promise<ShopLocation>;
  fetchPublishedShops: () => Promise<void>;
}

export const useShopStore = create<ShopState>((set, get) => ({
  myShop: null,
  myLocation: null,
  directoryShops: [],
  isLoading: false,
  error: null,

  createShop: async (userId, data) => {
    set({ isLoading: true, error: null });
    try {
      // 1. Establish the base Shop draft
      const shopPayload = {
        id: userId, // bound 1:1 with approved profile
        owner_id: userId,
        status: 'PENDING_REVIEW',
        tier: 'SILVER',
        ...data,
        updated_at: new Date().toISOString()
      };

      const { error: shopError } = await supabase
        .from('shops')
        .insert(shopPayload);

      if (shopError) throw shopError;

      // 2. Auto-allocate coordinates along matching category street
      const location = await get().assignLocation(userId, data.district_id, data.category_id);

      set({ 
        myShop: shopPayload as any, 
        myLocation: location,
        isLoading: false 
      });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  updateShop: async (shopId, updates) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('shops')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', shopId);

      if (error) throw error;

      if (get().myShop?.id === shopId) {
        set({ myShop: { ...get().myShop!, ...updates } });
      }
      set({ isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  fetchMyShop: async (userId) => {
    set({ isLoading: true, error: null });
    try {
      // Get Shop info
      const { data: shopData, error: shopError } = await supabase
        .from('shops')
        .select('*')
        .eq('owner_id', userId)
        .maybeSingle();

      if (shopError) throw shopError;

      if (!shopData) {
        set({ myShop: null, myLocation: null, isLoading: false });
        return;
      }

      // Get location coordinates info
      const { data: locData, error: locError } = await supabase
        .from('shop_locations')
        .select('*')
        .eq('shop_id', shopData.id)
        .maybeSingle();

      set({ 
        myShop: shopData as Shop, 
        myLocation: locData as ShopLocation || null, 
        isLoading: false 
      });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  assignLocation: async (shopId, districtId, categoryId) => {
    // 1. Establish street linking district + category (upsert style)
    let streetId: string;
    
    const { data: streetData, error: selectStreetErr } = await supabase
      .from('streets')
      .select('id')
      .eq('district_id', districtId)
      .eq('category_id', categoryId)
      .maybeSingle();

    if (selectStreetErr) throw selectStreetErr;

    if (!streetData) {
      const { data: newStreet, error: insertStreetErr } = await supabase
        .from('streets')
        .insert({ district_id: districtId, category_id: categoryId })
        .select('id')
        .single();

      if (insertStreetErr) throw insertStreetErr;
      streetId = newStreet.id;
    } else {
      streetId = streetData.id;
    }

    // 2. Fetch occupied coordinate slots
    const { data: occupiedSlots, error: slotsErr } = await supabase
      .from('shop_locations')
      .select('building_slot')
      .eq('street_id', streetId);

    if (slotsErr) throw slotsErr;

    const busySlotsSet = new Set((occupiedSlots || []).map(s => s.building_slot));
    
    // 3. Find lowest vacant building slot between 1 and 20
    let freeSlot = 1;
    for (let slot = 1; slot <= 20; slot++) {
      if (!busySlotsSet.has(slot)) {
        freeSlot = slot;
        break;
      }
    }

    // 4. Secure the slot in the database
    const { data: locationRecord, error: locationError } = await supabase
      .from('shop_locations')
      .insert({
        shop_id: shopId,
        street_id: streetId,
        building_slot: freeSlot
      })
      .select('*')
      .single();

    if (locationError) throw locationError;
    return locationRecord as ShopLocation;
  },

  fetchPublishedShops: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('shops')
        .select('*')
        .eq('status', 'PUBLISHED');

      if (error) throw error;
      set({ directoryShops: (data || []) as Shop[], isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  }
}));`
      },
      {
        language: 'typescript',
        filename: 'src/services/placementService.ts',
        code: `import { supabase } from '../lib/supabase';

export const placementService = {
  /**
   * Safe upload wrapper wrapping media-asset transfers for shop banner or brand icons
   */
  async uploadShopGraphic(bucket: 'shop-logo' | 'shop-banner', userId: string, fileName: string, fileBlob: Blob): Promise<string> {
    const extension = fileName.split('.').pop() || 'png';
    const filePath = \`\${userId}/\${Date.now()}.\${extension}\`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, fileBlob, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) {
      throw error;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  }
};`
      },
      {
        language: 'typescript',
        filename: 'app/(seller)/create-shop.tsx',
        code: `import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuthStore } from '../../src/store/authStore';
import { useShopStore } from '../../src/store/shopStore';
import { supabase } from '../../src/lib/supabase';

export default function CreateShopScreen() {
  const { user } = useAuthStore();
  const { createShop, isLoading, myShop } = useShopStore();
  const router = useRouter();

  // Shop Variables
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [districtId, setDistrictId] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [tags, setTags] = useState('');

  const [districts, setDistricts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);

  useEffect(() => {
    // Redirect if they already have an active storefront
    if (myShop) {
      router.replace('/(seller)/dashboard');
      return;
    }

    // Fetch baseline values for dropdown structures
    const loadDefaults = async () => {
      const { data: dData } = await supabase.from('districts').select('*');
      const { data: cData } = await supabase.from('categories').select('*');
      
      if (dData) {
        setDistricts(dData);
        setDistrictId(dData[0]?.id || '');
      }
      if (cData) {
        setCategories(cData);
        setCategoryId(cData[0]?.id || '');
      }
    };
    loadDefaults();
  }, [myShop]);

  const handleRegisterShop = async () => {
    if (!user || !name || !description) return;
    try {
      await createShop(user.id, {
        name,
        description,
        district_id: districtId,
        category_id: categoryId,
        service_tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      });
      router.replace('/(seller)/dashboard');
    } catch (e) {
      // Catch exceptions
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#020617', padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#f8fafc', marginBottom: 8 }}>
        Establish <Text style={{ color: '#f59e0b' }}>Storefront</Text>
      </Text>
      <Text style={{ fontSize: 12, color: '#94a3b8', marginBottom: 24 }}>
        Your storefront will be automatically placed in the matching Category Street inside your target Tamil Nadu district.
      </Text>

      <View style={{ gap: 16 }}>
        <TextInput
          placeholder="Shop Name (Tamil Traditional / Modern)"
          placeholderTextColor="#475569"
          value={name}
          onChangeText={setName}
          style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b' }}
        />

        <TextInput
          placeholder="Shop Description (Services, Heritage, Packages)"
          placeholderTextColor="#475569"
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={4}
          style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', minHeight: 80 }}
        />

        {/* Dropdowns logic (simplistic emulation for standard selects) */}
        <Text style={{ color: '#94a3b8', fontSize: 12, marginBottom: -8 }}>Target District Selection</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row', gap: 8 }}>
          {districts.map(d => (
            <TouchableOpacity 
              key={d.id} 
              onPress={() => setDistrictId(d.id)}
              style={{ backgroundColor: districtId === d.id ? '#f59e0b' : '#0f172a', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, marginRight: 8 }}
            >
              <Text style={{ color: districtId === d.id ? '#020617' : '#94a3b8', fontWeight: 'bold', fontSize: 11 }}>{d.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <Text style={{ color: '#94a3b8', fontSize: 12, marginBottom: -8 }}>Category Street Selection</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexDirection: 'row', gap: 8 }}>
          {categories.map(c => (
            <TouchableOpacity 
              key={c.id} 
              onPress={() => setCategoryId(c.id)}
              style={{ backgroundColor: categoryId === c.id ? '#f59e0b' : '#0f172a', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8, marginRight: 8 }}
            >
              <Text style={{ color: categoryId === c.id ? '#020617' : '#94a3b8', fontWeight: 'bold', fontSize: 11 }}>{c.name}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <TextInput
          placeholder="Service Tags (e.g. wedding, temple, budget, nadaswaram)"
          placeholderTextColor="#475569"
          value={tags}
          onChangeText={setTags}
          style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b' }}
        />

        {isLoading ? (
          <ActivityIndicator size="small" color="#f59e0b" style={{ marginVertical: 12 }} />
        ) : (
          <TouchableOpacity onPress={handleRegisterShop} style={{ backgroundColor: '#f59e0b', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 12, marginBottom: 40 }}>
            <Text style={{ color: '#020617', fontWeight: 'bold' }}>⚡ Claim Grid Slot & Publish Shop</Text>
          </TouchableOpacity>
        )}
      </View>
    </ScrollView>
  );
}`
      }
    ]
  },
  {
    id: 'module-4-plan',
    title: 'Module 4: Seller Media System',
    icon: 'Clapperboard',
    summary: 'Pinterest-style photo grids, YouTube widescreen videos, Instagram vertical reels, secure media buckets, and admin validation boards.',
    contentMarkdown: `### Module 4: Seller Media System (Portfolio Display Engine)

This module implements the content portfolio display core of the **Giggl Tamil Nadu Marketplace**. It empowers verified vendors to publish rich digital portfolios (wedding snapshots, catering highlights, ceremonial videos, short immersive reels) which are automatically rendered in specialized masonry panels, interactive players, and full-screen vertical views.

---

### 1. High-Fidelity Folder Structure
The directory layout under Expo Router (SDK 53) isolates media streams, uploads, and approval dashboards:

\`\`\`text
giggl-mobile-app/
├── app/                           # Expo Router Root
│   ├── (customer)/                # Customer Experience Group
│   │   └── shop/
│   │       └── [id].tsx           # Immersive storefront details featuring Media tabs
│   ├── (seller)/                  # Seller Management Group
│   │   └── media-dashboard.tsx    # Upload & moderation state editor
│   └── admin/                     # System Ops Administration
│       └── media-approvals.tsx    # Content vetting deck (Approve / Reject files)
└── src/                           # Business logic directory
    ├── services/
    │   └── mediaService.ts        # Direct binary payload compressor and file uploader
    └── store/
        └── mediaStore.ts          # State machine coordinating gallery listings & queues
\`\`\`

---

### 2. Relational Database SQL Schema
Deploy the following tables, custom enum types, constraints, automatic coordinate triggers, and search optimization indices on Supabase:

\`\`\`sql
-- A. Create Custom Enums for Shop Media
DO $$ BEGIN
    CREATE TYPE media_type AS ENUM ('PHOTO', 'VIDEO', 'REEL');
    CREATE TYPE media_status AS ENUM ('PENDING', 'APPROVED', 'REJECTED');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- B. Central Shop Media Table
CREATE TABLE public.shop_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  seller_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  media_type media_type NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT,
  file_url TEXT NOT NULL,
  thumbnail_url TEXT,
  duration DECIMAL, -- in seconds, nullable for photos
  status media_status DEFAULT 'PENDING' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- C. Configure Row Level Security (RLS)
ALTER TABLE public.shop_media ENABLE ROW LEVEL SECURITY;

-- D. Data Isolation Policies
-- Allow anyone to fetch approved media for storefront portfolios
CREATE POLICY "Anyone can browse approved portfolio media"
  ON public.shop_media FOR SELECT
  TO public
  USING (status = 'APPROVED');

-- Allow owners to manage their own media files
CREATE POLICY "Sellers can manage own media assets"
  ON public.shop_media FOR ALL
  TO authenticated
  USING (seller_id = auth.uid())
  WITH CHECK (seller_id = auth.uid());

-- Administrators have total administrative oversight
CREATE POLICY "Admins have complete control over media assets"
  ON public.shop_media FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.user_profiles
      WHERE user_profiles.id = auth.uid() AND user_profiles.role = 'ADMIN'
    )
  );

-- E. High Performance Indexing
CREATE INDEX idx_shop_media_shop_id ON public.shop_media(shop_id);
CREATE INDEX idx_shop_media_status_type ON public.shop_media(status, media_type);
\`\`\`

---

### 3. Storage Bucket Configuration
Establish the following bucket storage architecture. All uploaded files will be structured under a clean user folder division:

#### A. Target Buckets
1.  **Bucket 1**: \`seller-photos\` (Public Access: True)
    *   *Path format*: \`{seller_id}/photos/{timestamp}.jpg\`
2.  **Bucket 2**: \`seller-videos\` (Public Access: True)
    *   *Path format*: \`{seller_id}/videos/{timestamp}.mp4\`
3.  **Bucket 3**: \`seller-reels\` (Public Access: True)
    *   *Path format*: \`{seller_id}/reels/{timestamp}.mp4\`

#### B. Storage RLS Rules
\`\`\`sql
-- Public Read Access Policies
CREATE POLICY "Public Read Photos" ON storage.objects FOR SELECT TO public USING (bucket_id = 'seller-photos');
CREATE POLICY "Public Read Videos" ON storage.objects FOR SELECT TO public USING (bucket_id = 'seller-videos');
CREATE POLICY "Public Read Reels" ON storage.objects FOR SELECT TO public USING (bucket_id = 'seller-reels');

-- Seller Write Policies
CREATE POLICY "Sellers can upload photos"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'seller-photos' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Sellers can upload videos"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'seller-videos' AND (storage.foldername(name))[1] = auth.uid()::text);

CREATE POLICY "Sellers can upload reels"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'seller-reels' AND (storage.foldername(name))[1] = auth.uid()::text);
\`\`\`

---

### 4. Robust Verification & Testing Protocols
Ensure the following operational paths are validated inside the system interface:

1.  **Interactive Masonry Grid Validation**:
    *   Login as a Customer. Open a published Shop's detail tab-bar page.
    *   Select the **Photos** segment. Verify that the Pinterest-style columns render with staggered aspect ratios, filling the space optimally with a high-contrast shadow.
    *   Click on a thumbnail. Assert that the high-resolution lightbox viewer loads and supports swiping with dynamic fade transitions.
2.  **YouTube Widescreen Player Rendering**:
    *   Switch to the **Videos** tab. Verify the YouTube-style widescreen (16:9) cards render with video details, overlay duration labels, and title texts.
    *   Click the play button and ensure the native video playback starts with smooth, optimized scaling.
3.  **9:16 Vertical Reels Feed Swipe Test**:
    *   Navigate to the **Reels** tab. Ensure the view shifts to a full-screen 9:16 aspect layout.
    *   Verify swipe gestures transition smoothly between reels, with active videos playing automatically and muted sound toggling instantly upon tap.
4.  **Admin Moderation Approval Lock**:
    *   Upload a raw photo from the seller's media dashboard. Verify that its state is **PENDING** and it does not appear on public customer screens.
    *   Login as Admin. Open the moderation dashboard. Toggle "Approve". Verify the item is published instantly. Rejecting should remove it from queues.`,
    codeBlocks: [
      {
        language: 'typescript',
        filename: 'src/store/mediaStore.ts',
        code: `import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export type MediaType = 'PHOTO' | 'VIDEO' | 'REEL';
export type MediaStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface ShopMedia {
  id: string;
  shop_id: string;
  seller_id: string;
  media_type: MediaType;
  title: string;
  description?: string;
  file_url: string;
  thumbnail_url?: string;
  duration?: number;
  status: MediaStatus;
  created_at?: string;
}

interface MediaState {
  portfolioMedia: ShopMedia[];
  pendingAdminMedia: ShopMedia[];
  isLoading: boolean;
  error: string | null;

  fetchShopMedia: (shopId: string, isAdmin?: boolean) => Promise<void>;
  fetchPendingAdminMedia: () => Promise<void>;
  uploadMedia: (shopId: string, sellerId: string, type: MediaType, title: string, desc: string, fileUrl: string, duration?: number) => Promise<void>;
  deleteMedia: (mediaId: string) => Promise<void>;
  updateMediaStatus: (mediaId: string, status: MediaStatus) => Promise<void>;
}

export const useMediaStore = create<MediaState>((set, get) => ({
  portfolioMedia: [],
  pendingAdminMedia: [],
  isLoading: false,
  error: null,

  fetchShopMedia: async (shopId, isAdmin = false) => {
    set({ isLoading: true, error: null });
    try {
      let query = supabase
        .from('shop_media')
        .select('*')
        .eq('shop_id', shopId)
        .order('created_at', { ascending: false });

      if (!isAdmin) {
        // Customers only see approved materials
        query = query.eq('status', 'APPROVED');
      }

      const { data, error } = await query;
      if (error) throw error;

      set({ portfolioMedia: (data || []) as ShopMedia[], isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  fetchPendingAdminMedia: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('shop_media')
        .select('*')
        .eq('status', 'PENDING')
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ pendingAdminMedia: (data || []) as ShopMedia[], isLoading: false });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
    }
  },

  uploadMedia: async (shopId, sellerId, type, title, desc, fileUrl, duration) => {
    set({ isLoading: true, error: null });
    try {
      const payload = {
        shop_id: shopId,
        seller_id: sellerId,
        media_type: type,
        title,
        description: desc,
        file_url: fileUrl,
        thumbnail_url: type !== 'PHOTO' ? 'placeholder_thumb.jpg' : undefined,
        duration: duration || undefined,
        status: 'PENDING'
      };

      const { error } = await supabase
        .from('shop_media')
        .insert(payload);

      if (error) throw error;

      // Refresh seller local files
      await get().fetchShopMedia(shopId, true);
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  deleteMedia: async (mediaId) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('shop_media')
        .delete()
        .eq('id', mediaId);

      if (error) throw error;

      set({
        portfolioMedia: get().portfolioMedia.filter(m => m.id !== mediaId),
        pendingAdminMedia: get().pendingAdminMedia.filter(m => m.id !== mediaId),
        isLoading: false
      });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  },

  updateMediaStatus: async (mediaId, status) => {
    set({ isLoading: true, error: null });
    try {
      const { error } = await supabase
        .from('shop_media')
        .update({ status })
        .eq('id', mediaId);

      if (error) throw error;

      // Filter out of administrative queues
      set({
        pendingAdminMedia: get().pendingAdminMedia.filter(m => m.id !== mediaId),
        isLoading: false
      });
    } catch (err: any) {
      set({ error: err.message, isLoading: false });
      throw err;
    }
  }
}));`
      },
      {
        language: 'typescript',
        filename: 'src/services/mediaService.ts',
        code: `import { supabase } from '../lib/supabase';

export const mediaService = {
  /**
   * Safe upload wrapper wrapping media-asset transfers for photos, videos, or vertical reels
   */
  async uploadFile(type: 'PHOTO' | 'VIDEO' | 'REEL', userId: string, fileName: string, fileBlob: Blob): Promise<string> {
    const bucket = type === 'PHOTO' ? 'seller-photos' : type === 'VIDEO' ? 'seller-videos' : 'seller-reels';
    const folder = type.toLowerCase() + 's';
    const extension = fileName.split('.').pop() || 'png';
    const filePath = \`\${userId}/\${folder}/\${Date.now()}.\${extension}\`;

    const { error } = await supabase.storage
      .from(bucket)
      .upload(filePath, fileBlob, {
        cacheControl: '3600',
        upsert: true
      });

    if (error) {
      throw error;
    }

    const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
    return data.publicUrl;
  }
};`
      },
      {
        language: 'typescript',
        filename: 'app/(seller)/media-dashboard.tsx',
        code: `import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { useAuthStore } from '../../src/store/authStore';
import { useShopStore } from '../../src/store/shopStore';
import { useMediaStore, MediaType, ShopMedia } from '../../src/store/mediaStore';

export default function MediaDashboardScreen() {
  const { user } = useAuthStore();
  const { myShop, fetchMyShop } = useShopStore();
  const { portfolioMedia, fetchShopMedia, uploadMedia, deleteMedia, isLoading } = useMediaStore();

  const [activeTab, setActiveTab] = useState<MediaType>('PHOTO');
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [duration, setDuration] = useState('');

  useEffect(() => {
    if (user) {
      fetchMyShop(user.id).then(() => {
        if (myShop) {
          fetchShopMedia(myShop.id, true);
        }
      });
    }
  }, [user, myShop?.id]);

  const handleUpload = async () => {
    if (!myShop || !user || !title || !fileUrl) return;
    try {
      await uploadMedia(
        myShop.id,
        user.id,
        activeTab,
        title,
        desc,
        fileUrl,
        activeTab !== 'PHOTO' ? parseFloat(duration) || 30 : undefined
      );
      setTitle('');
      setDesc('');
      setFileUrl('');
      setDuration('');
    } catch (e) {
      // exception handling
    }
  };

  const filteredMedia = portfolioMedia.filter(m => m.media_type === activeTab);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#020617', padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', color: '#f8fafc', marginBottom: 4 }}>
        Media <Text style={{ color: '#f59e0b' }}>Portfolio</Text>
      </Text>
      <Text style={{ fontSize: 12, color: '#94a3b8', marginBottom: 24 }}>
        Upload rich digital assets to showcase your traditional art, catering items, or wedding photography styles.
      </Text>

      {/* Media Type Tabs Selection */}
      <View style={{ flexDirection: 'row', backgroundColor: '#0f172a', padding: 4, borderRadius: 8, marginBottom: 24 }}>
        {(['PHOTO', 'VIDEO', 'REEL'] as MediaType[]).map(tab => (
          <TouchableOpacity 
            key={tab} 
            onPress={() => setActiveTab(tab)}
            style={{ flex: 1, backgroundColor: activeTab === tab ? '#f59e0b' : 'transparent', paddingVertical: 10, borderRadius: 6, alignItems: 'center' }}
          >
            <Text style={{ color: activeTab === tab ? '#020617' : '#94a3b8', fontWeight: 'bold', fontSize: 11 }}>{tab}S</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Media Creator Form */}
      <View style={{ backgroundColor: '#0f172a', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#1e293b', marginBottom: 32, gap: 12 }}>
        <Text style={{ color: '#f8fafc', fontWeight: 'bold', fontSize: 12, textTransform: 'uppercase' }}>Publish New {activeTab}</Text>
        
        <TextInput
          placeholder="Title (e.g. Traditional Mandap Styling)"
          placeholderTextColor="#475569"
          value={title}
          onChangeText={setTitle}
          style={{ backgroundColor: '#020617', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 11 }}
        />
        <TextInput
          placeholder="Description"
          placeholderTextColor="#475569"
          value={desc}
          onChangeText={setDesc}
          style={{ backgroundColor: '#020617', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 11 }}
        />
        <TextInput
          placeholder="Media File URL (e.g., public link or demo asset)"
          placeholderTextColor="#475569"
          value={fileUrl}
          onChangeText={setFileUrl}
          style={{ backgroundColor: '#020617', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 11 }}
        />
        {activeTab !== 'PHOTO' && (
          <TextInput
            placeholder="Duration in seconds (e.g., 15, 60)"
            placeholderTextColor="#475569"
            value={duration}
            onChangeText={setDuration}
            keyboardType="numeric"
            style={{ backgroundColor: '#020617', padding: 12, borderRadius: 8, color: '#f8fafc', borderSize: 1, borderColor: '#1e293b', fontSize: 11 }}
          />
        )}

        <TouchableOpacity onPress={handleUpload} style={{ backgroundColor: '#f59e0b', paddingVertical: 12, borderRadius: 8, alignItems: 'center', marginTop: 4 }}>
          <Text style={{ color: '#020617', fontWeight: 'bold', fontSize: 11 }}>⚡ Upload to {activeTab}s Catalog</Text>
        </TouchableOpacity>
      </View>

      {/* Displaying Uploaded Assets with Approval Status */}
      <Text style={{ color: '#f8fafc', fontWeight: 'bold', fontSize: 12, marginBottom: 12, textTransform: 'uppercase' }}>My Uploads Library</Text>
      
      {isLoading ? (
        <ActivityIndicator size="small" color="#f59e0b" />
      ) : filteredMedia.length === 0 ? (
        <View style={{ padding: 32, alignItems: 'center', backgroundColor: '#0f172a', borderRadius: 12, borderStyle: 'dashed', borderWidth: 1, borderColor: '#1e293b' }}>
          <Text style={{ color: '#475569', fontSize: 11 }}>No portfolio files found under this category.</Text>
        </View>
      ) : (
        <View style={{ gap: 16, marginBottom: 40 }}>
          {filteredMedia.map(item => (
            <View key={item.id} style={{ backgroundColor: '#0f172a', padding: 12, borderRadius: 12, borderWidth: 1, borderColor: '#1e293b', flexDirection: 'row', gap: 12, alignItems: 'center' }}>
              <View style={{ width: 60, height: 60, backgroundColor: '#1e293b', borderRadius: 8, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' }}>
                {activeTab === 'PHOTO' ? (
                  <Image source={{ uri: item.file_url }} style={{ width: '100%', height: '100%' }} />
                ) : (
                  <Text style={{ fontSize: 20 }}>🎬</Text>
                )}
              </View>

              <View style={{ flex: 1 }}>
                <Text style={{ color: '#f8fafc', fontWeight: 'bold', fontSize: 12 }} numberOfLines={1}>{item.title}</Text>
                <Text style={{ color: '#64748b', fontSize: 10 }} numberOfLines={1}>{item.description || 'No description provided'}</Text>
                
                {/* Status Indicator Badges */}
                <View style={{ flexDirection: 'row', gap: 6, marginTop: 4, alignItems: 'center' }}>
                  <View style={{ 
                    backgroundColor: item.status === 'APPROVED' ? '#064e3b' : item.status === 'REJECTED' ? '#7f1d1d' : '#451a03',
                    paddingHorizontal: 8, paddingVertical: 2, borderRadius: 4
                  }}>
                    <Text style={{ 
                      color: item.status === 'APPROVED' ? '#34d399' : item.status === 'REJECTED' ? '#fca5a5' : '#fbbf24', 
                      fontSize: 8, fontWeight: 'bold' 
                    }}>
                      {item.status}
                    </Text>
                  </View>
                  {item.duration && (
                    <Text style={{ color: '#94a3b8', fontSize: 9 }}>⏱️ {item.duration}s</Text>
                  )}
                </View>
              </View>

              <TouchableOpacity onPress={() => deleteMedia(item.id)} style={{ padding: 8 }}>
                <Text style={{ color: '#f87171', fontSize: 11, fontWeight: 'bold' }}>Delete</Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}`
      }
    ]
  },
  {
    id: 'module-5-plan',
    title: 'Module 5: Seller Profile (4 Tabs)',
    icon: 'ListChecks',
    summary: 'Immersive seller storefront featuring dedicated sub-views for Pinterest Photos, Widescreen Videos, Instagram Reels, and detailed About/Reviews tabs.',
    contentMarkdown: `### Module 5: Seller Storefront Profile System
This module designs the customer-facing seller storefront of **Giggl**. When a customer selects a building along a category street, they enter an immersive, tabbed storefront page with high-performance multimedia panels and deep structural service reviews.

---

### 1. High-Fidelity Mobile Folder Structure
\`\`\`text
giggl-mobile-app/
├── app/
│   └── (customer)/
│       └── shop/
│           ├── [id].tsx           # Core storefront view containing the 4-tab container
│           └── index.tsx          # Store directory fallback screen
└── src/
    └── components/
        ├── ProfileHeader.tsx      # Handles brand logo, cover banner, and average rating badge
        ├── PhotosMasonry.tsx      # Staggered 2-column image list with Lightbox zoom
        ├── VideosGallery.tsx      # 16:9 widescreen YouTube-style portfolio player
        └── ReelsFeed.tsx          # 9:16 full-screen Instagram reels swiper
\`\`\`

---

### 2. State Management Zustand Store
\`\`\`typescript
import { create } from 'zustand';
import { supabase } from '../lib/supabase';

interface StorefrontState {
  activeTab: 'photos' | 'videos' | 'reels' | 'about';
  isLightboxVisible: boolean;
  lightboxUrl: string | null;
  
  setActiveTab: (tab: 'photos' | 'videos' | 'reels' | 'about') => void;
  openLightbox: (url: string) => void;
  closeLightbox: () => void;
}

export const useStorefrontStore = create<StorefrontState>((set) => ({
  activeTab: 'photos',
  isLightboxVisible: false,
  lightboxUrl: null,

  setActiveTab: (tab) => set({ activeTab: tab }),
  openLightbox: (url) => set({ isLightboxVisible: true, lightboxUrl: url }),
  closeLightbox: () => set({ isLightboxVisible: false, lightboxUrl: null }),
}));
\`\`\`

---

### 3. Screen View: Immersive Shop [id].tsx Screen
\`\`\`typescript
import React, { useEffect } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useShopStore } from '../../../src/store/shopStore';
import { useMediaStore } from '../../../src/store/mediaStore';
import { useStorefrontStore } from '../../../src/store/storefrontStore';

export default function ShopDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { myShop, fetchMyShop, isLoading: shopLoading } = useShopStore();
  const { portfolioMedia, fetchShopMedia, isLoading: mediaLoading } = useMediaStore();
  const { activeTab, setActiveTab } = useStorefrontStore();

  useEffect(() => {
    if (id) {
      fetchMyShop(id);
      fetchShopMedia(id);
    }
  }, [id]);

  if (shopLoading || !myShop) {
    return (
      <View style={{ flex: 1, backgroundColor: '#020617', justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#f59e0b" />
      </View>
    );
  }

  const photos = portfolioMedia.filter(m => m.media_type === 'PHOTO');
  const videos = portfolioMedia.filter(m => m.media_type === 'VIDEO');
  const reels = portfolioMedia.filter(m => m.media_type === 'REEL');

  return (
    <View style={{ flex: 1, backgroundColor: '#020617' }}>
      {/* cover banner & branding card header */}
      <View style={{ height: 180, position: 'relative' }}>
        <Image source={{ uri: myShop.banner_url || 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600' }} style={{ width: '100%', height: '100%' }} />
        <View style={{ position: 'absolute', bottom: -40, left: 24, flexDirection: 'row', alignItems: 'flex-end', gap: 12 }}>
          <Image source={{ uri: myShop.logo_url || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150' }} style={{ width: 80, height: 80, borderRadius: 16, borderWidth: 3, borderColor: '#020617' }} />
          <View style={{ paddingBottom: 8 }}>
            <Text style={{ fontSize: 20, fontWeight: 'bold', color: '#f8fafc' }}>{myShop.name}</Text>
            <Text style={{ fontSize: 12, color: '#f59e0b', fontWeight: '500' }}>⭐ {myShop.tier} PARTNER</Text>
          </View>
        </View>
      </View>

      {/* spacer for overlapping profile avatar */}
      <View style={{ height: 48 }} />

      {/* segment control tab switchers */}
      <View style={{ flexDirection: 'row', borderBottomWidth: 1, borderBottomColor: '#1e293b', paddingHorizontal: 16 }}>
        {['photos', 'videos', 'reels', 'about'].map((tab) => {
          const isActive = activeTab === tab;
          return (
            <TouchableOpacity key={tab} onPress={() => setActiveTab(tab as any)} style={{ flex: 1, paddingVertical: 14, alignItems: 'center', borderBottomWidth: 2, borderBottomColor: isActive ? '#f59e0b' : 'transparent' }}>
              <Text style={{ color: isActive ? '#f59e0b' : '#94a3b8', fontWeight: 'bold', fontSize: 11, textTransform: 'uppercase' }}>{tab}</Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* active tab panels */}
      <ScrollView style={{ flex: 1, padding: 16 }}>
        {activeTab === 'photos' && (
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <View style={{ flex: 1, gap: 12 }}>
              {photos.filter((_, i) => i % 2 === 0).map(item => (
                <Image key={item.id} source={{ uri: item.file_url }} style={{ width: '100%', height: 160, borderRadius: 8, backgroundColor: '#0f172a' }} />
              ))}
            </View>
            <View style={{ flex: 1, gap: 12 }}>
              {photos.filter((_, i) => i % 2 !== 0).map(item => (
                <Image key={item.id} source={{ uri: item.file_url }} style={{ width: '100%', height: 220, borderRadius: 8, backgroundColor: '#0f172a' }} />
              ))}
            </View>
          </View>
        )}

        {activeTab === 'about' && (
          <View style={{ gap: 16 }}>
            <View style={{ backgroundColor: '#0f172a', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#1e293b' }}>
              <Text style={{ color: '#f8fafc', fontWeight: 'bold', fontSize: 13, marginBottom: 8 }}>About Store</Text>
              <Text style={{ color: '#94a3b8', fontSize: 12, lineHeight: 18 }}>{myShop.description}</Text>
            </View>
            <View style={{ backgroundColor: '#0f172a', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#1e293b' }}>
              <Text style={{ color: '#f8fafc', fontWeight: 'bold', fontSize: 13, marginBottom: 8 }}>Service Tags</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {myShop.service_tags?.map(tag => (
                  <Text key={tag} style={{ color: '#fbbf24', backgroundColor: '#fbbf2415', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, fontSize: 11, fontWeight: 'bold' }}>#{tag}</Text>
                ))}
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}
\`\`\`
`,
  },
  {
    id: 'module-6-plan',
    title: 'Module 6: Customer Discovery',
    icon: 'Compass',
    summary: 'Tamil Nadu geographic index mapping districts, service taxonomy corridors, and dynamic nearby matching matrices.',
    contentMarkdown: `### Module 6: Customer Discovery & Corridors
This module forms the foundation of **Giggl\'s customer exploration**. It organizes service sectors into designated city streets inside Tamil Nadu regional capitals, enabling customers to filter, search, and navigate across virtual maps to find verified service shops.

---

### 1. High-Fidelity Mobile Folder Structure
\`\`\`text
giggl-mobile-app/
├── app/
│   └── (customer)/
│       ├── district.tsx           # Select active TN district (Chennai, Madurai, Coimbatore...)
│       ├── categories.tsx         # Lists the 6 specialized category avenues
│       └── street-view.tsx        # Scrollable 2.5D building layout
└── src/
    └── store/
      └── discoveryStore.ts        # Manages search queries, filters, and district mappings
\`\`\`

---

### 2. Zustand Store: useDiscoveryStore.ts
\`\`\`typescript
import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export interface District {
  id: string;
  name: string;
}

export interface Category {
  id: string;
  name: string;
  street_name_suffix: string;
}

interface DiscoveryState {
  districts: District[];
  categories: Category[];
  selectedDistrict: District | null;
  selectedCategory: Category | null;
  searchQuery: string;
  isLoading: boolean;

  fetchDiscoveryMetadata: () => Promise<void>;
  selectDistrict: (district: District) => void;
  selectCategory: (category: Category) => void;
  setSearchQuery: (query: string) => void;
}

export const useDiscoveryStore = create<DiscoveryState>((set) => ({
  districts: [],
  categories: [],
  selectedDistrict: null,
  selectedCategory: null,
  searchQuery: '',
  isLoading: false,

  fetchDiscoveryMetadata: async () => {
    set({ isLoading: true });
    try {
      const { data: dists } = await supabase.from('districts').select('*');
      const { data: cats } = await supabase.from('categories').select('*');
      set({ districts: dists || [], categories: cats || [], isLoading: false });
    } catch {
      set({ isLoading: false });
    }
  },

  selectDistrict: (district) => set({ selectedDistrict: district }),
  selectCategory: (category) => set({ selectedCategory: category }),
  setSearchQuery: (query) => set({ searchQuery: query })
}));
\`\`\`
`,
  },
  {
    id: 'module-7-plan',
    title: 'Module 7: Booking System',
    icon: 'FolderTree',
    summary: 'Tiered vendor package cards, escrow deposit locks, calendar date selection, and active review logs tracking step audits.',
    contentMarkdown: `### Module 7: Escrow-Locked Service Booking System
This module sets up the transactional core of **Giggl**. It provides customers with multi-tier vendor packages (Silver, Gold, Platinum), binds bookings to date calendars, and stores status logs (Initiated ➔ Escrow Transferred ➔ Fulfilled ➔ Released).

---

### 1. High-Fidelity Mobile Folder Structure
\`\`\`text
giggl-mobile-app/
├── app/
│   └── (customer)/
│       ├── book/
│       │   ├── [shopId].tsx       # Configures calendar date, selects package card
│       │   └── status.tsx         # Realtime escrow tracking view (Locked in Escrow...)
└── src/
    └── store/
        └── bookingStore.ts        # Stores active service contracts & escrow tallies
\`\`\`

---

### 2. Relational Database SQL Schema
\`\`\`sql
-- A. Create Booking Status Enums
DO $$ BEGIN
    CREATE TYPE booking_status_type AS ENUM ('INITIATED', 'ESCROW_PAID', 'DELIVERED', 'COMPLETED', 'DISPUTED', 'REFUNDED');
    CREATE TYPE package_tier_type AS ENUM ('SILVER', 'GOLD', 'PLATINUM');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- B. Create Packages Table
CREATE TABLE public.packages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  tier package_tier_type NOT NULL,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  advance_percentage INT CHECK (advance_percentage >= 10 AND advance_percentage <= 100) DEFAULT 20 NOT NULL,
  features TEXT[] NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- C. Create Bookings Table
CREATE TABLE public.bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  package_id UUID REFERENCES public.packages(id) ON DELETE SET NULL NOT NULL,
  booking_date DATE NOT NULL,
  status booking_status_type DEFAULT 'INITIATED' NOT NULL,
  advance_amount_paid DECIMAL(10, 2) DEFAULT 0.00 NOT NULL,
  remaining_balance DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- D. Create Booking Status History Logger
CREATE TABLE public.booking_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE NOT NULL,
  previous_status booking_status_type,
  new_status booking_status_type NOT NULL,
  changed_by UUID REFERENCES auth.users(id) NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
\`\`\`
`,
  },
  {
    id: 'module-8-plan',
    title: 'Module 8: Chat System',
    icon: 'GitMerge',
    summary: 'Direct real-time customer-merchant message boards, dynamic Supabase socket listeners, and built-in project quote hooks.',
    contentMarkdown: `### Module 8: Real-Time Chat & Quote Handshakes
This module implements real-time customer-merchant communication in **Giggl**. It leverages Supabase Realtime listeners to sync instant messaging across mobile clients, and includes chat quote hooks for negotiation.

---

### 1. High-Fidelity Mobile Folder Structure
\`\`\`text
giggl-mobile-app/
├── app/
│   └── (chat)/
│       ├── rooms.tsx              # Lists all active conversation partners
│       └── [roomId].tsx           # Immersive live scrolling chat board
└── src/
    └── store/
        └── chatStore.ts           # Syncs incoming text segments via Supabase channels
\`\`\`

---

### 2. Zustand Store: useChatStore.ts
\`\`\`typescript
import { create } from 'zustand';
import { supabase } from '../lib/supabase';

export interface ChatMessage {
  id: string;
  chat_room_id: string;
  sender_id: string;
  content: string;
  created_at?: string;
}

interface ChatState {
  messages: ChatMessage[];
  isLoading: boolean;

  subscribeToRoom: (roomId: string) => () => void;
  sendMessage: (roomId: string, senderId: string, text: string) => Promise<void>;
  fetchMessageHistory: (roomId: string) => Promise<void>;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [],
  isLoading: false,

  fetchMessageHistory: async (roomId) => {
    set({ isLoading: true });
    const { data } = await supabase
      .from('messages')
      .select('*')
      .eq('chat_room_id', roomId)
      .order('created_at', { ascending: true });
    set({ messages: (data || []) as ChatMessage[], isLoading: false });
  },

  sendMessage: async (roomId, senderId, text) => {
    const payload = {
      chat_room_id: roomId,
      sender_id: senderId,
      content: text
    };
    await supabase.from('messages').insert(payload);
  },

  subscribeToRoom: (roomId) => {
    const channel = supabase
      .channel(\`room:\${roomId}\`)
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages', filter: \`chat_room_id=eq.\${roomId}\` }, (payload) => {
        set({ messages: [...get().messages, payload.new as ChatMessage] });
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }
}));
\`\`\`
`,
  },
  {
    id: 'module-9-plan',
    title: 'Module 9: Reviews & Ratings',
    icon: 'Shield',
    summary: 'Booking-locked feedback portals that prevent fraudulent reviews by validating service fulfillment prior to rating releases.',
    contentMarkdown: `### Module 9: Verified Booking-Locked Reviews
To safeguard marketplace integrity, **Giggl** enforces transaction-locked reviews. Customers can only post ratings and attach photos after their booking state transitions to 'COMPLETED' in the database logs.

---

### 1. Database Table SQL Schema
\`\`\`sql
-- A. Create Reviews Table
CREATE TABLE public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE CASCADE UNIQUE NOT NULL, -- Ensures 1 review per booking max!
  customer_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  shop_id UUID REFERENCES public.shops(id) ON DELETE CASCADE NOT NULL,
  rating INT CHECK (rating >= 1 AND rating <= 5) NOT NULL,
  comment TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- B. Create Review Images Table
CREATE TABLE public.review_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  review_id UUID REFERENCES public.reviews(id) ON DELETE CASCADE NOT NULL,
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- C. Apply Row Level Security Rules
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can browse reviews"
  ON public.reviews FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Customers can review completed bookings"
  ON public.reviews FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.bookings
      WHERE bookings.id = booking_id 
        AND bookings.customer_id = auth.uid() 
        AND bookings.status = 'COMPLETED'
    )
  );
\`\`\`
`,
  },
  {
    id: 'module-10-plan',
    title: 'Module 10: Notifications',
    icon: 'AlertTriangle',
    summary: 'Real-time database triggers and in-app action alerts tracking service contracts, payments, and chat milestones.',
    contentMarkdown: `### Module 10: Notification Systems
This module implements real-time alert logs in **Giggl**. It captures booking transactions, payment confirmations, and chat replies, rendering them inside the in-app customer or seller notification drawer.

---

### 1. High-Fidelity Mobile Folder Structure
\`\`\`text
giggl-mobile-app/
├── app/
│   └── (notifications)/
│       └── drawer.tsx             # Lists recent system alerts, swipe to mark as read
└── src/
    └── store/
        └── notificationStore.ts   # Updates the global notification bell counts
\`\`\`

---

### 2. Relational Database SQL Schema
\`\`\`sql
-- A. Create Notification Type Enum
DO $$ BEGIN
    CREATE TYPE notification_type_enum AS ENUM ('BOOKING_UPDATE', 'PAYMENT_RECEIVED', 'MESSAGE_RECEIVED', 'REVIEW_PROMPT');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- B. Create Notifications Table
CREATE TABLE public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  type notification_type_enum NOT NULL,
  title VARCHAR(150) NOT NULL,
  body TEXT NOT NULL,
  is_read BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- C. Row Level Security Policies
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage their own notifications"
  ON public.notifications FOR ALL
  TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());
\`\`\`
`,
  },
  {
    id: 'module-11-plan',
    title: 'Module 11: Giggl City',
    icon: 'Compass',
    summary: 'Parallax city maps, scrollable 2.5D building slot coordinates, and interactive street layouts.',
    contentMarkdown: `### Module 11: 2.5D Virtual Canvas (Giggl City)
This module establishes the signature visual hallmark of **Giggl**: replacing dry, text-based search grids with a colorful, scrolling, virtual city.

---

### 1. Parallax Layers & UI Structure
*   **Layer 1: Sky & Atmosphere**: Background parallax element. Its color and stars dynamically adapt to the real-time weather and hour clocks of the target Tamil Nadu city.
*   **Layer 2: Historical Landmarks**: Distant silhouetted templates of regional cultural symbols (e.g. Madurai Meenakshi temple towers, Chennai Central clocktower, Trichy Rockfort) based on the active district.
*   **Layer 3: The Active Avenue Grid**: A horizontally scrollable grid divided into 20 building coordinates representing category shops.
*   **Layer 4: Interactive Frontage Elements**: Animating streetlamps, palm trees, and local Tamil street signs that guide user touches.

---

### 2. High-Fidelity Grid Slot Component Code
\`\`\`typescript
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

interface BuildingSlotProps {
  slotNumber: number;
  shopName?: string;
  shopLogoUrl?: string;
  tier?: 'SILVER' | 'GOLD' | 'PLATINUM' | 'DIAMOND';
  onPress: () => void;
}

export const BuildingSlot: React.FC<BuildingSlotProps> = ({
  slotNumber,
  shopName,
  shopLogoUrl,
  tier = 'SILVER',
  onPress
}) => {
  const isOccupied = !!shopName;
  const sizeMultiplier = tier === 'DIAMOND' ? 1.4 : tier === 'PLATINUM' ? 1.25 : 1.0;

  return (
    <TouchableOpacity 
      disabled={!isOccupied} 
      onPress={onPress}
      style={{
        width: 120 * sizeMultiplier,
        height: 160 * sizeMultiplier,
        alignItems: 'center',
        justifyContent: 'flex-end',
        position: 'relative',
        marginHorizontal: 8,
      }}
    >
      {/* building coordinate tag */}
      <Text style={{ position: 'absolute', top: 4, left: 4, fontSize: 9, color: '#475569', fontFamily: 'monospace' }}>
        #{slotNumber.toString().padStart(2, '0')}
      </Text>

      {isOccupied ? (
        <View style={{ width: '100%', height: '80%', alignItems: 'center', justifyContent: 'center' }}>
          {/* dynamic storefront graphic depending on vendor tier */}
          <View style={{
            width: '90%',
            height: '90%',
            backgroundColor: tier === 'DIAMOND' ? '#701a75' : tier === 'PLATINUM' ? '#1e1b4b' : '#1e293b',
            borderRadius: 12,
            borderWidth: 2,
            borderColor: tier === 'DIAMOND' ? '#f59e0b' : tier === 'PLATINUM' ? '#a78bfa' : '#64748b',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 8
          }}>
            <Image source={{ uri: shopLogoUrl }} style={{ width: 40, height: 40, borderRadius: 8, marginBottom: 4 }} />
            <Text numberOfLines={1} style={{ fontSize: 10, color: '#f8fafc', fontWeight: 'bold' }}>{shopName}</Text>
            <Text style={{ fontSize: 8, color: '#f59e0b', fontWeight: 'bold' }}>{tier}</Text>
          </View>
        </View>
      ) : (
        <View style={{ width: '100%', height: '80%', borderStyle: 'dashed', borderWidth: 1, borderColor: '#334155', borderRadius: 12, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={{ color: '#475569', fontSize: 10, fontWeight: 'bold' }}>VACANT SLOT</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};
\`\`\`
`,
  },
  {
    id: 'module-12-plan',
    title: 'Module 12: Weather',
    icon: 'Compass',
    summary: 'Climate-synchronized street overlays utilizing active city telemetry to render rain particle effects across virtual grids.',
    contentMarkdown: `### Module 12: Climate-Synchronized Environmental Overlays
To maximize sensory engagement, **Giggl** features localized weather sync. The platform retrieves regional atmospheric conditions in Tamil Nadu to draw matching overlays (heavy monsoon rains, golden dust hours, starry clear nights) across user screens.

---

### 1. Integration Service: weatherService.ts
\`\`\`typescript
import { supabase } from '../lib/supabase';

export const weatherService = {
  /**
   * Fetches the current weather for a specific district using OpenWeather proxy routes
   */
  async fetchDistrictWeather(districtName: string): Promise<{ condition: 'SUNNY' | 'RAIN' | 'OVERCAST' | 'NIGHT' }> {
    try {
      const { data, error } = await supabase.functions.invoke('get-weather', {
        body: { district: districtName }
      });
      if (error || !data) return { condition: 'SUNNY' };
      return data;
    } catch {
      // Fallback depending on Indian Standard Time clocks
      const hour = new Date().getHours();
      const isNight = hour >= 18 || hour <= 5;
      return { condition: isNight ? 'NIGHT' : 'SUNNY' };
    }
  }
};
\`\`\`
`,
  },
  {
    id: 'module-13-plan',
    title: 'Module 13: Giggl AI',
    icon: 'GitMerge',
    summary: 'Smart intent-matching and automated service tagging utilizing Gemini 2.5 models to optimize customer search query workflows.',
    contentMarkdown: `### Module 13: AI Intent Search & Auto-Tagging
This module leverages **Gemini 2.5 Flash** models to parsing complex customer search queries (e.g. *"traditional wedding music for cheap in Coimbatore"*) and automatically map them to structural database parameters.

---

### 1. AI Proxy Router Entry Point
\`\`\`typescript
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const router = express.Router();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

router.post('/api/ai/intent', async (req, res) => {
  const { query } = req.body;
  if (!query) return res.status(400).json({ error: 'Missing customer query' });

  try {
    const prompt = \`
      You are an expert search assistant for Giggl, the Tamil Nadu Cultural Marketplace.
      Parse the following customer search query and return a clean JSON object.
      
      Query: "\${query}"
      
      Output Schema:
      {
        "category": "Photography & Videography" | "Catering & Traditional Cook" | "Bridal & Event Decor" | null,
        "maxBudget": number | null,
        "district": string | null,
        "tags": string[] (extracted keywords, e.g., ["wedding", "traditional", "cheap"])
      }
    \`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const parsed = JSON.parse(response.text.trim());
    res.json(parsed);
  } catch (err) {
    res.status(500).json({ error: 'AI processing failed' });
  }
});

export default router;
\`\`\`
`,
  },
  {
    id: 'module-14-plan',
    title: 'Module 14: Razorpay Gateway',
    icon: 'Shield',
    summary: 'Native API integrations, secure escrow ledger updates, and automated vendor payout transfers.',
    contentMarkdown: `### Module 14: Razorpay Gateways & Escrow Transfers
This module manages transactional payments in **Giggl**. It handles double-signature checks, parses Razorpay payment verifications, and manages the locked escrow account system.

---

### 1. Payment Verification Flow
1.  **Checkout Setup**: Customer triggers checkout. The server invokes Razorpay to lock an order ID based on the required booking advance.
2.  **Signature Handshake**: Upon success, Razorpay yields a payment signature hash.
3.  **Security Webhook Audit**: The backend confirms the signature. If authentic, the transaction is registered, and the booking moves to \`ESCROW_PAID\` status.

---

### 2. Transaction Audit Ledger Table
\`\`\`sql
-- A. Ledger Double-Entry Audit Logs
CREATE TABLE public.payments_ledger (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES public.bookings(id) ON DELETE RESTRICT NOT NULL,
  payment_gateway_id VARCHAR(150) UNIQUE NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  escrow_state VARCHAR(50) CHECK (escrow_state IN ('LOCKED', 'RELEASED_TO_VENDOR', 'REFUNDED_TO_CUSTOMER')) DEFAULT 'LOCKED' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);
\`\`\`
`,
  },
  {
    id: 'module-15-plan',
    title: 'Module 15: Launch Optimization',
    icon: 'ListChecks',
    summary: 'Hermes engine alignments, background assets compression, local SQLite fallback caches, and App Store readiness checklists.',
    contentMarkdown: `### Module 15: Launch & Mobile Production Optimization
This module contains the final, critical deployment rules to ship **Giggl** to iOS TestFlight and Google Play Console.

---

### 1. Build Tuning Checklist
*   **Hermes Engine Engine**: Enforce native bytecode compilation. Enabled via \`hermesEnabled: true\` in \`app.json\`.
*   **Asset Bundler Compression**: All vector icons and PNG graphics run through automated SVG pipeline utilities.
*   **Offline Fallback Sync**: Implements React Native offline cache engines leveraging local SQLite adapters.

---

### 2. App Store Submission Setup
*   Ensure all camera and microphone privacy strings are defined inside iOS \`Info.plist\`.
*   Configure the Android bundle target SDK to v34+.`
  }
];




