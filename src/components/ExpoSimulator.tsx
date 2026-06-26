/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  Wifi, 
  Battery, 
  RotateCcw, 
  Sparkles, 
  LogIn, 
  MapPin, 
  Store, 
  User, 
  Briefcase, 
  ShieldAlert, 
  ArrowLeft, 
  CheckCircle, 
  FileText, 
  Trash2, 
  TrendingUp, 
  Upload, 
  Plus, 
  AlertCircle, 
  Compass, 
  Eye, 
  Sliders, 
  Bell, 
  CloudRain, 
  Sun,
  FileCheck,
  ChevronRight,
  LogOut,
  Star,
  Volume2,
  VolumeX,
  MessageSquare,
  Heart,
  Phone,
  Map,
  Clock,
  Share2,
  Calendar,
  Shield,
  Search,
  Bookmark,
  Camera,
  Flower2,
  Utensils,
  Music
} from 'lucide-react';
import { 
  UserRole, 
  SimulatorScreen, 
  District, 
  ServiceCategory, 
  SellerRecord, 
  CustomerRecord, 
  DevLog,
  BookingRecord,
  BlockedDateRecord,
  AvailabilitySlotRecord,
  BookingLogRecord
} from '../types';
import { useDiscoveryStore } from '../data/discoveryStore';
import { useBookingStore } from '../data/bookingStore';
import { useChatStore } from '../data/chatStore';
import { useReviewStore } from '../data/reviewStore';
import BookingWizard from './BookingWizard';
import CustomerDashboard from './CustomerDashboard';
import SellerDashboard from './SellerDashboard';

interface SellerExtendedData {
  id: string;
  rating: number;
  totalReviews: number;
  tierBadge: string;
  experience: string;
  workingHours: string;
  address: string;
  languages: string[];
  contactOptions: { phone: string; maskedPhone: string };
  photos: { url: string; category: string }[];
  videos: { id: string; title: string; duration: string; views: string; thumbnail: string; streamUrl: string }[];
  reels: { title: string; likes: string; thumbnail: string }[];
  packages: {
    type: 'basic' | 'standard' | 'premium' | 'custom';
    name: string;
    price: string;
    advance: string;
    description: string;
    included: string[];
    duration: string;
  }[];
  reviews: {
    id: string;
    customerName: string;
    rating: number;
    comment: string;
    images?: string[];
    bookingVerified: boolean;
  }[];
}

const SELLER_PROFILES_EXTENDED: Record<string, SellerExtendedData> = {
  sel_1: {
    id: 'sel_1',
    rating: 4.85,
    totalReviews: 34,
    tierBadge: 'Platinum Elite Partner',
    experience: '15+ Years House Painting & Restoration',
    workingHours: 'Mon - Sat: 8:00 AM - 6:00 PM',
    address: '32, South Usman Road, T-Nagar, Chennai - 600017',
    languages: ['Tamil', 'English'],
    contactOptions: { phone: '+91 98452 11029', maskedPhone: '+91 98452 XXXXX' },
    photos: [
      { url: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=500', category: 'Living Room' },
      { url: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=500', category: 'Exterior' },
      { url: 'https://images.unsplash.com/photo-1527244414045-3142dd28522e?w=500', category: 'Accent Wall' },
      { url: 'https://images.unsplash.com/photo-1507504038482-7621c518ce4e?w=500', category: 'Textures' },
      { url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500', category: 'Modern Hall' },
      { url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500', category: 'Before-After' }
    ],
    videos: [
      { id: 'v1_1', title: 'T-Nagar Corporate Office Texture Rollout', duration: '1:15', views: '1.2K', thumbnail: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400', streamUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'v1_2', title: 'Traditional Heritage Home Revamp Process', duration: '3:40', views: '840', thumbnail: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400', streamUrl: 'https://www.w3schools.com/html/movie.mp4' }
    ],
    reels: [
      { title: 'Satisfying Wall Scraper Run ⚡', likes: '8.2K', thumbnail: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300' },
      { title: 'Chennai Paint Speedrun!', likes: '15K', thumbnail: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=300' },
      { title: 'Gold Accent Wall Reveal ✨', likes: '11.4K', thumbnail: 'https://images.unsplash.com/photo-1527244414045-3142dd28522e?w=300' }
    ],
    packages: [
      {
        type: 'basic',
        name: 'Starter Room Repaint',
        price: '₹4,500',
        advance: '₹900',
        description: 'Single room wall prepping and 2-coat emulsion paint. Perfect for basic restoration.',
        included: ['1 Room Walls & Ceiling', 'Wall Scraping & Minor Crack Filling', 'Premium Asian Paints Emulsion', '1-Year Warranty'],
        duration: '1 Day'
      },
      {
        type: 'standard',
        name: 'Full 2BHK Apartment Glow',
        price: '₹18,000',
        advance: '₹3,600',
        description: 'Complete 2BHK walls, ceiling prep, and painting with royal shine pearl finish paint.',
        included: ['All Walls & Ceilings (2BHK)', 'Full Wall Putty Smoothing', 'Royal Shine Emulsion Paint', 'Furniture Moving & Protection Masque', 'Deep Post-Paint Cleaning', '3-Year Warranty'],
        duration: '3 Days'
      },
      {
        type: 'premium',
        name: 'Luxury Villa Custom Texture Pack',
        price: '₹45,500',
        advance: '₹9,100',
        description: 'Premium designer wall textures, metallic trims, and complete interior/exterior weathercoat sealing.',
        included: ['All Rooms & Custom Features', 'Metallic Accent Textures (3 Walls)', 'Damp-Proof Primer Basecoat', 'Apex Weathercoat Exterior Protection', 'Dedicated Project Supervisor', '5-Year Structural Warranty'],
        duration: '5 Days'
      },
      {
        type: 'custom',
        name: 'Commercial & Multi-Floor Consult',
        price: 'Contact for Quote',
        advance: '₹2,000 Consult Deposit',
        description: 'Full-scale on-site evaluation for corporate offices, wedding halls, and multi-tenant complexes.',
        included: ['Complete Moisture Level Audit', '3D Digital Color Consultation', 'Relocating Services Coordination', 'Formal Government Billing Compliances'],
        duration: 'Tailored'
      }
    ],
    reviews: [
      { id: 'rev_1_1', customerName: 'Subramanian S.', rating: 5, comment: 'Extremely professional work! They protected all my furniture with plastic sheets and cleaned up perfectly after the job. Highly recommended.', bookingVerified: true },
      { id: 'rev_1_2', customerName: 'Rajesh Kumar', rating: 4, comment: 'Great speed and smooth finish. Minor delay on day 2 due to rain, but they worked extra hours to finish on schedule.', bookingVerified: true }
    ]
  },
  sel_2: {
    id: 'sel_2',
    rating: 4.96,
    totalReviews: 58,
    tierBadge: 'Heritage Gold Partner',
    experience: '8+ Years Traditional Temple Stage Decor',
    workingHours: 'All Days: 7:00 AM - 9:00 PM',
    address: '15/3, East Chithirai Street, Madurai Temple Area, Madurai - 625001',
    languages: ['Tamil', 'English', 'Telugu'],
    contactOptions: { phone: '+91 73581 04958', maskedPhone: '+91 73581 XXXXX' },
    photos: [
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500', category: 'Mandap' },
      { url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=500', category: 'Welcome Gate' },
      { url: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500', category: 'Stage Backdrop' },
      { url: 'https://images.unsplash.com/photo-1519225495810-7517c296517a?w=500', category: 'Traditional Lights' },
      { url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=500', category: 'Reception Floral' },
      { url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=500', category: 'Vilakku Setups' }
    ],
    videos: [
      { id: 'v2_1', title: 'Traditional Jasmine Stage Setup Teaser', duration: '2:10', views: '4.5K', thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=400', streamUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'v2_2', title: 'Royal Madurai Palace Theme Walkthrough', duration: '4:15', views: '12K', thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400', streamUrl: 'https://www.w3schools.com/html/movie.mp4' }
    ],
    reels: [
      { title: 'Madurai Malli Garland Speedrun! 🌸', likes: '12K', thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=300' },
      { title: 'Transforming 1000 sqft in 4 Hours!', likes: '24K', thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300' },
      { title: 'The Royal Canopy Reveal 👑', likes: '18.2K', thumbnail: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=300' }
    ],
    packages: [
      {
        type: 'basic',
        name: 'Malli Welcome Arch',
        price: '₹25,000',
        advance: '₹5,000',
        description: 'Fresh Madurai jasmine and marigold decoration for entrance gate + traditional welcome items.',
        included: ['Main Entrance Arch Setup', '2 Fresh South Indian Banana Trees', 'Agal Vilakku Traditional Welcome Trays', 'All transportation within Madurai'],
        duration: '1 Day'
      },
      {
        type: 'standard',
        name: 'Traditional Stage Stage Decor',
        price: '₹65,000',
        advance: '₹13,000',
        description: 'Complete stage setup with floral backdrop, traditional brass vilakku, and luxury seating arrangement.',
        included: ['Full Stage Backdrop (16x10ft)', 'Fresh Lotus & Marigold Hanging Streams', '2 Massive Brass Oil Lamps (Vilakku)', 'Royal Canopy Draperies', 'Premium Stage Carpet & Bride/Groom Seating'],
        duration: '1 Day'
      },
      {
        type: 'premium',
        name: 'Royal Madurai Palace wedding theme',
        price: '₹1,50,000',
        advance: '₹30,000',
        description: 'Exquisite luxury palace stage styling with custom temple carvings, LED lighting, and real rose corridors.',
        included: ['Fiber Carved Palace Backdrop Pillars', 'Fresh Rose, Orchid & Jasmine Canopy Decor', 'Full Ambient Stage Spotlighting Grid', '100ft Fresh Flower Guest Walkway Corridor', 'Dedicated On-Site Coordination Manager'],
        duration: '2 Days'
      },
      {
        type: 'custom',
        name: 'Mega Venue Custom Festival Styling',
        price: 'Contact for Quote',
        advance: '₹5,000 Deposit',
        description: 'Custom styling for grand multi-day temple festivals, sports arenas, or massive convention centers.',
        included: ['Unlimited Site Surveys & Structural Plans', '3D CAD Architectural Venue Renderings', 'Fire-Safe Traditional Material Sourcing', '24/7 Standby Support Crew'],
        duration: 'Tailored'
      }
    ],
    reviews: [
      { id: 'rev_2_1', customerName: 'Meenakshi Sundaram', rating: 5, comment: 'The stage was absolutely magical! The aroma of fresh Madurai Mallipoo filled the entire mandapam. Everyone praised the decoration.', bookingVerified: true },
      { id: 'rev_2_2', customerName: 'Karthikeyan P.', rating: 5, comment: 'Flawless execution! They arrived at the hall at 3:00 AM to finish setups on time. Professional team.', bookingVerified: true }
    ]
  },
  sel_3: {
    id: 'sel_3',
    rating: 4.90,
    totalReviews: 72,
    tierBadge: 'Silver Star Cook',
    experience: '25+ Years Traditional Banana Leaf Catering',
    workingHours: 'Mon - Sun: 6:00 AM - 10:00 PM',
    address: '82, Cross Cut Road, Gandhipuram, Coimbatore - 641012',
    languages: ['Tamil', 'English', 'Malayalam'],
    contactOptions: { phone: '+91 94432 84122', maskedPhone: '+91 94432 XXXXX' },
    photos: [
      { url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=500', category: 'Biryani Feast' },
      { url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=500', category: 'Live Counter' },
      { url: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=500', category: 'Banana Leaf Traditional' },
      { url: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500', category: 'Traditional Desserts' },
      { url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=500', category: 'Sweets & Payasam' },
      { url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=500', category: 'Hospitality Staff' }
    ],
    videos: [
      { id: 'v3_1', title: 'Interactive Sambar Recipe & Boiling Process', duration: '5:30', views: '2.8K', thumbnail: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=400', streamUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' },
      { id: 'v3_2', title: 'Wedding Feast 1000+ Guests Live Serving Vlog', duration: '8:12', views: '15K', thumbnail: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=400', streamUrl: 'https://www.w3schools.com/html/movie.mp4' }
    ],
    reels: [
      { title: 'Satisfying Ghee Pouring on Hot Pongal! 🧈', likes: '18K', thumbnail: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=300' },
      { title: 'Making 5000 Soft Idlis in 1 Hour!', likes: '42K', thumbnail: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=300' },
      { title: 'Live Elaneer Payasam Hand-Crush 🥥', likes: '31.5K', thumbnail: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300' }
    ],
    packages: [
      {
        type: 'basic',
        name: 'Traditional Breakfast Feast',
        price: '₹150 / Plate',
        advance: '₹3,000 Base Deposit',
        description: 'Authentic traditional South Indian breakfast served hot on banana leaves.',
        included: ['Unlimited leaf serving of 8 items', 'Hot Idli, Pongal, Vada, Sambar, 2 Chutneys, Kesari', 'Live Authentic Kumbakonam Filter Coffee Station', 'Uniformed Traditional Serving Staff'],
        duration: 'Breakfast'
      },
      {
        type: 'standard',
        name: 'Royal Tamil Festive Lunch (28 Items)',
        price: '₹450 / Plate',
        advance: '₹9,000 Base Deposit',
        description: 'A complete grand marriage feast served in standard tradition with triple sweet payasams.',
        included: ['Authentic Banana Leaf Menu (28 Traditional Items)', 'Paruppu-Ney, Sambar, Rasam, Vatha Kuzhambu', '3 Types of Traditional Payasam & Appalam/Vadai', 'Mineral Water Bottles', 'Plate/Leaf Waste Eco-Safe Disposal', 'Live Hot Appalam & Vadai Fry Station'],
        duration: 'Lunch Session'
      },
      {
        type: 'premium',
        name: 'Elite Fusion Grand Feast (40+ Items)',
        price: '₹750 / Plate',
        advance: '₹15,000 Base Deposit',
        description: 'Traditional heavy meal meets premium chats, live pan-Asian counters, and interactive mocktail bars.',
        included: ['Banana Leaf or Royal Buffet Layout Choice', '4 Live Counters (Chats, Dosas, Mocktails, Appam)', 'Fresh Fruits, Ice Cream & Fusion Dessert Bar', 'Premium Elite Wait Staff', 'Decorative Food Stalls with Brass Chafing Dishes'],
        duration: 'Full-Day'
      },
      {
        type: 'custom',
        name: 'Corporate & Temple Annadhanam Catering',
        price: 'Contact for Quote',
        advance: '₹4,000 Deposit',
        description: 'Hygienic bulk-cooking for temples, corporate meetups, or community charity feeds.',
        included: ['Pure Vegetarian Non-Garlice Options Available', 'Strict ISO Hygiene Cooking Process Audit', 'Custom Stainless Steel Transportation Vessels', 'Setup & Cleaning Teams Included'],
        duration: 'Flexible'
      }
    ],
    reviews: [
      { id: 'rev_3_1', customerName: 'Anitha Venkatesh', rating: 5, comment: 'The Elaneer Payasam was absolutely heavenly! Guests are still talking about the quality of the food. Best wedding caterer in Coimbatore.', bookingVerified: true },
      { id: 'rev_3_2', customerName: 'Senthil Kumar', rating: 5, comment: 'Outstanding hospitality and prompt service. Food was piping hot and served with traditional love. Worth every rupee.', bookingVerified: true }
    ]
  },
  sel_m6_1: {
    id: 'sel_m6_1',
    rating: 4.95,
    totalReviews: 128,
    tierBadge: 'Titanium Elite Partner',
    experience: '10+ Years Cinematic & Candid Wedding Films',
    workingHours: 'All Days: 9:00 AM - 8:00 PM',
    address: '88, Cathedral Road, Gopalapuram, Chennai - 600086',
    languages: ['Tamil', 'English', 'Hindi'],
    contactOptions: { phone: '+91 94440 12345', maskedPhone: '+91 94440 XXXXX' },
    photos: [
      { url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500', category: 'Couples' },
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500', category: 'Candids' }
    ],
    videos: [
      { id: 'v_m6_1_1', title: 'The Royal Palace Wedding Cinema Highlight', duration: '4:20', views: '24K', thumbnail: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=400', streamUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
    ],
    reels: [
      { title: 'Cinematic Slow Motion Couple Entry 💫', likes: '45K', thumbnail: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300' }
    ],
    packages: [
      {
        type: 'basic',
        name: 'Starter Candid Capture',
        price: '₹35,000',
        advance: '₹7,000',
        description: 'Single session candid shoot plus a high-quality wedding album.',
        included: ['1 Lead Photographer', 'Unlimited Digital Captures', '30-Page Premium Album', 'High-Res Digital Delivery'],
        duration: '1 Day'
      },
      {
        type: 'standard',
        name: 'Cinematic Wedding Film Pack',
        price: '₹95,000',
        advance: '₹19,000',
        description: 'Multi-day candid capture, drone footage, and a 4-minute custom wedding highlights film.',
        included: ['2 Photographers & 1 Cinematographer', 'Cinematic Wedding Teaser & Film', '4K Aerial Drone Coverage', '100-Page Premium Album'],
        duration: '2 Days'
      }
    ],
    reviews: [
      { id: 'rev_m6_1_1', customerName: 'Deepika S.', rating: 5, comment: 'Absolutely mesmerizing films! Vasanth captures emotions beautifully. Highly recommended!', bookingVerified: true }
    ]
  },
  sel_m6_2: {
    id: 'sel_m6_2',
    rating: 4.89,
    totalReviews: 212,
    tierBadge: 'Heritage Gold Partner',
    experience: '12+ Years Traditional Kongu Catering',
    workingHours: 'All Days: 6:00 AM - 9:00 PM',
    address: '42, Avinashi Road, Peelamedu, Coimbatore - 641004',
    languages: ['Tamil', 'English'],
    contactOptions: { phone: '+91 98422 98765', maskedPhone: '+91 98422 XXXXX' },
    photos: [
      { url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=500', category: 'Leaf Feast' }
    ],
    videos: [
      { id: 'v_m6_2_1', title: 'Traditional Kongu Sambar & Payasam Prep', duration: '6:15', views: '11K', thumbnail: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=400', streamUrl: 'https://www.w3schools.com/html/mov_bbb.mp4' }
    ],
    reels: [
      { title: 'Making 100 Litres of Hot Elaneer Payasam! 🥥', likes: '38K', thumbnail: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=300' }
    ],
    packages: [
      {
        type: 'basic',
        name: 'Traditional Leaf Feast',
        price: '₹450 / Plate',
        advance: '₹5,000 Base Deposit',
        description: 'Authentic 24-item traditional Tamil leaf meal with dual payasams.',
        included: ['Full Leaf Service', 'Unlimited Servings', 'Dual Traditional Payasams', 'Mineral Water Stalls'],
        duration: '1 Session'
      }
    ],
    reviews: [
      { id: 'rev_m6_2_1', customerName: 'Manickam V.', rating: 5, comment: 'Piping hot and authentic Kongu flavors! The guests were super impressed.', bookingVerified: true }
    ]
  },
  sel_m6_3: {
    id: 'sel_m6_3',
    rating: 4.98,
    totalReviews: 174,
    tierBadge: 'Titanium Elite Partner',
    experience: '18+ Years Royal Temple Stage Decor',
    workingHours: 'All Days: 7:00 AM - 10:00 PM',
    address: '10, Town Hall Road, Madurai - 625001',
    languages: ['Tamil', 'English', 'Telugu'],
    contactOptions: { phone: '+91 94430 55443', maskedPhone: '+91 94430 XXXXX' },
    photos: [
      { url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=500', category: 'Temple Theme' }
    ],
    videos: [],
    reels: [],
    packages: [
      {
        type: 'standard',
        name: 'Majestic Temple Theme Decor',
        price: '₹1,20,000',
        advance: '₹24,000',
        description: 'Stunning Madurai temple-style flower decoration with royal lights and drapes.',
        included: ['Main Temple Mandap Decor', '10,000 Fresh Jasmine Flowers', 'LED Spotlights Layout', 'Entrance Welcome Arches'],
        duration: '2 Days'
      }
    ],
    reviews: []
  },
  sel_m6_4: {
    id: 'sel_m6_4',
    rating: 4.78,
    totalReviews: 45,
    tierBadge: 'Premium Silver Partner',
    experience: '6+ Years High-Fashion Bridal Makeovers',
    workingHours: 'All Days: 8:00 AM - 7:00 PM',
    address: '154, Omalur Main Road, Salem - 636004',
    languages: ['Tamil', 'English'],
    contactOptions: { phone: '+91 73580 88221', maskedPhone: '+91 73580 XXXXX' },
    photos: [],
    videos: [],
    reels: [],
    packages: [
      {
        type: 'basic',
        name: 'HD Airbrush Makeup',
        price: '₹12,000',
        advance: '₹2,000',
        description: 'Professional high-definition airbrush makeup with hair styling and draping.',
        included: ['HD Airbrushing', 'Premium Hair Styling', 'Saree/Drape Wrapping', 'Touch-up Kit'],
        duration: '4 Hours'
      }
    ],
    reviews: []
  },
  sel_m6_5: {
    id: 'sel_m6_5',
    rating: 4.83,
    totalReviews: 62,
    tierBadge: 'Heritage Gold Partner',
    experience: '8+ Years Concert-Style DJ Mixes & Audio',
    workingHours: 'All Days: 10:00 AM - 11:00 PM',
    address: '5, Cantonment, Trichy - 620001',
    languages: ['Tamil', 'English'],
    contactOptions: { phone: '+91 94421 77665', maskedPhone: '+91 94421 XXXXX' },
    photos: [],
    videos: [],
    reels: [],
    packages: [
      {
        type: 'standard',
        name: 'Sangeet DJ Night',
        price: '₹18,000',
        advance: '₹3,000',
        description: 'Energetic Tamil sangeet mix, complete sound system, and moving spotlights.',
        included: ['Professional Live DJ', 'Double 15" JBL Bass Speakers', 'Wireless Mics & Trussing', '4 Moving Laser Heads'],
        duration: '5 Hours'
      }
    ],
    reviews: []
  },
  sel_m6_6: {
    id: 'sel_m6_6',
    rating: 4.65,
    totalReviews: 31,
    tierBadge: 'Premium Silver Partner',
    experience: '5+ Years Premium Guest & Event Logistics',
    workingHours: 'All Days: 24/7',
    address: '22, Brough Road, Erode - 638001',
    languages: ['Tamil', 'English'],
    contactOptions: { phone: '+91 98430 44556', maskedPhone: '+91 98430 XXXXX' },
    photos: [],
    videos: [],
    reels: [],
    packages: [
      {
        type: 'basic',
        name: 'Luxury Car Entry',
        price: '₹15,000',
        advance: '₹3,000',
        description: 'Audi A6 or BMW 5-Series decorated vehicle for premium couple arrival.',
        included: ['Luxury Sedan', '6 Hours Rental limit', 'Professional Uniformed Chauffeur', 'Elegant Floral Decor Trim'],
        duration: '6 Hours'
      }
    ],
    reviews: []
  },
  sel_m6_7: {
    id: 'sel_m6_7',
    rating: 4.91,
    totalReviews: 56,
    tierBadge: 'Heritage Gold Partner',
    experience: '9+ Years Outdoor & Candid Creative Capture',
    workingHours: 'All Days: 9:00 AM - 9:00 PM',
    address: '12, South Car Street, Tirunelveli - 627006',
    languages: ['Tamil', 'English'],
    contactOptions: { phone: '+91 94435 11223', maskedPhone: '+91 94435 XXXXX' },
    photos: [],
    videos: [],
    reels: [],
    packages: [
      {
        type: 'basic',
        name: 'Couple Pre-Wedding',
        price: '₹20,000',
        advance: '₹4,000',
        description: 'Scenic outdoor photoshoot with custom color grading and short teaser reel.',
        included: ['1 Lead Creative Director', '4 Hours Outdoor Session', '20 Fine Art Digital Deliverables', '1 Cinematic Social Reel'],
        duration: '4 Hours'
      }
    ],
    reviews: []
  },
  sel_m6_8: {
    id: 'sel_m6_8',
    rating: 4.97,
    totalReviews: 89,
    tierBadge: 'Titanium Elite Partner',
    experience: '11+ Years Arena DJ & Massive Event Sound',
    workingHours: 'All Days: 10:00 AM - 11:30 PM',
    address: '110, Anna Salai, Teynampet, Chennai - 600018',
    languages: ['Tamil', 'English', 'Hindi'],
    contactOptions: { phone: '+91 73585 99887', maskedPhone: '+91 73585 XXXXX' },
    photos: [],
    videos: [],
    reels: [],
    packages: [
      {
        type: 'standard',
        name: 'Grand Wedding Concert',
        price: '₹65,000',
        advance: '₹13,000',
        description: 'Spectacular arena-grade sound, massive LED backdrop wall, dual fog machine blasts, and elite live remix set.',
        included: ['Award-Winning Headlining DJ', 'Line Array Concert Speakers', '16x10ft P3 LED Video Wall', 'CO2 & Dry Ice Fog Blasters', 'Elite Concert Lighting Choreography'],
        duration: '6 Hours'
      }
    ],
    reviews: []
  }
};

interface ExpoSimulatorProps {
  onAddLog: (type: 'INFO' | 'SUCCESS' | 'WARNING' | 'DATABASE' | 'ROUTER', message: string) => void;
}

export const ExpoSimulator: React.FC<ExpoSimulatorProps> = ({ onAddLog }) => {
  // Navigation State
  const [screen, setScreen] = useState<SimulatorScreen>('SPLASH');
  const [history, setHistory] = useState<SimulatorScreen[]>([]);
  
  // Simulated Authentication State
  const [currentEmail, setCurrentEmail] = useState<string>('');
  const [currentUserRole, setCurrentUserRole] = useState<UserRole | null>(null);
  const [customerEmail, setCustomerEmail] = useState<string>('');
  const [sellerEmail, setSellerEmail] = useState<string>('');
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  
  // Immersive state
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory | null>(null);
  const [isRaining, setIsRaining] = useState<boolean>(false);
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  const [profileActiveTab, setProfileActiveTab] = useState<'photos' | 'videos' | 'reels' | 'profile'>('photos');
  
  // Multi-step Registration Wizard State
  const [regStep, setRegStep] = useState<number>(1);
  const [regBusinessName, setRegBusinessName] = useState<string>('');
  const [regOwnerName, setRegOwnerName] = useState<string>('');
  const [regPhone, setRegPhone] = useState<string>('');
  const [regDistrict, setRegDistrict] = useState<District>('Chennai');
  const [regCategory, setRegCategory] = useState<ServiceCategory>('Electrical & Plumbing');
  const [regDescription, setRegDescription] = useState<string>('');
  const [regLogo, setRegLogo] = useState<string>('https://images.unsplash.com/photo-1628157582853-a796fa650a6a?w=150');
  const [regBanner, setRegBanner] = useState<string>('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600');
  const [regAadhaar, setRegAadhaar] = useState<string>('');
  const [regPan, setRegPan] = useState<string>('');
  const [regGst, setRegGst] = useState<string>('');

  // Module 5 Seller Profile Simulation States
  const [selectedPhotoUrl, setSelectedPhotoUrl] = useState<string | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [videoPlaying, setVideoPlaying] = useState<boolean>(false);
  const [videoProgress, setVideoProgress] = useState<number>(12);
  const [activeReelIndex, setActiveReelIndex] = useState<number>(0);
  const [reelsMuted, setReelsMuted] = useState<boolean>(true);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [bookingDate, setBookingDate] = useState<string>('2026-07-15');
  const [bookingPackage, setBookingPackage] = useState<'basic' | 'standard' | 'premium' | 'custom'>('standard');
  const [bookingNotes, setBookingNotes] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [showChatModal, setShowChatModal] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<Array<{ sender: 'customer' | 'seller', text: string, time: string }>>([]);
  const [typedMessage, setTypedMessage] = useState<string>('');
  const [showCallModal, setShowCallModal] = useState<boolean>(false);
  const [callModalType, setCallModalType] = useState<'direct' | 'masked'>('direct');

  // Simulated Database Collections
  const [sellers, setSellers] = useState<SellerRecord[]>([
    {
      id: 'sel_1',
      email: 'selvam@paintingservices.com',
      business_name: 'Selvam Paint Masters',
      owner_name: 'Selvamurugan K',
      phone: '+91 98452 11029',
      district: 'Chennai',
      category: 'House Cleaning & Painting',
      description: 'Traditional Tamil home exterior & structural paint experts. Over 15 years servicing commercial venues in T-Nagar.',
      logo_url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150',
      banner_url: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600',
      aadhaar_url: 'aadhaar_selvam.pdf',
      pan_url: 'pan_selvam.pdf',
      status: 'APPROVED',
      created_at: '2026-05-10T08:00:00Z'
    },
    {
      id: 'sel_2',
      email: 'arthi@bridalstudios.com',
      business_name: 'Arthi Bridal & Event Decor',
      owner_name: 'Arthi Natarajan',
      phone: '+91 73581 04958',
      district: 'Madurai',
      category: 'Bridal & Event Decor',
      description: 'Elegant Madurai temple-style wedding flower setups and visual events planners.',
      logo_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      banner_url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600',
      aadhaar_url: 'aadhaar_arthi.pdf',
      pan_url: 'pan_arthi.pdf',
      status: 'PENDING',
      created_at: '2026-06-24T10:15:00Z'
    },
    {
      id: 'sel_3',
      email: 'kathir@maduraicaterers.com',
      business_name: 'Kathir Traditional Catering',
      owner_name: 'Kathiresan Pandian',
      phone: '+91 94432 84122',
      district: 'Coimbatore',
      category: 'Catering & Traditional Cook',
      description: 'Serving premium traditional banana-leaf marriage food and regional snacks since 1998.',
      logo_url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=150',
      banner_url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600',
      aadhaar_url: 'aadhaar_kathir.pdf',
      pan_url: 'pan_kathir.pdf',
      status: 'CHANGES_REQUESTED',
      admin_notes: 'Uploaded Aadhaar card image is blur and illegible. Please scan and re-submit.',
      created_at: '2026-06-20T14:30:00Z'
    },
    {
      id: 'sel_m6_1',
      email: 'vasanth@chennaiphotography.com',
      business_name: 'Vasanth & Co Cinema',
      owner_name: 'Vasanth Ramanujan',
      phone: '+91 94440 12345',
      district: 'Chennai',
      category: 'Photography',
      description: 'Award-winning cinematic wedding films, traditional candids, and fine-art portraits. Based in Chennai, traveling worldwide.',
      logo_url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=150',
      banner_url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600',
      aadhaar_url: 'aadhaar_vasanth.pdf',
      pan_url: 'pan_vasanth.pdf',
      status: 'APPROVED',
      created_at: '2026-06-01T10:00:00Z'
    },
    {
      id: 'sel_m6_2',
      email: 'contact@konguroyal.com',
      business_name: 'Kongu Naadu Royal Catering',
      owner_name: 'Palani Swamy',
      phone: '+91 98422 98765',
      district: 'Coimbatore',
      category: 'Catering',
      description: 'Elaborate wedding leaf feasts, traditional Kongu meals, live appam stalls, and ultra-premium multi-cuisine wedding buffets.',
      logo_url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=150',
      banner_url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600',
      aadhaar_url: 'aadhaar_palani.pdf',
      pan_url: 'pan_palani.pdf',
      status: 'APPROVED',
      created_at: '2026-06-02T11:30:00Z'
    },
    {
      id: 'sel_m6_3',
      email: 'meenakshidecor@gmail.com',
      business_name: 'Meenakshi Garland & Stage Decor',
      owner_name: 'Sundaram Pillai',
      phone: '+91 94430 55443',
      district: 'Madurai',
      category: 'Decoration',
      description: 'Traditional Madurai jasmine streams, magnificent temple theme drapes, and cutting-edge LED-embedded wedding stages.',
      logo_url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=150',
      banner_url: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=600',
      aadhaar_url: 'aadhaar_sundaram.pdf',
      pan_url: 'pan_sundaram.pdf',
      status: 'APPROVED',
      created_at: '2026-06-03T09:15:00Z'
    },
    {
      id: 'sel_m6_4',
      email: 'glam@salemstudio.com',
      business_name: 'Salem Glam Bridal Studio',
      owner_name: 'Priyanka Sen',
      phone: '+91 73580 88221',
      district: 'Salem',
      category: 'Makeup',
      description: 'HD bridal glow, authentic South Indian temple-style hair braiding, airbrush makeup, and high-fashion makeover shoots.',
      logo_url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150',
      banner_url: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=600',
      aadhaar_url: 'aadhaar_priyanka.pdf',
      pan_url: 'pan_priyanka.pdf',
      status: 'APPROVED',
      created_at: '2026-06-04T16:45:00Z'
    },
    {
      id: 'sel_m6_5',
      email: 'dj@kavithaisound.com',
      business_name: 'Kavithai Sound & DJ Events',
      owner_name: 'Karthik Raja',
      phone: '+91 94421 77665',
      district: 'Trichy',
      category: 'DJ',
      description: 'High-bass modern concert speaker setups, custom Tamil folk-electronic fusion live mixes, and immersive 3D laser-lit dancefloors.',
      logo_url: 'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?w=150',
      banner_url: 'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?w=600',
      aadhaar_url: 'aadhaar_karthik.pdf',
      pan_url: 'pan_karthik.pdf',
      status: 'APPROVED',
      created_at: '2026-06-05T13:20:00Z'
    },
    {
      id: 'sel_m6_6',
      email: 'bookings@eroderoyal.com',
      business_name: 'Erode Royal Travels & Cabs',
      owner_name: 'Sekar Ganesan',
      phone: '+91 98430 44556',
      district: 'Erode',
      category: 'Travel',
      description: 'Premium guest travel coaches (21-45 Seater AC sleepers), luxury couple entry cars (Audi, BMW, vintage), and airport transfer operations.',
      logo_url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=150',
      banner_url: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600',
      aadhaar_url: 'aadhaar_sekar.pdf',
      pan_url: 'pan_sekar.pdf',
      status: 'APPROVED',
      created_at: '2026-06-06T14:10:00Z'
    },
    {
      id: 'sel_m6_7',
      email: 'capture@nellai.com',
      business_name: 'Nellai Candid Capture Studio',
      owner_name: 'Arunachalam M',
      phone: '+91 94435 11223',
      district: 'Tirunelveli',
      category: 'Photography',
      description: 'Breathtaking outdoor shoot coverage, traditional candid photos, family portraits, and cinematic high-definition post-production.',
      logo_url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=150',
      banner_url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=600',
      aadhaar_url: 'aadhaar_arunachalam.pdf',
      pan_url: 'pan_arunachalam.pdf',
      status: 'APPROVED',
      created_at: '2026-06-07T11:05:00Z'
    },
    {
      id: 'sel_m6_8',
      email: 'info@chennaibass.com',
      business_name: 'Chennai Bassline DJ & Lighting',
      owner_name: 'DJ Dinesh',
      phone: '+91 73585 99887',
      district: 'Chennai',
      category: 'DJ',
      description: 'Premium audio systems, LED wall backgrounds, live multi-genre remixes, dry-ice fog machines, and professional club-style event lighting.',
      logo_url: 'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?w=150',
      banner_url: 'https://images.unsplash.com/photo-1516873240891-4bf014598ab4?w=600',
      aadhaar_url: 'aadhaar_dinesh.pdf',
      pan_url: 'pan_dinesh.pdf',
      status: 'APPROVED',
      created_at: '2026-06-08T15:30:00Z'
    }
  ]);

  const [adminNotesText, setAdminNotesText] = useState<string>('');
  const [reviewingSeller, setReviewingSeller] = useState<SellerRecord | null>(null);
  const [adminTab, setAdminTab] = useState<'VERIFICATIONS' | 'MODERATION'>('VERIFICATIONS');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Module 7 Booking Wizard State
  const [bookingWizardPackage, setBookingWizardPackage] = useState<any | null>(null);
  const [bookingWizardStep, setBookingWizardStep] = useState<number>(1);
  const [wizardEventDate, setWizardEventDate] = useState<string>('');
  const [wizardEventTime, setWizardEventTime] = useState<string>('Morning Session (6 AM - 12 PM)');
  const [wizardEventType, setWizardEventType] = useState<string>('Wedding');
  const [wizardVenue, setWizardVenue] = useState<string>('');
  const [wizardGuestCount, setWizardGuestCount] = useState<number>(150);
  const [wizardNotes, setWizardNotes] = useState<string>('');

  // Seller Dashboard Tab & forms
  const [sellerDashboardActiveTab, setSellerDashboardActiveTab] = useState<'bookings' | 'calendar'>('bookings');
  const [sellerAlternativeBookingId, setSellerAlternativeBookingId] = useState<string | null>(null);
  const [sellerAlternativeDate, setSellerAlternativeDate] = useState<string>('');
  const [sellerAlternativeNotes, setSellerAlternativeNotes] = useState<string>('');
  const [sellerBlockDate, setSellerBlockDate] = useState<string>('');
  const [sellerBlockReason, setSellerBlockReason] = useState<string>('');

  // Customer Reschedule State
  const [customerRescheduleBookingId, setCustomerRescheduleBookingId] = useState<string | null>(null);
  const [customerRescheduleDate, setCustomerRescheduleDate] = useState<string>('');
  const [customerRescheduleTime, setCustomerRescheduleTime] = useState<string>('Morning Session (6 AM - 12 PM)');

  // Keep the customer discovery store synced with the live sellers array
  useEffect(() => {
    useDiscoveryStore.getState().syncWithSellersList(sellers);
  }, [sellers]);

  // Sync selected values to Zustand
  useEffect(() => {
    useDiscoveryStore.getState().selectDistrict(selectedDistrict);
  }, [selectedDistrict]);

  useEffect(() => {
    useDiscoveryStore.getState().selectCategory(selectedCategory);
  }, [selectedCategory]);

  const openShopFromDiscovery = (shopId: string) => {
    setSelectedShopId(shopId);
    useDiscoveryStore.getState().incrementShopView(shopId, currentEmail || 'anonymous_customer', onAddLog);
    
    // Add current search query to history if populated
    const query = useDiscoveryStore.getState().searchQuery;
    if (query.trim()) {
      useDiscoveryStore.getState().addSearchHistory(query, currentEmail || 'anonymous_customer', onAddLog);
    }
    
    onAddLog('SUCCESS', `Opened seller profile for: ${shopId}. Incremented shop_views.`);
    navigateTo('SELLER_PROFILE');
  };

  // Auto transition for Splash Screen
  useEffect(() => {
    if (screen === 'SPLASH') {
      const timer = setTimeout(() => {
        navigateTo('ENTRY');
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  // Handle route tracking for "Back" button inside smartphone
  const navigateTo = (nextScreen: SimulatorScreen) => {
    onAddLog('ROUTER', `Navigating: ${screen} -> ${nextScreen}`);
    setHistory(prev => [...prev, screen]);
    setScreen(nextScreen);
  };

  const handleBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      onAddLog('ROUTER', `Navigating Back: ${screen} -> ${prev}`);
      setHistory(prevHist => prevHist.slice(0, prevHist.length - 1));
      setScreen(prev);
    }
  };

  const resetAllSimulations = () => {
    onAddLog('INFO', 'Resetting simulator memory to default factory state.');
    setScreen('SPLASH');
    setHistory([]);
    setCurrentEmail('');
    setCurrentUserRole(null);
    setCustomerEmail('');
    setSellerEmail('');
    setSelectedDistrict(null);
    setSelectedCategory(null);
    setSelectedShopId(null);
    setRegStep(1);
    setRegBusinessName('');
    setRegOwnerName('');
    setRegPhone('');
    setRegAadhaar('');
    setRegPan('');
    setRegGst('');
    
    // Reset default sellers
    setSellers([
      {
        id: 'sel_1',
        email: 'selvam@paintingservices.com',
        business_name: 'Selvam Paint Masters',
        owner_name: 'Selvamurugan K',
        phone: '+91 98452 11029',
        district: 'Chennai',
        category: 'House Cleaning & Painting',
        description: 'Traditional Tamil home exterior & structural paint experts. Over 15 years servicing commercial venues in T-Nagar.',
        logo_url: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150',
        banner_url: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=600',
        aadhaar_url: 'aadhaar_selvam.pdf',
        pan_url: 'pan_selvam.pdf',
        status: 'APPROVED',
        created_at: '2026-05-10T08:00:00Z'
      },
      {
        id: 'sel_2',
        email: 'arthi@bridalstudios.com',
        business_name: 'Arthi Bridal & Event Decor',
        owner_name: 'Arthi Natarajan',
        phone: '+91 73581 04958',
        district: 'Madurai',
        category: 'Bridal & Event Decor',
        description: 'Elegant Madurai temple-style wedding flower setups and visual events planners.',
        logo_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
        banner_url: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600',
        aadhaar_url: 'aadhaar_arthi.pdf',
        pan_url: 'pan_arthi.pdf',
        status: 'PENDING',
        created_at: '2026-06-24T10:15:00Z'
      },
      {
        id: 'sel_3',
        email: 'kathir@maduraicaterers.com',
        business_name: 'Kathir Traditional Catering',
        owner_name: 'Kathiresan Pandian',
        phone: '+91 94432 84122',
        district: 'Coimbatore',
        category: 'Catering & Traditional Cook',
        description: 'Serving premium traditional banana-leaf marriage food and regional snacks since 1998.',
        logo_url: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=150',
        banner_url: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=600',
        aadhaar_url: 'aadhaar_kathir.pdf',
        pan_url: 'pan_kathir.pdf',
        status: 'CHANGES_REQUESTED',
        admin_notes: 'Uploaded Aadhaar card image is blur and illegible. Please scan and re-submit.',
        created_at: '2026-06-20T14:30:00Z'
      }
    ]);
  };

  // Login handler with Smart Admin Detection
  const executeLogin = (email: string, targetPersona: 'CUSTOMER' | 'SELLER') => {
    if (!email) {
      onAddLog('WARNING', 'Login blocked: Email input field is empty.');
      alert('Please enter a valid email address');
      return;
    }

    setIsLoggingIn(true);
    onAddLog('INFO', `Handshaking with Supabase Auth for: ${email}`);

    setTimeout(() => {
      setIsLoggingIn(false);
      const normalizedEmail = email.trim().toLowerCase();
      
      // 1. SMART ADMIN DETECTION
      // Email matches sivachalam59@gmail.com (user email) or admin@giggl.app
      const isAdmin = normalizedEmail === 'sivachalam59@gmail.com' || normalizedEmail === 'admin@giggl.app';

      if (isAdmin) {
        onAddLog('SUCCESS', `Database alert: ${email} listed in [admin_users]!`);
        onAddLog('DATABASE', `SELECT * FROM admin_users WHERE email = '${normalizedEmail}' => RECORD FOUND`);
        setCurrentEmail(email);
        setCurrentUserRole('ADMIN');
        navigateTo('ADMIN_PANEL');
        return;
      }

      // 2. REGULAR PERSONA HANDLERS
      setCurrentEmail(email);
      if (targetPersona === 'CUSTOMER') {
        onAddLog('SUCCESS', `Authenticated. Redirecting Customer session: ${email}`);
        setCurrentUserRole('CUSTOMER');
        navigateTo('DISTRICT_SELECTION');
      } else {
        setCurrentUserRole('SELLER');
        // Find existing seller profile
        const existingSeller = sellers.find(s => s.email.toLowerCase() === normalizedEmail);

        if (!existingSeller) {
          onAddLog('INFO', `New registration. Forwarding ${email} to verification wizard.`);
          navigateTo('SELLER_VERIFICATION');
        } else if (existingSeller.status === 'PENDING') {
          onAddLog('DATABASE', `Seller Profile: ${email} status is PENDING.`);
          navigateTo('SELLER_DASHBOARD_PENDING');
        } else if (existingSeller.status === 'CHANGES_REQUESTED') {
          onAddLog('DATABASE', `Seller Profile: ${email} status is CHANGES_REQUESTED. Admin notes: "${existingSeller.admin_notes}"`);
          // Load previous seller fields into wizard to simulate "Re-upload" flow
          setRegBusinessName(existingSeller.business_name);
          setRegOwnerName(existingSeller.owner_name);
          setRegPhone(existingSeller.phone);
          setRegDistrict(existingSeller.district);
          setRegCategory(existingSeller.category);
          setRegDescription(existingSeller.description);
          setRegAadhaar(existingSeller.aadhaar_url);
          setRegPan(existingSeller.pan_url);
          setRegStep(1);
          navigateTo('SELLER_VERIFICATION');
        } else if (existingSeller.status === 'APPROVED') {
          onAddLog('SUCCESS', `Seller Profile: ${email} status is APPROVED. Forwarding to Dashboard.`);
          navigateTo('SELLER_DASHBOARD_APPROVED');
        } else if (existingSeller.status === 'REJECTED') {
          onAddLog('WARNING', `Seller Profile: ${email} has been REJECTED. Access blocked.`);
          alert(`Your application has been rejected. Details: ${existingSeller.admin_notes || 'No description provided'}`);
        }
      }
    }, 1200);
  };

  // Seller Verification Submit
  const handleRegisterSubmit = () => {
    if (!regBusinessName || !regOwnerName || !regPhone || !regAadhaar || !regPan) {
      onAddLog('WARNING', 'Validation Failed: Empty required KYC fields.');
      alert('Please fill all mandatory fields and attach identity records.');
      return;
    }

    onAddLog('INFO', 'Uploading KYC files to secure [seller-documents] bucket...');
    onAddLog('DATABASE', `INSERT INTO sellers (email, business_name, owner_name, phone, district, category, aadhaar_url, pan_url, status)`);

    setTimeout(() => {
      // Find if we are updating an existing "Changes Requested" profile
      const existsIndex = sellers.findIndex(s => s.email.toLowerCase() === currentEmail.toLowerCase());
      
      const updatedSeller: SellerRecord = {
        id: existsIndex >= 0 ? sellers[existsIndex].id : 'sel_' + Math.random().toString(36).substr(2, 9),
        email: currentEmail,
        business_name: regBusinessName,
        owner_name: regOwnerName,
        phone: regPhone,
        district: regDistrict,
        category: regCategory,
        description: regDescription || `Premium services in ${regDistrict}`,
        logo_url: regLogo,
        banner_url: regBanner,
        aadhaar_url: regAadhaar,
        pan_url: regPan,
        gst_number: regGst,
        status: 'PENDING',
        created_at: new Date().toISOString()
      };

      if (existsIndex >= 0) {
        // Replace
        const copy = [...sellers];
        copy[existsIndex] = updatedSeller;
        setSellers(copy);
        onAddLog('SUCCESS', `Updated existing profile ${currentEmail}. Pending reviewer appraisal.`);
      } else {
        // Append
        setSellers(prev => [...prev, updatedSeller]);
        onAddLog('SUCCESS', `Successfully registered profile ${currentEmail}. Pushed to pending review queue.`);
      }

      navigateTo('SELLER_DASHBOARD_PENDING');
    }, 1000);
  };

  // Admin evaluation triggers
  const executeAdminAction = (sellerId: string, action: 'APPROVE' | 'REJECT' | 'REQUEST_CHANGES') => {
    onAddLog('DATABASE', `Admin triggering seller update. Transaction ID: ${sellerId}`);
    
    setSellers(prev => prev.map(s => {
      if (s.id === sellerId) {
        let newStatus: SellerRecord['status'] = 'PENDING';
        let notes = '';

        if (action === 'APPROVE') {
          newStatus = 'APPROVED';
          onAddLog('SUCCESS', `[SQL Update] SET sellers.status = 'APPROVED' WHERE id = '${sellerId}'`);
        } else if (action === 'REJECT') {
          newStatus = 'REJECTED';
          notes = adminNotesText || 'Application does not meet the necessary criteria.';
          onAddLog('WARNING', `[SQL Update] SET sellers.status = 'REJECTED' WHERE id = '${sellerId}'`);
        } else if (action === 'REQUEST_CHANGES') {
          newStatus = 'CHANGES_REQUESTED';
          notes = adminNotesText || 'Document fuzzy. Please upload higher-resolution image.';
          onAddLog('INFO', `[SQL Update] SET sellers.status = 'CHANGES_REQUESTED' WITH NOTES: "${notes}"`);
        }

        return {
          ...s,
          status: newStatus,
          admin_notes: notes,
          updated_at: new Date().toISOString()
        };
      }
      return s;
    }));

    setAdminNotesText('');
    setReviewingSeller(null);
  };

  // Helper arrays
  const tnDistricts: District[] = [
    'Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem', 
    'Tirunelveli', 'Vellore', 'Erode', 'Thanjavur', 'Tuticorin'
  ];

  const categories: ServiceCategory[] = [
    'Electrical & Plumbing',
    'Home Appliance Repair',
    'Beauty & Grooming',
    'Catering & Traditional Cook',
    'Bridal & Event Decor',
    'Photography & Videography',
    'AC & Refrigeration',
    'Automobile Service',
    'House Cleaning & Painting'
  ];

  return (
    <div className="flex flex-col items-center select-none">
      {/* Simulation Reset Toolbelt */}
      <div className="w-full max-w-[340px] flex items-center justify-between mb-3 text-xs text-slate-400 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2">
        <span className="flex items-center gap-1.5 font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          EXPO SDK 53 EMULATOR
        </span>
        <button 
          onClick={resetAllSimulations}
          className="flex items-center gap-1 text-amber-500 hover:text-amber-400 font-medium transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Factory Reset
        </button>
      </div>

      {/* iPhone 16 Pro Frame */}
      <div className="relative w-[340px] h-[680px] rounded-[50px] border-[10px] border-slate-800 bg-black shadow-2xl overflow-hidden flex flex-col ring-4 ring-slate-900/45">
        
        {/* Dynamic Island */}
        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-black rounded-full z-50 flex items-center justify-between px-3">
          <span className="w-1.5 h-1.5 rounded-full bg-blue-900/80"></span>
          <span className="text-[9px] text-amber-500 font-mono font-bold">Giggl</span>
          <span className="w-3 h-1 bg-slate-950 rounded-full"></span>
        </div>

        {/* Dynamic Island Notch Cover */}
        <div className="absolute top-0 inset-x-0 h-4 bg-black z-40"></div>

        {/* Status Bar */}
        <div className="px-6 pt-5 pb-2 bg-slate-950 flex justify-between items-center z-30 text-[10px] text-slate-300 font-medium">
          <span>09:41</span>
          <div className="flex items-center gap-1.5">
            <Wifi className="w-3 h-3 text-slate-300" />
            <span className="text-[8px] bg-slate-800 px-1 py-0.2 rounded text-slate-400">5G</span>
            <Battery className="w-4 h-3 text-emerald-400" />
          </div>
        </div>

        {/* SCREEN CANVAS */}
        <div className="flex-1 bg-slate-900 flex flex-col overflow-hidden relative text-slate-200">
          
          {/* Back button layer if not splash or entry */}
          {screen !== 'SPLASH' && screen !== 'ENTRY' && (
            <div className="h-10 bg-slate-950 px-4 flex items-center justify-between border-b border-slate-900 z-30">
              <button 
                onClick={handleBack}
                className="flex items-center gap-1 text-amber-500 hover:text-amber-400 text-xs font-semibold py-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back
              </button>
              
              <div className="flex items-center gap-1">
                {currentEmail && (
                  <span className="text-[9px] text-slate-400 max-w-[120px] truncate font-mono bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {currentEmail}
                  </span>
                )}
                {currentUserRole && (
                  <span className="text-[8px] text-amber-400 border border-amber-500/20 px-1.5 rounded-full bg-amber-500/5 font-bold uppercase tracking-wide">
                    {currentUserRole}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* SCREEN CONTENT CONDITIONAL */}
          
          {/* 1. SPLASH SCREEN */}
          {screen === 'SPLASH' && (
            <div className="flex-1 bg-slate-950 flex flex-col items-center justify-between p-6 py-12 relative">
              {/* Star fields / regional silhouettes */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              <div className="flex-1 flex flex-col items-center justify-center z-10">
                {/* Brand Logo Animation Simulation */}
                <div className="w-20 h-20 bg-amber-500 rounded-3xl flex items-center justify-center shadow-lg shadow-amber-500/20 mb-4 border border-amber-400 animate-bounce">
                  <Store className="w-10 h-10 text-slate-950" />
                </div>
                <h1 className="text-3xl font-extrabold text-slate-100 font-sans tracking-tight">
                  Giggl<span className="text-amber-500">.</span>
                </h1>
                <p className="text-xs text-slate-400 tracking-wide mt-1 font-mono uppercase">
                  Tamil Nadu marketplace
                </p>
                <div className="mt-8 flex items-center gap-1 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping"></span>
                  <span className="text-[10px] text-amber-300 font-semibold uppercase tracking-wider">Loading City Canvas</span>
                </div>
              </div>

              {/* Silhouettes bottom graphic */}
              <div className="w-full text-center z-10">
                <p className="text-[10px] text-slate-500 font-mono">
                  Valluvar Kottam • Madurai • Coimbatore
                </p>
                <button 
                  onClick={() => navigateTo('ENTRY')}
                  className="mt-3 text-xs text-amber-500/80 hover:text-amber-400 underline font-semibold"
                >
                  Skip Splash
                </button>
              </div>
            </div>
          )}

          {/* 2. ENTRY SCREEN */}
          {screen === 'ENTRY' && (
            <div className="flex-1 bg-slate-950 p-6 flex flex-col justify-between relative">
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-amber-500/10 to-transparent opacity-60"></div>
              
              <div className="mt-8 text-center">
                <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
                  <Store className="w-6 h-6 text-amber-500" />
                </div>
                <h2 className="text-xl font-bold text-slate-100 tracking-tight font-sans">
                  Welcome to Giggl
                </h2>
                <p className="text-xs text-slate-400 mt-1 max-w-[240px] mx-auto">
                  Discover hyper-local Tamil Nadu service providers through an immersive regional city.
                </p>
              </div>

              {/* Path Cards */}
              <div className="space-y-4 mb-6">
                {/* Customer Path Card */}
                <button
                  onClick={() => navigateTo('CUSTOMER_LOGIN')}
                  className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/40 p-4 rounded-2xl flex items-center justify-between transition-all group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center text-slate-950 font-bold group-hover:scale-105 transition-transform">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-100 uppercase tracking-wider">Explore Services</h4>
                      <p className="text-[10px] text-slate-400">Discover & book verified shops</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
                </button>

                {/* Seller Path Card */}
                <button
                  onClick={() => navigateTo('SELLER_LOGIN')}
                  className="w-full bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-amber-500/40 p-4 rounded-2xl flex items-center justify-between transition-all group text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-500 font-bold group-hover:scale-105 transition-transform">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-amber-500 uppercase tracking-wider">Provide Services</h4>
                      <p className="text-[10px] text-slate-400">Launch your shop inside Giggl city</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-500 transition-colors" />
                </button>
              </div>

              <div className="text-center text-[9px] text-slate-500 font-mono">
                Giggl Phase 1 • Proudly built for TN
              </div>
            </div>
          )}

          {/* 3. CUSTOMER LOGIN */}
          {screen === 'CUSTOMER_LOGIN' && (
            <div className="flex-1 bg-slate-950 p-6 flex flex-col justify-between">
              <div>
                <div className="mt-4 mb-6">
                  <h3 className="text-lg font-bold text-slate-100 flex items-center gap-1.5">
                    <User className="w-5 h-5 text-amber-500" />
                    Customer Log In
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Sign in to explore verified services near you.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500 placeholder-slate-600 font-sans"
                    />
                  </div>

                  <button
                    onClick={() => executeLogin(customerEmail, 'CUSTOMER')}
                    disabled={isLoggingIn}
                    className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-amber-600 text-slate-950 font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/5 mt-2"
                  >
                    {isLoggingIn ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                        <span>Verifying account...</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Send Passwordless OTP</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Simulated testing credentials */}
                <div className="mt-8 p-3 bg-slate-900/50 rounded-xl border border-slate-800/80">
                  <p className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Demo credentials (Click to auto-fill)
                  </p>
                  
                  <div className="space-y-2">
                    <button
                      onClick={() => setCustomerEmail('sivachalam59@gmail.com')}
                      className="w-full text-left bg-slate-950 p-2 rounded border border-slate-800 hover:border-amber-500 transition-colors flex items-center justify-between text-[11px]"
                    >
                      <div className="truncate">
                        <span className="font-mono text-amber-300">sivachalam59@gmail.com</span>
                        <div className="text-[9px] text-purple-400 font-semibold font-sans">Privileged Lead Admin</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                    </button>

                    <button
                      onClick={() => setCustomerEmail('arun@gmail.com')}
                      className="w-full text-left bg-slate-950 p-2 rounded border border-slate-800 hover:border-amber-500 transition-colors flex items-center justify-between text-[11px]"
                    >
                      <div className="truncate">
                        <span className="font-mono text-slate-300">arun@gmail.com</span>
                        <div className="text-[9px] text-slate-500 font-sans">Standard Customer</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-center text-[9px] text-slate-600">
                Secured via Supabase Row-Level Security
              </div>
            </div>
          )}

          {/* 4. SELLER LOGIN */}
          {screen === 'SELLER_LOGIN' && (
            <div className="flex-1 bg-slate-950 p-6 flex flex-col justify-between">
              <div>
                <div className="mt-4 mb-6">
                  <h3 className="text-lg font-bold text-amber-500 flex items-center gap-1.5">
                    <Briefcase className="w-5 h-5 text-amber-500" />
                    Seller Log In
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Launch or manage your digital shop profile inside Giggl.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                      Partner Email
                    </label>
                    <input
                      type="email"
                      value={sellerEmail}
                      onChange={(e) => setSellerEmail(e.target.value)}
                      placeholder="Enter partner email"
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500 placeholder-slate-600 font-sans"
                    />
                  </div>

                  <button
                    onClick={() => executeLogin(sellerEmail, 'SELLER')}
                    disabled={isLoggingIn}
                    className="w-full bg-amber-500 hover:bg-amber-400 disabled:bg-amber-600 text-slate-950 font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-500/5 mt-2"
                  >
                    {isLoggingIn ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
                        <span>Verifying account...</span>
                      </>
                    ) : (
                      <>
                        <LogIn className="w-4 h-4" />
                        <span>Send Passwordless OTP</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Simulated testing credentials */}
                <div className="mt-6 p-3 bg-slate-900/50 rounded-xl border border-slate-800/80">
                  <p className="text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-2 font-mono flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Demo credentials (Click to auto-fill)
                  </p>
                  
                  <div className="space-y-2 max-h-[200px] overflow-y-auto">
                    <button
                      onClick={() => setSellerEmail('sivachalam59@gmail.com')}
                      className="w-full text-left bg-slate-950 p-1.5 rounded border border-slate-800 hover:border-amber-500 transition-colors flex items-center justify-between text-[11px]"
                    >
                      <div className="truncate">
                        <span className="font-mono text-purple-400">sivachalam59@gmail.com</span>
                        <div className="text-[9px] text-slate-500">Privileged Lead Admin</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                    </button>

                    <button
                      onClick={() => setSellerEmail('selvam@paintingservices.com')}
                      className="w-full text-left bg-slate-950 p-1.5 rounded border border-slate-800 hover:border-amber-500 transition-colors flex items-center justify-between text-[11px]"
                    >
                      <div className="truncate">
                        <span className="font-mono text-slate-300">selvam@paintingservices.com</span>
                        <div className="text-[9px] text-emerald-400">APPROVED Seller Profile</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                    </button>

                    <button
                      onClick={() => setSellerEmail('arthi@bridalstudios.com')}
                      className="w-full text-left bg-slate-950 p-1.5 rounded border border-slate-800 hover:border-amber-500 transition-colors flex items-center justify-between text-[11px]"
                    >
                      <div className="truncate">
                        <span className="font-mono text-slate-300">arthi@bridalstudios.com</span>
                        <div className="text-[9px] text-amber-500 font-medium">PENDING Reviewer Appraisal</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                    </button>

                    <button
                      onClick={() => setSellerEmail('kathir@maduraicaterers.com')}
                      className="w-full text-left bg-slate-950 p-1.5 rounded border border-slate-800 hover:border-amber-500 transition-colors flex items-center justify-between text-[11px]"
                    >
                      <div className="truncate">
                        <span className="font-mono text-slate-300">kathir@maduraicaterers.com</span>
                        <div className="text-[9px] text-amber-400 font-medium">RE-UPLOAD (Changes Requested)</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                    </button>

                    <button
                      onClick={() => setSellerEmail('gopal@wiringexperts.com')}
                      className="w-full text-left bg-slate-950 p-1.5 rounded border border-slate-800 hover:border-amber-500 transition-colors flex items-center justify-between text-[11px]"
                    >
                      <div className="truncate">
                        <span className="font-mono text-slate-300">gopal@wiringexperts.com</span>
                        <div className="text-[9px] text-slate-500">Unregistered New Partner</div>
                      </div>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="text-center text-[9px] text-slate-600">
                Secured via Supabase Row-Level Security
              </div>
            </div>
          )}

          {/* 5. DISTRICT SELECTION (MODULE 6 CUSTOMER DISCOVERY ENGINE) */}
          {screen === 'DISTRICT_SELECTION' && (
            <div className="flex-1 bg-slate-950 p-3 flex flex-col justify-between overflow-y-auto scrollbar-none">
              <div>
                <div className="text-center mt-2 mb-4">
                  <MapPin className="w-5 h-5 text-amber-500 mx-auto mb-1" />
                  <h3 className="text-xs font-black text-slate-100 uppercase tracking-widest font-mono">
                    Select Your District
                  </h3>
                  <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                    Anchor your location to unlock specialized Tamil Nadu guilds.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-2">
                  {useDiscoveryStore.getState().districts.map((dst) => {
                    const activeShops = sellers.filter(s => s.status === 'APPROVED' && s.district === dst.name).length;
                    const activeCats = new Set(sellers.filter(s => s.status === 'APPROVED' && s.district === dst.name).map(s => s.category)).size;

                    return (
                      <button
                        key={dst.name}
                        onClick={() => {
                          setSelectedDistrict(dst.name);
                          onAddLog('DATABASE', `SELECT * FROM seller_profiles WHERE district = '${dst.name}' AND status = 'APPROVED'`);
                          onAddLog('INFO', `Customer anchored to district hub: ${dst.name}`);
                          navigateTo('CATEGORY_SELECTION');
                        }}
                        className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-amber-500 transition-all text-left flex flex-col group relative"
                      >
                        <div className="h-16 w-full relative">
                          <img 
                            src={dst.image} 
                            alt={dst.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                        </div>
                        <div className="p-2">
                          <h4 className="text-[11px] font-bold text-slate-200 group-hover:text-amber-400 tracking-tight flex items-center justify-between">
                            {dst.name}
                            <ChevronRight className="w-3 h-3 text-slate-600 group-hover:text-amber-500 transition-transform group-hover:translate-x-0.5" />
                          </h4>
                          <div className="flex gap-2 text-[8px] text-slate-500 font-mono mt-0.5">
                            <span>💼 {activeShops} Shops</span>
                            <span>⚡ {activeCats} Cats</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-center text-[9px] text-slate-600 mt-4 font-mono">
                SECURED VIA SUPABASE GEOSPATIAL INDICES
              </div>
            </div>
          )}

          {/* 5.1. CATEGORY SELECTION (MODULE 6 CUSTOMER DISCOVERY ENGINE) */}
          {screen === 'CATEGORY_SELECTION' && (
            <div className="flex-1 bg-slate-950 p-3 flex flex-col justify-between overflow-y-auto scrollbar-none">
              <div>
                <div className="flex items-center gap-1 mb-3">
                  <button 
                    onClick={() => navigateTo('DISTRICT_SELECTION')}
                    className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="flex-1 text-center pr-5">
                    <span className="text-[8px] font-mono text-amber-500 uppercase tracking-widest">{selectedDistrict} Hub</span>
                    <h3 className="text-xs font-bold text-slate-100 uppercase tracking-wide leading-none">Select Guild</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {useDiscoveryStore.getState().categories.map((cat) => {
                    const catShops = sellers.filter(s => s.status === 'APPROVED' && s.district === selectedDistrict && s.category === cat.name).length;
                    
                    // Render category-specific icons
                    const getIcon = (catName: string) => {
                      if (catName === 'Photography') return <Camera className="w-4 h-4 text-amber-400" />;
                      if (catName === 'Decoration') return <Flower2 className="w-4 h-4 text-emerald-400" />;
                      if (catName === 'Catering') return <Utensils className="w-4 h-4 text-rose-400" />;
                      if (catName === 'Makeup') return <Sparkles className="w-4 h-4 text-pink-400" />;
                      if (catName === 'DJ') return <Music className="w-4 h-4 text-indigo-400" />;
                      return <Compass className="w-4 h-4 text-sky-400" />;
                    };

                    return (
                      <button
                        key={cat.name}
                        onClick={() => {
                          setSelectedCategory(cat.name);
                          onAddLog('DATABASE', `SELECT * FROM seller_profiles WHERE district = '${selectedDistrict}' AND category = '${cat.name}' AND status = 'APPROVED'`);
                          onAddLog('INFO', `Customer unlocked avenue: ${cat.name}`);
                          navigateTo('SHOP_LISTING');
                        }}
                        className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-amber-500 transition-all text-left flex items-center p-2.5 gap-3 group"
                      >
                        <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 relative bg-slate-950 border border-slate-800">
                          <img 
                            src={cat.image} 
                            alt={cat.name} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform" 
                          />
                          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/20">
                            {getIcon(cat.name)}
                          </div>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center">
                            <h4 className="text-[11px] font-black text-slate-200 group-hover:text-amber-400 tracking-tight">
                              {cat.name}
                            </h4>
                            <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.2 rounded font-mono">
                              {catShops} Approved
                            </span>
                          </div>
                          <p className="text-[9px] text-slate-500 truncate mt-0.5 font-sans leading-tight">
                            {cat.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-center text-[9px] text-slate-600 mt-4 font-mono">
                TAXONOMY CONFIGURED VIA SUPABASE SCHEMAS
              </div>
            </div>
          )}

          {/* 5.2. SHOP LISTING (MODULE 6 CUSTOMER DISCOVERY ENGINE) */}
          {screen === 'SHOP_LISTING' && (
            <div className="flex-1 bg-slate-950 flex flex-col justify-between overflow-hidden relative">
              {/* Search History Panel Overlays on Input Focus */}
              {(() => {
                const discovery = useDiscoveryStore();
                const [searchFocused, setSearchFocused] = useState(false);
                const [showFilterDrawer, setShowFilterDrawer] = useState(false);

                // Derived filtered & sorted shops list
                const filteredShops = sellers.filter((shop) => {
                  if (shop.status !== 'APPROVED') return false;
                  if (selectedDistrict && shop.district !== selectedDistrict) return false;
                  if (selectedCategory && shop.category !== selectedCategory) return false;

                  // Price filters (based on packages, or placeholder estimation)
                  const extended = SELLER_PROFILES_EXTENDED[shop.id];
                  const startingPrice = extended && extended.packages && extended.packages.length > 0
                    ? parseInt(extended.packages[0].price.replace(/[^\d]/g, '')) || 5000
                    : 15000;
                  if (startingPrice < discovery.filters.priceRange[0] || startingPrice > discovery.filters.priceRange[1]) return false;

                  // Rating filter
                  const ratingVal = extended ? extended.rating : 4.5;
                  if (discovery.filters.rating && ratingVal < discovery.filters.rating) return false;

                  // Seller Tier filter
                  if (discovery.filters.sellerTier) {
                    const badge = extended ? extended.tierBadge.toUpperCase() : 'SILVER';
                    if (!badge.includes(discovery.filters.sellerTier)) return false;
                  }

                  // Search Query (covers Business Name, Category, Description, Owner, Tags)
                  if (discovery.searchQuery.trim()) {
                    const q = discovery.searchQuery.toLowerCase();
                    const nameMatch = shop.business_name.toLowerCase().includes(q);
                    const catMatch = shop.category.toLowerCase().includes(q);
                    const descMatch = shop.description.toLowerCase().includes(q);
                    const ownerMatch = shop.owner_name.toLowerCase().includes(q);
                    const tagsMatch = (extended && extended.experience.toLowerCase().includes(q)) || false;
                    if (!nameMatch && !catMatch && !descMatch && !ownerMatch && !tagsMatch) return false;
                  }

                  return true;
                });

                // Sort the shops
                const sortedShops = [...filteredShops].sort((a, b) => {
                  const extA = SELLER_PROFILES_EXTENDED[a.id];
                  const extB = SELLER_PROFILES_EXTENDED[b.id];
                  const ratingA = extA ? extA.rating : 4.5;
                  const ratingB = extB ? extB.rating : 4.5;
                  const reviewsA = extA ? extA.totalReviews : 20;
                  const reviewsB = extB ? extB.totalReviews : 20;
                  const priceA = extA && extA.packages && extA.packages.length > 0 ? parseInt(extA.packages[0].price.replace(/[^\d]/g, '')) || 5000 : 15000;
                  const priceB = extB && extB.packages && extB.packages.length > 0 ? parseInt(extB.packages[0].price.replace(/[^\d]/g, '')) || 5000 : 15000;

                  if (discovery.sortBy === 'HIGHEST_RATED') return ratingB - ratingA;
                  if (discovery.sortBy === 'MOST_POPULAR') return reviewsB - reviewsA;
                  if (discovery.sortBy === 'NEWEST') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
                  if (discovery.sortBy === 'LOWEST_PRICE') return priceA - priceB;
                  if (discovery.sortBy === 'HIGHEST_PRICE') return priceB - priceA;
                  return reviewsB - reviewsA; // Featured defaults to popular
                });

                const paginatedShops = sortedShops.slice(0, discovery.visibleShopsCount);

                return (
                  <div className="flex-1 flex flex-col h-full overflow-hidden">
                    {/* A. HEADER NAVIGATION */}
                    <div className="bg-slate-900 border-b border-slate-800 p-2.5 space-y-2 shrink-0 z-30">
                      <div className="flex items-center justify-between">
                        <button 
                          onClick={() => navigateTo('CATEGORY_SELECTION')}
                          className="flex items-center gap-1 text-[10px] text-amber-500 font-bold hover:text-amber-400 transition-colors"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                          <span>Categories</span>
                        </button>

                        {/* Customer Dashboard Button */}
                        <button 
                          onClick={() => {
                            onAddLog('INFO', 'Customer navigating to Bookings Dashboard.');
                            navigateTo('CUSTOMER_DASHBOARD');
                          }}
                          className="flex items-center gap-1 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 font-bold text-[9px] px-2.5 py-1 rounded-lg border border-amber-500/20 font-mono transition-colors"
                        >
                          <Calendar className="w-3 h-3 text-amber-500 animate-pulse" />
                          <span>My Bookings</span>
                        </button>
                        
                        <div className="flex items-center gap-1 bg-slate-950 px-2 py-0.5 rounded-full border border-slate-800 text-[8px] font-mono text-slate-400">
                          <span className="text-amber-400 font-bold">{selectedDistrict}</span>
                          <span>•</span>
                          <span className="text-slate-300 font-bold truncate max-w-[80px]">{selectedCategory}</span>
                        </div>
                      </div>

                      {/* Search Bar Input */}
                      <div className="relative flex items-center gap-1.5">
                        <div className="relative flex-1">
                          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500" />
                          <input 
                            type="text"
                            value={discovery.searchQuery}
                            onFocus={() => setSearchFocused(true)}
                            onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
                            onChange={(e) => discovery.setSearchQuery(e.target.value, onAddLog)}
                            placeholder="Search by shop name, service, tags..."
                            className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 pl-8 pr-7 text-[11px] text-slate-100 focus:outline-none focus:border-amber-500 placeholder-slate-600 font-sans"
                          />
                          {discovery.searchQuery && (
                            <button 
                              onClick={() => {
                                discovery.setSearchQuery('', onAddLog);
                                onAddLog('INFO', 'Cleared search query.');
                              }}
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 text-[10px]"
                            >
                              ✕
                            </button>
                          )}
                        </div>

                        <button 
                          onClick={() => setShowFilterDrawer(!showFilterDrawer)}
                          className={`p-1.5 rounded-lg border transition-all flex items-center justify-center shrink-0 ${showFilterDrawer ? 'bg-amber-500 text-slate-950 border-amber-500' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'}`}
                          title="Show Filters"
                        >
                          <Sliders className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* B. ACTIVE FILTER INDICATORS / QUICK ACTIONS */}
                      <div className="flex items-center justify-between gap-2 overflow-x-auto scrollbar-none py-0.5 shrink-0">
                        <div className="flex items-center gap-1.5">
                          {/* Active sort selector */}
                          <select 
                            value={discovery.sortBy}
                            onChange={(e) => discovery.setSortBy(e.target.value as any, onAddLog)}
                            className="bg-slate-950 border border-slate-800 rounded px-1.5 py-0.5 text-[8px] text-slate-400 font-mono focus:outline-none focus:border-amber-500"
                          >
                            <option value="FEATURED">⭐ Featured</option>
                            <option value="HIGHEST_RATED">🏆 Highest Rated</option>
                            <option value="MOST_POPULAR">🔥 Most Popular</option>
                            <option value="NEWEST">📅 Newest</option>
                            <option value="LOWEST_PRICE">💰 Price: Low to High</option>
                            <option value="HIGHEST_PRICE">💎 Price: High to Low</option>
                          </select>

                          {/* Fast Tier Indicator */}
                          {discovery.filters.sellerTier && (
                            <span className="text-[7px] font-mono bg-amber-500/15 text-amber-400 border border-amber-500/20 px-1 py-0.2 rounded flex items-center gap-0.5">
                              {discovery.filters.sellerTier}
                              <button onClick={() => discovery.updateFilters({ sellerTier: null }, onAddLog)} className="text-slate-500 hover:text-slate-200">✕</button>
                            </span>
                          )}

                          {/* Fast rating indicator */}
                          {discovery.filters.rating && (
                            <span className="text-[7px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1 py-0.2 rounded flex items-center gap-0.5">
                              {discovery.filters.rating}+ ★
                              <button onClick={() => discovery.updateFilters({ rating: null }, onAddLog)} className="text-slate-500 hover:text-slate-200">✕</button>
                            </span>
                          )}
                        </div>

                        {(discovery.searchQuery || discovery.filters.rating || discovery.filters.sellerTier || discovery.filters.priceRange[0] > 0 || discovery.filters.priceRange[1] < 500000) && (
                          <button 
                            onClick={() => discovery.resetFilters(onAddLog)}
                            className="text-[8px] font-bold font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-1.5 py-0.5 rounded shrink-0 hover:bg-red-500/20 transition-all"
                          >
                            Reset All
                          </button>
                        )}
                      </div>
                    </div>

                    {/* C. INTERACTIVE FILTER PANEL OVERLAY / DRAWER */}
                    {showFilterDrawer && (
                      <div className="absolute top-[80px] inset-x-0 bg-slate-900 border-b border-slate-800 p-3 z-40 space-y-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center justify-between">
                          <h4 className="text-[10px] font-black text-slate-100 uppercase tracking-widest font-mono">Marketplace Filters</h4>
                          <button onClick={() => setShowFilterDrawer(false)} className="text-slate-500 hover:text-slate-300 text-xs">✕</button>
                        </div>

                        {/* Price Range */}
                        <div className="space-y-1.5">
                          <span className="text-[9px] text-slate-400 font-mono block">Max Budget: ₹{discovery.filters.priceRange[1].toLocaleString('en-IN')}</span>
                          <input 
                            type="range"
                            min="5000"
                            max="200000"
                            step="5000"
                            value={discovery.filters.priceRange[1]}
                            onChange={(e) => discovery.updateFilters({ priceRange: [0, parseInt(e.target.value)] }, onAddLog)}
                            className="w-full accent-amber-500 bg-slate-950 h-1.5 rounded-lg appearance-none cursor-pointer"
                          />
                          <div className="flex justify-between text-[7px] text-slate-500 font-mono">
                            <span>Min: ₹5,000</span>
                            <span>Max: ₹2,00,000+</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          {/* Rating selector */}
                          <div className="space-y-1">
                            <span className="text-[9px] text-slate-400 font-mono block">Minimum Rating</span>
                            <div className="flex gap-1">
                              {[null, 4.5, 4.8].map((r) => (
                                <button
                                  key={r || 'all'}
                                  onClick={() => discovery.updateFilters({ rating: r }, onAddLog)}
                                  className={`flex-1 text-[8px] py-1 rounded font-mono border ${discovery.filters.rating === r ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'}`}
                                >
                                  {r ? `${r}★` : 'All'}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Seller Tier selector */}
                          <div className="space-y-1">
                            <span className="text-[9px] text-slate-400 font-mono block">Seller Tier</span>
                            <div className="flex gap-1">
                              {[null, 'TITANIUM', 'GOLD'].map((t) => (
                                <button
                                  key={t || 'all'}
                                  onClick={() => discovery.updateFilters({ sellerTier: t as any }, onAddLog)}
                                  className={`flex-1 text-[8px] py-1 rounded font-mono border ${discovery.filters.sellerTier === t ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold' : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'}`}
                                >
                                  {t ? t.substring(0, 4) : 'All'}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>

                        <button 
                          onClick={() => {
                            setShowFilterDrawer(false);
                            onAddLog('INFO', 'Applied customer discovery filters.');
                          }}
                          className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[9px] py-1.5 rounded-lg uppercase tracking-wider font-mono shadow-md transition-all"
                        >
                          Apply Filters
                        </button>
                      </div>
                    )}

                    {/* D. RECENT SEARCHES FLOATING OVERLAY */}
                    {searchFocused && discovery.searchHistory.length > 0 && (
                      <div className="absolute top-[80px] inset-x-0 bg-slate-900 border-b border-slate-800 p-2.5 z-45 space-y-2 shadow-2xl animate-in fade-in duration-150">
                        <div className="flex justify-between items-center">
                          <span className="text-[8px] font-mono text-slate-500 uppercase tracking-wider">Recent Searches</span>
                          <button 
                            onMouseDown={() => discovery.clearSearchHistory(currentEmail || 'anonymous_customer', onAddLog)}
                            className="text-[8px] font-mono text-red-400 hover:text-red-300"
                          >
                            Clear All
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {discovery.searchHistory.map((h) => (
                            <button
                              key={h.id}
                              onMouseDown={() => {
                                discovery.setSearchQuery(h.query, onAddLog);
                                setSearchFocused(false);
                              }}
                              className="bg-slate-950 hover:bg-slate-800 border border-slate-800 px-2 py-0.5 rounded text-[9px] text-slate-300 font-mono transition-colors"
                            >
                              🔍 {h.query}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* E. SCROLLABLE MARKETPLACE LIST */}
                    <div className="flex-1 p-2.5 overflow-y-auto scrollbar-none space-y-3 font-sans">
                      {paginatedShops.length > 0 ? (
                        paginatedShops.map((shop) => {
                          const ext = SELLER_PROFILES_EXTENDED[shop.id];
                          const ratingVal = ext ? ext.rating : 4.8;
                          const reviewsCount = ext ? ext.totalReviews : 45;
                          const tier = ext ? ext.tierBadge : 'Premium Partner';
                          const startingPrice = ext && ext.packages && ext.packages.length > 0
                            ? ext.packages[0].price
                            : '₹15,000';

                          const isFav = discovery.favorites.some((f) => f.shop_id === shop.id && f.customer_id === (currentEmail || 'anonymous_customer'));

                          return (
                            <div 
                              key={shop.id}
                              className="bg-slate-900 border border-slate-800/80 hover:border-amber-500 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col shadow-lg shadow-black/10 group"
                            >
                              {/* Shop Banner Header */}
                              <div className="h-20 w-full relative bg-slate-950 overflow-hidden">
                                <img 
                                  src={shop.banner_url} 
                                  alt={shop.business_name} 
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-700" 
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                                
                                {/* Verification Pill */}
                                <span className="absolute top-2 left-2 text-[7px] font-bold font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 uppercase">
                                  ✓ Verified Guild
                                </span>

                                {/* Seller Tier Pill */}
                                <span className="absolute top-2 right-2 text-[7px] font-bold font-mono px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-tight">
                                  🏆 {tier}
                                </span>
                              </div>

                              {/* Shop Info Footer */}
                              <div className="p-3 -mt-4 relative z-10 space-y-2">
                                <div className="flex items-end gap-2.5">
                                  <img 
                                    src={shop.logo_url} 
                                    alt={shop.business_name} 
                                    referrerPolicy="no-referrer"
                                    className="w-10 h-10 rounded-xl border border-slate-800 object-cover bg-slate-950 shrink-0 shadow-md" 
                                  />
                                  <div className="pb-0.5 min-w-0 flex-1">
                                    <h4 className="text-[11px] font-black text-slate-100 truncate group-hover:text-amber-400 transition-colors">
                                      {shop.business_name}
                                    </h4>
                                    <div className="flex items-center gap-1.5 text-[8px] font-mono text-slate-400">
                                      <span className="text-amber-400 flex items-center">★ {ratingVal}</span>
                                      <span>({reviewsCount} Reviews)</span>
                                      <span>•</span>
                                      <span className="text-slate-500">1.8 km</span>
                                    </div>
                                  </div>
                                </div>

                                <p className="text-[9px] text-slate-400 leading-normal font-sans line-clamp-2 pt-0.5">
                                  {shop.description}
                                </p>

                                <div className="flex items-center justify-between border-t border-slate-800/60 pt-2 text-[9px] font-mono">
                                  <div>
                                    <span className="text-slate-500 text-[8px] block uppercase leading-none">Starting from</span>
                                    <span className="text-amber-400 font-bold text-[10px]">{startingPrice}</span>
                                  </div>

                                  {/* Actions Block */}
                                  <div className="flex items-center gap-1">
                                    {/* Favorite Button */}
                                    <button 
                                      onClick={() => discovery.favoriteShop(shop.id, currentEmail || 'anonymous_customer', onAddLog)}
                                      className={`p-1.5 rounded-lg border transition-all ${isFav ? 'bg-red-500/10 border-red-500 text-red-500' : 'bg-slate-950 border-slate-800 text-slate-500 hover:text-red-400'}`}
                                      title="Favorite Shop"
                                    >
                                      <Heart className="w-3 h-3 fill-current" />
                                    </button>

                                    {/* Share Button */}
                                    <button 
                                      onClick={() => {
                                        navigator.clipboard.writeText(`https://giggl.app/shop/${shop.id}`);
                                        setToastMessage('Shop link copied to clipboard!');
                                        setTimeout(() => setToastMessage(null), 2500);
                                        onAddLog('SUCCESS', `Share token generated and copied: giggl.app/shop/${shop.id}`);
                                      }}
                                      className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-500 hover:text-slate-300 transition-all"
                                      title="Share Shop Link"
                                    >
                                      <Share2 className="w-3 h-3" />
                                    </button>

                                    {/* Bookmark/Save Button */}
                                    <button 
                                      onClick={() => {
                                        setToastMessage('Shop saved to local catalog!');
                                        setTimeout(() => setToastMessage(null), 2500);
                                        onAddLog('SUCCESS', `INSERT INTO shop_favorites (shop_id, type) VALUES ('${shop.id}', 'SAVED_LATER')`);
                                      }}
                                      className="p-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-500 hover:text-slate-300 transition-all"
                                      title="Save Shop"
                                    >
                                      <Bookmark className="w-3 h-3" />
                                    </button>

                                    {/* Primary CTA Open Profile */}
                                    <button 
                                      onClick={() => openShopFromDiscovery(shop.id)}
                                      className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-2 py-1.5 rounded-lg text-[9px] uppercase tracking-wide ml-1 shadow-md transition-all shrink-0"
                                    >
                                      Open Profile
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      ) : (
                        <div className="text-center py-10 space-y-2 bg-slate-900/40 rounded-2xl border border-slate-850">
                          <Sliders className="w-8 h-8 text-slate-700 mx-auto" />
                          <p className="text-xs font-bold text-slate-400">No matching approved guilds</p>
                          <p className="text-[10px] text-slate-600 max-w-[200px] mx-auto leading-normal font-sans">
                            Try adjusting price budgets, reducing rating bars, or changing search terms.
                          </p>
                        </div>
                      )}

                      {/* F. INFINITE SCROLL / PAGINATION SIMULATOR */}
                      {sortedShops.length > paginatedShops.length && (
                        <button 
                          onClick={() => {
                            discovery.loadMoreShops();
                            onAddLog('DATABASE', `SELECT * FROM seller_profiles LIMIT 4 OFFSET ${discovery.visibleShopsCount}`);
                            onAddLog('INFO', `Lazy Loading: TanStack Query fetching next chunk...`);
                          }}
                          disabled={discovery.isLoading}
                          className="w-full bg-slate-900 border border-slate-800 hover:border-amber-500 text-slate-300 hover:text-white py-2 rounded-xl text-[10px] font-mono flex items-center justify-center gap-1.5 transition-all mt-2"
                        >
                          {discovery.isLoading ? (
                            <>
                              <span className="w-3 h-3 border border-slate-300 border-t-transparent rounded-full animate-spin"></span>
                              <span>Fetching pages...</span>
                            </>
                          ) : (
                            <>
                              <span>Load More Guilds</span>
                              <ChevronRight className="w-3 h-3 rotate-90" />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* G. FLOATING GORGEOUS DESIGN TOAST FEEDBACK */}
              {toastMessage && (
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-md border border-amber-500/35 px-4 py-2 rounded-full text-[9px] text-amber-400 font-bold tracking-wide shadow-2xl z-50 flex items-center gap-1.5 animate-bounce">
                  <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping"></span>
                  {toastMessage}
                </div>
              )}
            </div>
          )}

          {/* 6. GIGGL CITY PREVIEW */}
          {screen === 'GIGGL_CITY_PREVIEW' && (
            <div className="flex-1 bg-slate-950 flex flex-col relative overflow-hidden">
              
              {/* Immersive weather controls */}
              <div className="absolute top-2 right-2 z-40 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-800 flex items-center gap-1.5">
                <button 
                  onClick={() => {
                    setIsRaining(!isRaining);
                    onAddLog('INFO', `Simulating weather switch: ${!isRaining ? 'Raining in ' + selectedDistrict : 'Sunny'}`);
                  }}
                  className="text-slate-400 hover:text-amber-400"
                >
                  {isRaining ? <CloudRain className="w-3.5 h-3.5 text-blue-400 animate-bounce" /> : <Sun className="w-3.5 h-3.5 text-amber-500" />}
                </button>
                <span className="text-[9px] text-slate-300 font-mono font-bold uppercase">
                  {selectedDistrict}
                </span>
              </div>

              {/* Rain Particle Effects Layer */}
              {isRaining && (
                <div className="absolute inset-0 bg-blue-900/10 pointer-events-none z-30 flex justify-between px-4">
                  {[...Array(6)].map((_, i) => (
                    <div 
                      key={i} 
                      className="w-0.5 bg-blue-400/20 rounded h-16 animate-[bounce_1s_infinite]"
                      style={{ animationDelay: `${i * 0.15}s`, transform: 'rotate(15deg)' }}
                    ></div>
                  ))}
                </div>
              )}

              {/* IMMERSIVE CITY CANVAS SCENE */}
              <div className="h-56 bg-gradient-to-b from-slate-900 to-slate-950 relative border-b border-slate-900 flex flex-col justify-end overflow-hidden">
                <div className="absolute inset-x-0 top-6 text-center z-10 px-4">
                  <span className="text-[9px] font-mono uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-full">
                    Tamil Nadu Animated Street
                  </span>
                  <h4 className="text-xs font-bold text-slate-300 mt-1">
                    Bustling Marketplace • {selectedDistrict}
                  </h4>
                </div>

                {/* Animated vector structures */}
                <div className="relative w-full h-32 px-4 flex items-end justify-between z-20 overflow-x-auto scrollbar-none gap-3">
                  
                  {/* Shop Building 1 */}
                  <div 
                    onClick={() => {
                      setSelectedShopId('sel_1');
                      setProfileActiveTab('photos');
                      onAddLog('INFO', 'Customer tapped on Building: Selvam Paint Masters. Routing to /shop/sel_1');
                      navigateTo('SELLER_PROFILE');
                    }}
                    className={`w-20 h-28 cursor-pointer rounded-t-xl flex flex-col justify-between p-1.5 transition-all relative border-t-4 ${
                      selectedShopId === 'sel_1' 
                        ? 'bg-amber-950/40 border-amber-500 scale-105 shadow-lg shadow-amber-500/5' 
                        : 'bg-slate-900 hover:bg-slate-850 border-cyan-500'
                    }`}
                  >
                    <div className="text-[8px] bg-cyan-950/40 border border-cyan-500/20 rounded px-1 py-0.2 text-cyan-300 font-mono text-center">
                      Painting
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <Store className="w-5 h-5 text-amber-500 mb-1" />
                      <span className="text-[7px] text-center font-bold text-slate-300 leading-tight truncate w-full">
                        Selvam Paint
                      </span>
                    </div>
                    <div className="h-4 bg-slate-950/80 rounded border border-slate-800 flex justify-around items-center">
                      <span className="w-1 h-2 bg-yellow-500 rounded-sm"></span>
                      <span className="w-1 h-2 bg-yellow-500 rounded-sm"></span>
                    </div>
                  </div>

                  {/* Shop Building 2 */}
                  <div 
                    onClick={() => {
                      setSelectedShopId('sel_2');
                      setProfileActiveTab('photos');
                      onAddLog('INFO', 'Customer tapped on Building: Arthi Bridal Studio. Routing to /shop/sel_2');
                      navigateTo('SELLER_PROFILE');
                    }}
                    className={`w-20 h-24 cursor-pointer rounded-t-xl flex flex-col justify-between p-1.5 transition-all relative border-t-4 ${
                      selectedShopId === 'sel_2' 
                        ? 'bg-amber-950/40 border-amber-500 scale-105 shadow-lg shadow-amber-500/5' 
                        : 'bg-slate-900 hover:bg-slate-850 border-purple-500'
                    }`}
                  >
                    <div className="text-[8px] bg-purple-950/40 border border-purple-500/20 rounded px-1 py-0.2 text-purple-300 font-mono text-center">
                      Decor
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <Store className="w-5 h-5 text-amber-500 mb-1" />
                      <span className="text-[7px] text-center font-bold text-slate-300 leading-tight truncate w-full">
                        Arthi Bridal
                      </span>
                    </div>
                    <div className="h-4 bg-slate-950/80 rounded border border-slate-800 flex justify-around items-center">
                      <span className="w-1 h-2 bg-purple-500 rounded-sm"></span>
                      <span className="w-1 h-2 bg-purple-500 rounded-sm"></span>
                    </div>
                  </div>

                  {/* Shop Building 3 */}
                  <div 
                    onClick={() => {
                      setSelectedShopId('sel_3');
                      setProfileActiveTab('photos');
                      onAddLog('INFO', 'Customer tapped on Building: Kathir Traditional Catering. Routing to /shop/sel_3');
                      navigateTo('SELLER_PROFILE');
                    }}
                    className={`w-20 h-26 cursor-pointer rounded-t-xl flex flex-col justify-between p-1.5 transition-all relative border-t-4 ${
                      selectedShopId === 'sel_3' 
                        ? 'bg-amber-950/40 border-amber-500 scale-105 shadow-lg shadow-amber-500/5' 
                        : 'bg-slate-900 hover:bg-slate-850 border-orange-500'
                    }`}
                  >
                    <div className="text-[8px] bg-orange-950/40 border border-orange-500/20 rounded px-1 py-0.2 text-orange-300 font-mono text-center">
                      Catering
                    </div>
                    
                    <div className="flex flex-col items-center">
                      <Store className="w-5 h-5 text-amber-500 mb-1" />
                      <span className="text-[7px] text-center font-bold text-slate-300 leading-tight truncate w-full">
                        Kathir Cater
                      </span>
                    </div>
                    <div className="h-4 bg-slate-950/80 rounded border border-slate-800 flex justify-around items-center">
                      <span className="w-1 h-2 bg-orange-500 rounded-sm"></span>
                      <span className="w-1 h-2 bg-orange-500 rounded-sm"></span>
                    </div>
                  </div>
                </div>

                {/* Ground floor street layout */}
                <div className="h-2.5 bg-slate-800 border-t border-slate-700 w-full relative">
                  <div className="absolute inset-x-0 top-1 h-0.5 bg-dashed bg-amber-500 opacity-20"></div>
                </div>
              </div>

              {/* SERVICE SHOP DETAIL PANEL (Interactive Drawer) */}
              <div className="flex-1 overflow-y-auto p-3 bg-slate-950 border-t border-slate-900 scrollbar-none">
                {selectedShopId ? (() => {
                  const shop = sellers.find(s => s.id === selectedShopId);
                  if (!shop) return null;

                  return (
                    <div className="space-y-3.5">
                      {/* Banner header */}
                      <div className="relative h-16 bg-slate-800 rounded-xl overflow-hidden border border-slate-800">
                        <img 
                          src={shop.banner_url} 
                          alt="banner" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-40"
                        />
                        <div className="absolute bottom-1.5 left-2.5 flex items-center gap-2">
                          <img 
                            src={shop.logo_url} 
                            alt="logo" 
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 rounded-lg border border-slate-700 object-cover"
                          />
                          <div>
                            <h4 className="text-[10px] font-bold text-slate-100 uppercase tracking-wide leading-none flex items-center gap-1">
                              {shop.business_name}
                              <span className="w-2.5 h-2.5 bg-blue-500 rounded-full flex items-center justify-center text-[6px] text-white">✓</span>
                            </h4>
                            <span className="text-[8px] text-amber-400 font-mono mt-0.5 block leading-none">
                              {shop.category} • {shop.district}
                            </span>
                          </div>
                        </div>

                        <span className="absolute top-1.5 right-1.5 text-[7px] font-bold px-1 py-0.2 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                          ACTIVE PHASE 2 MODEL
                        </span>
                      </div>

                      {/* Phase 2: 4-Tab Navigation Bar */}
                      <div className="grid grid-cols-4 gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[9px] font-medium">
                        {(['photos', 'videos', 'reels', 'profile'] as const).map((tab) => {
                          const isActive = profileActiveTab === tab;
                          return (
                            <button
                              key={tab}
                              onClick={() => {
                                setProfileActiveTab(tab);
                                onAddLog('INFO', `Switched to Seller Profile tab: ${tab.toUpperCase()}`);
                              }}
                              className={`py-1 text-center rounded-md transition-all capitalize ${
                                isActive 
                                  ? 'bg-amber-500 text-slate-950 font-bold' 
                                  : 'text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {tab}
                            </button>
                          );
                        })}
                      </div>

                      {/* Tab Contents */}
                      {profileActiveTab === 'photos' && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">Pinterest Masonry Grid</span>
                            <span className="text-[8px] text-amber-500 font-mono">9 Verified Photos</span>
                          </div>
                          
                          {/* Bento Box Columns Layout */}
                          <div className="grid grid-cols-2 gap-1.5">
                            <div className="space-y-1.5">
                              <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800 relative group">
                                <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300" className="w-full h-24 object-cover" />
                                <div className="absolute bottom-1 left-1 bg-slate-950/80 px-1 py-0.2 rounded text-[7px] font-mono text-slate-300">#Traditional</div>
                              </div>
                              <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800 relative">
                                <img src="https://images.unsplash.com/photo-1606800052052-a08af7148866?w=300" className="w-full h-32 object-cover" />
                                <div className="absolute bottom-1 left-1 bg-slate-950/80 px-1 py-0.2 rounded text-[7px] font-mono text-slate-300">#Candid</div>
                              </div>
                            </div>
                            <div className="space-y-1.5">
                              <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800 relative">
                                <img src="https://images.unsplash.com/photo-1519741497674-611481863552?w=300" className="w-full h-36 object-cover" />
                                <div className="absolute bottom-1 left-1 bg-slate-950/80 px-1 py-0.2 rounded text-[7px] font-mono text-slate-300">#Reception</div>
                              </div>
                              <div className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800 relative">
                                <img src="https://images.unsplash.com/photo-1507504038482-7621c518ce4e?w=300" className="w-full h-20 object-cover" />
                                <div className="absolute bottom-1 left-1 bg-slate-950/80 px-1 py-0.2 rounded text-[7px] font-mono text-slate-300">#Portrait</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {profileActiveTab === 'videos' && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">YouTube Cinema Grid</span>
                            <span className="text-[8px] text-amber-500 font-mono">3 Portfolio Videos</span>
                          </div>

                          <div className="space-y-2">
                            {[
                              { title: 'The Royal Mahabalipuram Wedding Highlight', duration: '5:24', views: '12K', img: 'https://images.unsplash.com/photo-1519225495810-7517c296517a?w=400' },
                              { title: 'Traditional Madurai Temple Wedding Teaser', duration: '3:15', views: '45K', img: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=400' },
                              { title: 'Ooty Hills Engagement Cinematic Log', duration: '4:40', views: '8.4K', img: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=400' }
                            ].map((vid, idx) => (
                              <div key={idx} className="bg-slate-900 rounded-lg border border-slate-800 p-1.5 flex gap-2">
                                <div className="relative w-20 h-12 bg-slate-800 rounded overflow-hidden shrink-0">
                                  <img src={vid.img} className="w-full h-full object-cover" />
                                  <span className="absolute bottom-0.5 right-0.5 bg-slate-950/90 text-[7px] px-1 py-0.2 rounded font-mono text-slate-300">{vid.duration}</span>
                                </div>
                                <div className="flex flex-col justify-between py-0.5 truncate">
                                  <h5 className="text-[9px] font-bold text-slate-200 truncate leading-snug">{vid.title}</h5>
                                  <span className="text-[8px] text-slate-500 font-mono">{vid.views} views • Tamil Nadu</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {profileActiveTab === 'reels' && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">Instagram Reels Swiper</span>
                            <span className="text-[8px] text-amber-500 font-mono">Vertical 9:16 Loops</span>
                          </div>

                          <div className="grid grid-cols-3 gap-1">
                            {[
                              { title: 'Bride Entry!', likes: '4.2K', img: 'https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=300' },
                              { title: 'Candid Love', likes: '12K', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300' },
                              { title: 'Thali Moment', likes: '8.1K', img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=300' }
                            ].map((reel, idx) => (
                              <div key={idx} className="relative aspect-[9/16] bg-slate-900 rounded-lg overflow-hidden border border-slate-800">
                                <img src={reel.img} className="w-full h-full object-cover opacity-80" />
                                <div className="absolute bottom-1 inset-x-1 flex flex-col justify-end">
                                  <span className="text-[7px] font-bold text-slate-100 truncate">{reel.title}</span>
                                  <span className="text-[6px] text-amber-400 font-mono">♥ {reel.likes}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {profileActiveTab === 'profile' && (
                        <div className="space-y-3">
                          {/* Description */}
                          <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                            <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono mb-1">Store Description</h5>
                            <p className="text-[10px] text-slate-300 leading-relaxed font-sans">{shop.description}</p>
                          </div>

                          {/* Ratings & Reviews */}
                          <div className="bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 flex justify-between items-center">
                            <div>
                              <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono mb-0.5">Verified Reviews</h5>
                              <div className="flex items-center gap-1">
                                <span className="text-xs font-bold text-amber-400 font-mono">★ 4.92</span>
                                <span className="text-[8px] text-slate-500">(58 local customers)</span>
                              </div>
                            </div>
                            <span className="text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded-md font-bold uppercase">
                              Top Rated
                            </span>
                          </div>

                          {/* Service Packages */}
                          <div className="space-y-1.5">
                            <h5 className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono">Service Packages</h5>
                            {[
                              { title: 'Starter Candid Capture', price: '₹25,000', advance: '₹5,000 (20%)', timeline: '1 Day event, 1 Photographer' },
                              { title: 'Traditional Elite Wedding Package', price: '₹60,000', advance: '₹12,000 (20%)', timeline: '2 Days, Traditional + Candid, Drone' }
                            ].map((pkg, idx) => (
                              <div key={idx} className="bg-slate-900 rounded-lg p-2.5 border border-slate-800 flex flex-col justify-between gap-1">
                                <div className="flex justify-between items-start">
                                  <h6 className="text-[10px] font-bold text-slate-200">{pkg.title}</h6>
                                  <span className="text-[10px] font-mono font-bold text-amber-400">{pkg.price}</span>
                                </div>
                                <p className="text-[8px] text-slate-400 leading-none">{pkg.timeline}</p>
                                <div className="flex justify-between items-center mt-1 pt-1 border-t border-slate-800/60 text-[8px] font-mono text-slate-500">
                                  <span>Deposit required:</span>
                                  <span className="text-amber-400 font-semibold">{pkg.advance}</span>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Action Bar Actions */}
                          <div className="space-y-1.5 pt-1">
                            <div className="grid grid-cols-2 gap-1.5">
                              <button 
                                onClick={() => {
                                  onAddLog('SUCCESS', `Chat thread opened for: ${shop.business_name}`);
                                  alert(`Direct messaging workspace initialized with ${shop.business_name}!`);
                                }}
                                className="bg-slate-900 hover:bg-slate-850 text-slate-200 border border-slate-800 hover:border-amber-500 font-bold text-[10px] py-2 rounded-lg flex items-center justify-center gap-1 transition-colors"
                              >
                                💬 Live Chat
                              </button>

                              <button 
                                onClick={() => {
                                  onAddLog('SUCCESS', `Razorpay Gateway triggered for advance payment!`);
                                  alert(`Razorpay checkout portal triggered! Advance escrow payment initiated.`);
                                }}
                                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[10px] py-2 rounded-lg flex items-center justify-center gap-1 transition-colors"
                              >
                                💳 Pay Advance (20%)
                              </button>
                            </div>

                            <button 
                              onClick={() => {
                                onAddLog('SUCCESS', `Appointment scheduling wizard launched for ${shop.business_name}`);
                                alert(`Opening booking schedule calendar...`);
                              }}
                              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[10px] py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                            >
                              📅 Book Appointment Now
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })() : (
                  <div className="flex flex-col items-center justify-center h-28 text-center text-slate-500">
                    <Store className="w-8 h-8 text-slate-700 mb-1.5 animate-pulse" />
                    <p className="text-[11px] font-medium text-slate-400">
                      Select any shop on the City Canvas
                    </p>
                    <p className="text-[9px] text-slate-600 max-w-[200px] mt-0.5 leading-snug">
                      Tap structures on the street above to open portfolio files and initiate booking operations.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 6.5. SELLER PUBLIC PROFILE (MODULE 5 IMMERSIVE PORTFOLIO) */}
          {screen === 'SELLER_PROFILE' && (
            <div className="flex-1 bg-slate-950 flex flex-col relative overflow-hidden">
              {(() => {
                const shop = sellers.find(s => s.id === selectedShopId) || sellers[0];
                const extended = SELLER_PROFILES_EXTENDED[shop.id] || SELLER_PROFILES_EXTENDED.sel_1;
                const reviewStore = useReviewStore();
                
                // Fetch dynamic reviews from reviewStore
                const dynamicReviews = reviewStore.reviews.filter(r => r.seller_id === shop.id);
                
                // Merge or override extended reviews
                const allReviews = [
                  ...dynamicReviews.map(r => ({
                    id: r.id,
                    customerName: r.customer_name,
                    rating: r.rating,
                    comment: r.content,
                    created_at: r.created_at,
                    photo_urls: r.photo_urls,
                    seller_reply: r.seller_reply,
                    seller_reply_at: r.seller_reply_at,
                    likes: r.likes || []
                  })),
                  ...extended.reviews.filter(er => !dynamicReviews.some(dr => dr.booking_id === er.id)).map(er => ({
                    id: er.id,
                    customerName: er.customerName,
                    rating: er.rating,
                    comment: er.comment,
                    created_at: new Date('2026-06-01').toISOString(),
                    photo_urls: [],
                    seller_reply: '',
                    seller_reply_at: '',
                    likes: ['user1@demo.com', 'user2@demo.com'] as string[]
                  }))
                ];
                
                const avgRating = allReviews.length > 0 
                  ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length) 
                  : 5.0;

                return (
                  <div className="flex-1 flex flex-col h-full relative">
                    
                    {/* CUSTOM SCROLLABLE CONTAINER */}
                    <div className="flex-1 overflow-y-auto pb-20 scrollbar-none">
                      
                      {/* Shop Cover Banner */}
                      <div className="relative h-28 bg-slate-900 border-b border-slate-900">
                        <img 
                          src={shop.banner_url} 
                          alt="banner" 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-60"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                        
                        {/* Close button in top left */}
                        <button 
                          onClick={() => {
                            if (currentUserRole === 'CUSTOMER') {
                              navigateTo('SHOP_LISTING');
                            } else {
                              navigateTo('GIGGL_CITY_PREVIEW');
                            }
                          }}
                          className="absolute top-2 left-2 z-10 bg-slate-950/60 hover:bg-slate-950/90 text-slate-300 hover:text-white p-1.5 rounded-full border border-slate-800 transition-colors flex items-center justify-center"
                        >
                          <ArrowLeft className="w-3.5 h-3.5" />
                        </button>

                        <span className="absolute top-2 right-2 text-[7px] font-bold px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                          ACTIVE MODULE 5
                        </span>
                      </div>

                      {/* Store Profile Identity Card */}
                      <div className="px-3 -mt-6 relative z-10">
                        <div className="flex items-end gap-3">
                          <img 
                            src={shop.logo_url} 
                            alt="logo" 
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 rounded-xl border-2 border-slate-950 object-cover shadow-lg shrink-0 bg-slate-900"
                          />
                          <div className="pb-1">
                            <h3 className="text-xs font-bold text-slate-100 flex items-center gap-1 tracking-tight">
                              {shop.business_name}
                              <span className="w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white" title="Verified Professional">✓</span>
                            </h3>
                            <span className="text-[8px] bg-amber-500/15 text-amber-400 font-mono border border-amber-500/20 px-1.5 py-0.2 rounded-md font-bold uppercase mt-0.5 inline-block">
                              🏆 {extended.tierBadge}
                            </span>
                          </div>
                        </div>

                        {/* Location / Meta row */}
                        <div className="mt-2.5 grid grid-cols-2 gap-2 text-[9px] text-slate-400 font-medium">
                          <div className="flex items-center gap-1 bg-slate-900/60 px-2 py-1.5 rounded-lg border border-slate-900">
                            <MapPin className="w-3 h-3 text-amber-500 shrink-0" />
                            <span className="truncate">{shop.district} Capital Hub</span>
                          </div>
                          <div className="flex items-center gap-1 bg-slate-900/60 px-2 py-1.5 rounded-lg border border-slate-900">
                            <Store className="w-3 h-3 text-cyan-500 shrink-0" />
                            <span className="truncate">{shop.category}</span>
                          </div>
                        </div>

                        {/* Ratings overview */}
                        <div className="mt-1.5 bg-slate-900/40 border border-slate-900/60 rounded-lg p-2 flex items-center justify-between">
                          <div className="flex items-center gap-1.5">
                            <div className="flex items-center gap-0.5 text-amber-400 font-mono font-bold text-[11px]">
                              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                              <span>{avgRating.toFixed(1)}</span>
                            </div>
                            <span className="text-[8px] text-slate-500 font-mono">({allReviews.length} local bookings)</span>
                          </div>
                          <div className="flex gap-1">
                            {['Traditional', 'Prompt', 'Elite'].map((tag) => (
                              <span key={tag} className="text-[7px] px-1 py-0.2 rounded bg-slate-850 border border-slate-800 text-slate-400">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Sticky segment tabs bar */}
                      <div className="mt-4 bg-slate-950 border-y border-slate-900 p-1 flex sticky top-0 z-20">
                        {(['photos', 'videos', 'reels', 'profile'] as const).map((tab) => {
                          const isActive = profileActiveTab === tab;
                          return (
                            <button
                              key={tab}
                              onClick={() => {
                                setProfileActiveTab(tab);
                                onAddLog('INFO', `Switched storefront tab: ${tab.toUpperCase()}`);
                              }}
                              className={`flex-1 py-1.5 text-center text-[9px] font-bold rounded-lg transition-all capitalize ${
                                isActive 
                                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/5' 
                                  : 'text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {tab}
                            </button>
                          );
                        })}
                      </div>

                      {/* Interactive tab panels */}
                      <div className="p-3">
                        
                        {/* TAB 1: MASONRY PHOTOS */}
                        {profileActiveTab === 'photos' && (
                          <div className="space-y-3 animate-fadeIn">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Pinterest Masonry Grid</span>
                              <span className="text-[8px] text-amber-500 font-mono">Approved Gallery • Tap to Zoom</span>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              {/* Left Column */}
                              <div className="space-y-2">
                                {extended.photos.filter((_, idx) => idx % 2 === 0).map((photo, i) => (
                                  <div 
                                    key={i}
                                    onClick={() => {
                                      setSelectedPhotoUrl(photo.url);
                                      setZoomScale(1.0);
                                      onAddLog('INFO', `Zooming photo: ${photo.category}`);
                                    }}
                                    className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800/60 cursor-pointer hover:border-amber-500 transition-all group relative"
                                  >
                                    <img src={photo.url} alt="portfolio" className="w-full object-cover bg-slate-950 min-h-[80px]" />
                                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                      <Eye className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="absolute bottom-1.5 left-1.5 bg-slate-950/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-[6px] font-mono font-bold text-slate-300">
                                      #{photo.category}
                                    </div>
                                  </div>
                                ))}
                              </div>

                              {/* Right Column */}
                              <div className="space-y-2">
                                {extended.photos.filter((_, idx) => idx % 2 !== 0).map((photo, i) => (
                                  <div 
                                    key={i}
                                    onClick={() => {
                                      setSelectedPhotoUrl(photo.url);
                                      setZoomScale(1.0);
                                      onAddLog('INFO', `Zooming photo: ${photo.category}`);
                                    }}
                                    className="bg-slate-900 rounded-lg overflow-hidden border border-slate-800/60 cursor-pointer hover:border-amber-500 transition-all group relative"
                                  >
                                    <img src={photo.url} alt="portfolio" className="w-full object-cover bg-slate-950 min-h-[110px]" />
                                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                      <Eye className="w-4 h-4 text-white" />
                                    </div>
                                    <div className="absolute bottom-1.5 left-1.5 bg-slate-950/80 backdrop-blur-sm px-1.5 py-0.5 rounded text-[6px] font-mono font-bold text-slate-300">
                                      #{photo.category}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}

                        {/* TAB 2: VIDEOS PORTFOLIO */}
                        {profileActiveTab === 'videos' && (
                          <div className="space-y-3 animate-fadeIn">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Widescreen YouTube Cinema</span>
                              <span className="text-[8px] text-cyan-500 font-mono">HQ Video Portfolio</span>
                            </div>

                            <div className="space-y-2.5">
                              {extended.videos.map((vid) => (
                                <div 
                                  key={vid.id}
                                  onClick={() => {
                                    setPlayingVideoId(vid.id);
                                    setVideoPlaying(true);
                                    onAddLog('INFO', `Streaming video portfolio: ${vid.title}`);
                                  }}
                                  className="bg-slate-900/80 rounded-xl border border-slate-800/80 p-2 cursor-pointer hover:border-cyan-500 transition-all"
                                >
                                  <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-950 border border-slate-850">
                                    <img src={vid.thumbnail} alt="thumbnail" className="w-full h-full object-cover opacity-60" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                      <div className="w-10 h-10 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-full flex items-center justify-center pl-0.5 shadow-lg shadow-cyan-500/25 transition-transform group-hover:scale-105">
                                        <span className="text-sm">▶</span>
                                      </div>
                                    </div>
                                    <span className="absolute bottom-1.5 right-1.5 bg-slate-950/90 backdrop-blur-md px-1.5 py-0.5 rounded text-[7px] font-mono font-bold text-slate-300">
                                      {vid.duration}
                                    </span>
                                  </div>
                                  <div className="mt-2 pl-0.5">
                                    <h4 className="text-[10px] font-bold text-slate-200 line-clamp-1 leading-snug">{vid.title}</h4>
                                    <span className="text-[8px] text-slate-500 font-mono mt-0.5 block">
                                      {vid.views} views • streaming live via HLS
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* TAB 3: INSTAGRAM REELS */}
                        {profileActiveTab === 'reels' && (
                          <div className="space-y-3 animate-fadeIn">
                            <div className="flex items-center justify-between">
                              <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">Instagram Reels Loops</span>
                              <span className="text-[8px] text-purple-400 font-mono">Swipe Vertical Loops</span>
                            </div>

                            {/* Reels Container */}
                            <div className="relative rounded-2xl overflow-hidden border border-slate-850 bg-slate-950 aspect-[9/15] flex flex-col justify-between p-3.5 shadow-xl">
                              <img 
                                src={extended.reels[activeReelIndex]?.thumbnail} 
                                alt="reel bg" 
                                className="absolute inset-0 w-full h-full object-cover opacity-50 pointer-events-none"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/5 to-slate-950/40 pointer-events-none"></div>

                              {/* Top Indicators */}
                              <div className="z-10 flex items-center justify-between">
                                <div className="flex items-center gap-1.5 bg-slate-900/60 backdrop-blur-md px-2 py-0.5 rounded-full border border-slate-800">
                                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping"></span>
                                  <span className="text-[7px] text-slate-300 font-mono font-bold uppercase">REEL {activeReelIndex + 1} OF {extended.reels.length}</span>
                                </div>
                                <button 
                                  onClick={() => {
                                    setReelsMuted(!reelsMuted);
                                    onAddLog('INFO', `Reels audio: ${reelsMuted ? 'UNMUTED' : 'MUTED'}`);
                                  }}
                                  className="bg-slate-900/80 p-1 rounded-full text-slate-300 hover:text-white border border-slate-800"
                                >
                                  {reelsMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                                </button>
                              </div>

                              {/* Navigation Controls Overlay */}
                              <div className="absolute right-3.5 top-1/3 z-20 flex flex-col gap-3 items-center">
                                <button 
                                  onClick={() => {
                                    setActiveReelIndex(prev => Math.max(0, prev - 1));
                                    onAddLog('INFO', 'Swiped up to previous reel');
                                  }}
                                  disabled={activeReelIndex === 0}
                                  className="w-7 h-7 bg-slate-900/80 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-30"
                                >
                                  ▲
                                </button>
                                <button 
                                  onClick={() => {
                                    setActiveReelIndex(prev => Math.min(extended.reels.length - 1, prev + 1));
                                    onAddLog('INFO', 'Swiped down to next reel');
                                  }}
                                  disabled={activeReelIndex === extended.reels.length - 1}
                                  className="w-7 h-7 bg-slate-900/80 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white disabled:opacity-30"
                                >
                                  ▼
                                </button>
                                
                                <div className="flex flex-col items-center mt-2">
                                  <button className="p-1.5 bg-slate-900/60 rounded-full text-rose-500 hover:text-rose-400 border border-slate-800">
                                    <Heart className="w-3.5 h-3.5 fill-rose-500" />
                                  </button>
                                  <span className="text-[7px] text-slate-400 font-mono mt-0.5">{extended.reels[activeReelIndex]?.likes}</span>
                                </div>
                              </div>

                              {/* Bottom Details */}
                              <div className="z-10 mt-auto">
                                <div className="flex items-center gap-1.5 mb-1.5">
                                  <img src={shop.logo_url} className="w-5 h-5 rounded-full border border-slate-700 object-cover" />
                                  <span className="text-[9px] font-bold text-slate-200">{shop.business_name}</span>
                                </div>
                                <h4 className="text-[10px] text-slate-100 font-medium line-clamp-2 leading-relaxed">
                                  {extended.reels[activeReelIndex]?.title}
                                </h4>
                                <div className="flex items-center gap-1.5 mt-2 bg-slate-900/40 backdrop-blur-md p-1.5 rounded-lg border border-slate-800/40 text-[7px] text-slate-400 font-mono">
                                  <span className="text-purple-400">♫</span>
                                  <span className="truncate">Original Audio • Tamil Nadu Cultural Sounds</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* TAB 4: STORE PROFILE & PACKAGES */}
                        {profileActiveTab === 'profile' && (
                          <div className="space-y-4 animate-fadeIn">
                            
                            {/* Store Bio description */}
                            <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-900">
                              <h5 className="text-[8px] font-mono text-slate-400 uppercase tracking-widest mb-1.5">Business Bio</h5>
                              <p className="text-[10px] text-slate-300 leading-relaxed font-sans">{shop.description}</p>
                              
                              <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-slate-800/60 text-[9px] font-sans">
                                <div>
                                  <span className="text-slate-500 block text-[8px] font-mono uppercase tracking-wider">Experience</span>
                                  <span className="text-slate-200 font-semibold">{extended.experience}</span>
                                </div>
                                <div>
                                  <span className="text-slate-500 block text-[8px] font-mono uppercase tracking-wider">Languages</span>
                                  <span className="text-slate-200 font-semibold">{extended.languages.join(', ')}</span>
                                </div>
                              </div>
                            </div>

                            {/* Working Hours & Physical Address */}
                            <div className="bg-slate-900/40 border border-slate-900 p-3 rounded-xl space-y-3 text-[9px]">
                              <div className="flex items-center gap-2">
                                <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                                <div>
                                  <span className="text-slate-500 block text-[7px] font-mono uppercase">Working Hours</span>
                                  <span className="text-slate-300 font-medium">{extended.workingHours}</span>
                                </div>
                              </div>

                              <div className="flex items-start gap-2 pt-2 border-t border-slate-800/40">
                                <MapPin className="w-3.5 h-3.5 text-cyan-500 shrink-0 mt-0.5" />
                                <div>
                                  <span className="text-slate-500 block text-[7px] font-mono uppercase">Physical Location</span>
                                  <span className="text-slate-300 leading-normal">{extended.address}</span>
                                </div>
                              </div>

                              {/* Google Maps Placeholder */}
                              <div className="h-28 bg-slate-950 rounded-lg overflow-hidden border border-slate-800/80 relative flex flex-col justify-end p-2 group">
                                <div className="absolute inset-0 bg-blue-900/10 pointer-events-none"></div>
                                {/* Map Grid Illustration */}
                                <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="relative flex items-center justify-center">
                                    <div className="absolute w-8 h-8 bg-amber-500/20 rounded-full animate-ping"></div>
                                    <div className="w-3.5 h-3.5 bg-amber-500 rounded-full border-2 border-slate-950 z-10"></div>
                                  </div>
                                </div>
                                <div className="relative bg-slate-900/90 backdrop-blur-md p-1.5 rounded border border-slate-800 flex justify-between items-center">
                                  <span className="text-[8px] font-mono text-slate-300">GPS Coords Mapping Active</span>
                                  <span className="text-[7px] font-mono bg-cyan-500/10 text-cyan-400 px-1 py-0.2 rounded border border-cyan-500/20">TAMIL NADU ANCHOR</span>
                                </div>
                              </div>
                            </div>

                            {/* Service Packages */}
                            <div className="space-y-2.5">
                              <h5 className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">Escrow Service Packages</h5>
                              {extended.packages.map((pkg, idx) => {
                                const isPremium = pkg.type === 'premium';
                                const isStandard = pkg.type === 'standard';
                                return (
                                  <div 
                                    key={idx}
                                    className={`rounded-xl p-3 border flex flex-col justify-between gap-2.5 transition-all relative overflow-hidden ${
                                      isPremium 
                                        ? 'bg-gradient-to-br from-slate-900 to-purple-950/20 border-purple-500/50 shadow-md shadow-purple-500/5' 
                                        : isStandard 
                                        ? 'bg-slate-900 border-amber-500/40' 
                                        : 'bg-slate-900/70 border-slate-900'
                                    }`}
                                  >
                                    {isPremium && (
                                      <div className="absolute top-0 right-0 bg-purple-500 text-slate-950 text-[6px] font-bold uppercase px-2 py-0.5 rounded-bl font-mono tracking-wider">
                                        Best Value Premium
                                      </div>
                                    )}
                                    {isStandard && (
                                      <div className="absolute top-0 right-0 bg-amber-500 text-slate-950 text-[6px] font-bold uppercase px-2 py-0.5 rounded-bl font-mono tracking-wider">
                                        Popular choice
                                      </div>
                                    )}

                                    <div>
                                      <div className="flex justify-between items-start">
                                        <h6 className="text-[11px] font-bold text-slate-100">{pkg.name}</h6>
                                        <span className="text-[11px] font-mono font-bold text-amber-400">{pkg.price}</span>
                                      </div>
                                      <p className="text-[8px] text-slate-400 mt-1 leading-relaxed font-sans">{pkg.description}</p>
                                    </div>

                                    {/* Included list */}
                                    <div className="space-y-1">
                                      <span className="text-[7px] font-mono uppercase text-slate-500">Included Services:</span>
                                      <div className="grid grid-cols-1 gap-0.5">
                                        {pkg.included.map((inc, i) => (
                                          <div key={i} className="flex items-center gap-1 text-[8px] text-slate-300">
                                            <span className="text-emerald-500 font-bold">✓</span>
                                            <span className="truncate">{inc}</span>
                                          </div>
                                        ))}
                                      </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-2.5 mt-1 border-t border-slate-850 text-[8px] font-mono">
                                      <div className="flex items-center gap-1 text-slate-500">
                                        <Clock className="w-3 h-3 text-slate-600" />
                                        <span>Duration: {pkg.duration}</span>
                                      </div>
                                      <div className="flex items-center gap-1 text-slate-400">
                                        <span>20% Escrow Advance:</span>
                                        <span className="text-amber-400 font-bold">{pkg.advance}</span>
                                      </div>
                                    </div>

                                    {/* Select & Book Package CTA */}
                                    <button
                                      onClick={() => {
                                        setBookingWizardPackage(pkg);
                                        setBookingWizardStep(2); // Since package is selected, go straight to Step 2 Choose Date
                                        // Default event date to tomorrow
                                        const tomorrow = new Date();
                                        tomorrow.setDate(tomorrow.getDate() + 1);
                                        setWizardEventDate(tomorrow.toISOString().split('T')[0]);
                                        
                                        onAddLog('INFO', `Selected package: "${pkg.name}". Initializing Booking Wizard...`);
                                        navigateTo('BOOKING_WIZARD');
                                      }}
                                      className="w-full mt-1 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-[9px] rounded-lg uppercase tracking-wide transition-all shadow-md active:scale-[0.98] flex items-center justify-center gap-1 font-mono"
                                    >
                                      <Calendar className="w-3 h-3 text-slate-950" />
                                      Book This Guild
                                    </button>
                                  </div>
                                );
                              })}
                            </div>

                            {/* Verified Reviews Section */}
                            <div className="space-y-2.5">
                              <div className="flex justify-between items-center">
                                <h5 className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">Verified Customer Reviews</h5>
                                <span className="text-[8px] text-emerald-500 font-mono font-bold uppercase">100% Booking Verified</span>
                              </div>

                              <div className="space-y-2">
                                {allReviews.map((rev) => {
                                  const alreadyLiked = rev.likes?.includes(currentEmail || 'anonymous_customer');
                                  return (
                                    <div key={rev.id} className="bg-slate-900/40 border border-slate-900 p-2.5 rounded-xl space-y-1.5">
                                      <div className="flex justify-between items-start">
                                        <div>
                                          <span className="text-[10px] font-bold text-slate-200 block">{rev.customerName}</span>
                                          <div className="flex items-center gap-1 mt-0.5">
                                            <div className="flex gap-0.5 text-amber-400">
                                              {[...Array(5)].map((_, i) => (
                                                <Star 
                                                  key={i} 
                                                  className={`w-2.5 h-2.5 ${i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-700'}`} 
                                                />
                                              ))}
                                            </div>
                                            <span className="text-[7px] text-emerald-400 font-mono font-bold bg-emerald-950/40 border border-emerald-900/60 px-1 py-0.1 rounded uppercase scale-90">
                                              ✔ BOOKING LOCKED
                                            </span>
                                          </div>
                                        </div>
                                        <span className="text-[7px] font-mono text-slate-500">
                                          {new Date(rev.created_at).toLocaleDateString([], { month: 'short', year: 'numeric' })}
                                        </span>
                                      </div>
                                      <p className="text-[9px] text-slate-300 leading-relaxed font-sans">{rev.comment}</p>

                                      {/* Attached photos */}
                                      {rev.photo_urls && rev.photo_urls.length > 0 && (
                                        <div className="flex gap-1.5 overflow-x-auto scrollbar-none py-1">
                                          {rev.photo_urls.map((photoUrl, index) => (
                                            <img
                                              key={index}
                                              src={photoUrl}
                                              referrerPolicy="no-referrer"
                                              className="w-12 h-12 rounded-lg object-cover border border-slate-800"
                                              alt="User attached photo"
                                            />
                                          ))}
                                        </div>
                                      )}

                                      {/* Like and Official Reply display */}
                                      <div className="flex items-center justify-between text-[8px] font-mono text-slate-500 pt-1">
                                        <button
                                          onClick={() => {
                                            reviewStore.toggleLikeReview(rev.id, currentEmail || 'anonymous_customer');
                                            onAddLog('SUCCESS', `Toggled like on ${rev.customerName}'s review.`);
                                          }}
                                          className={`flex items-center gap-1 hover:text-amber-400 transition-colors ${alreadyLiked ? 'text-amber-400 font-bold' : ''}`}
                                        >
                                          👍 {rev.likes || 0} {alreadyLiked ? 'Liked' : 'Like'}
                                        </button>
                                      </div>

                                      {rev.seller_reply && (
                                        <div className="bg-slate-950 border border-amber-500/10 p-2 rounded-lg space-y-1 mt-1.5">
                                          <div className="flex justify-between items-baseline">
                                            <span className="text-[8px] font-black text-amber-500 uppercase font-mono">Official Seller Reply</span>
                                            <span className="text-[7px] font-mono text-slate-600">
                                              {rev.seller_reply_at ? new Date(rev.seller_reply_at).toLocaleDateString() : ''}
                                            </span>
                                          </div>
                                          <p className="text-[8px] italic text-slate-400 font-sans leading-normal">
                                            "{rev.seller_reply}"
                                          </p>
                                        </div>
                                      )}
                                    </div>
                                  );
                                })}
                              </div>
                            </div>

                            {/* Similar shops in district / category */}
                            <div className="space-y-2.5 pt-2 border-t border-slate-900">
                              <h5 className="text-[8px] font-mono text-slate-400 uppercase tracking-widest">Similar Sellers In same District</h5>
                              <div className="grid grid-cols-2 gap-2">
                                {sellers.filter(s => s.id !== shop.id).map((other) => (
                                  <div 
                                    key={other.id}
                                    onClick={() => {
                                      setSelectedShopId(other.id);
                                      setProfileActiveTab('photos');
                                      onAddLog('INFO', `Swapped to related shop: ${other.business_name}`);
                                    }}
                                    className="bg-slate-900/60 p-2 rounded-xl border border-slate-900 cursor-pointer hover:border-amber-500 transition-colors flex flex-col justify-between h-20"
                                  >
                                    <div className="flex items-center gap-1.5 truncate">
                                      <img src={other.logo_url} className="w-5 h-5 rounded-md object-cover border border-slate-800" />
                                      <div className="truncate">
                                        <h6 className="text-[9px] font-bold text-slate-200 truncate leading-tight">{other.business_name}</h6>
                                        <span className="text-[7px] text-slate-500 block leading-none">{other.district}</span>
                                      </div>
                                    </div>
                                    <div className="flex justify-between items-center mt-1.5 text-[7px] font-mono">
                                      <span className="text-amber-400 font-medium">★ 4.90</span>
                                      <span className="text-cyan-500 font-semibold uppercase">View Profile</span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                          </div>
                        )}

                      </div>

                    </div>

                    {/* BOTTOM ACTIONS BAR - CONSTANT FLOATING BUTTONS */}
                    <div className="absolute bottom-0 inset-x-0 bg-slate-950/90 backdrop-blur-md border-t border-slate-900 p-2.5 z-30 flex items-center gap-1.5">
                      
                      {/* Live Chat trigger */}
                      <button 
                        onClick={() => {
                          setChatMessages([
                            { sender: 'seller', text: `Vanakkam! Welcome to ${shop.business_name}. How can we assist you in ${shop.district} today?`, time: 'Just now' }
                          ]);
                          setShowChatModal(true);
                          onAddLog('SUCCESS', `Direct secure messaging established with ${shop.business_name}`);
                        }}
                        className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 rounded-lg p-2 flex flex-col items-center justify-center shrink-0 w-11 h-11 transition-all group hover:border-amber-500"
                        title="Live Chat"
                      >
                        <MessageSquare className="w-4 h-4 text-slate-400 group-hover:text-amber-400" />
                        <span className="text-[6px] text-slate-500 mt-0.5 uppercase tracking-wide">CHAT</span>
                      </button>

                      {/* Phone Call Trigger */}
                      <button 
                        onClick={() => {
                          setCallModalType('direct');
                          setShowCallModal(true);
                          onAddLog('SUCCESS', `Dialing direct mobile connection to ${shop.owner_name}`);
                        }}
                        className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 rounded-lg p-2 flex flex-col items-center justify-center shrink-0 w-11 h-11 transition-all group hover:border-emerald-500"
                        title="Direct Call"
                      >
                        <Phone className="w-4 h-4 text-slate-400 group-hover:text-emerald-400" />
                        <span className="text-[6px] text-slate-500 mt-0.5 uppercase tracking-wide">CALL</span>
                      </button>

                      {/* Masked Call Trigger (Giggl Bridge) */}
                      <button 
                        onClick={() => {
                          setCallModalType('masked');
                          setShowCallModal(true);
                          onAddLog('SUCCESS', `Initiating Private Masked VoIP Bridge via Twilio Proxy`);
                        }}
                        className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-200 rounded-lg p-2 flex flex-col items-center justify-center shrink-0 w-11 h-11 transition-all group hover:border-purple-500"
                        title="Masked Call"
                      >
                        <Shield className="w-4 h-4 text-slate-400 group-hover:text-purple-400" />
                        <span className="text-[6px] text-slate-500 mt-0.5 uppercase tracking-wide">MASKED</span>
                      </button>

                      {/* Book Appointment Now */}
                      <button 
                        onClick={() => {
                          setBookingSuccess(false);
                          setShowBookingModal(true);
                          onAddLog('INFO', `Launched escrow booking handshake form for: ${shop.business_name}`);
                        }}
                        className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[10px] py-2.5 rounded-lg flex items-center justify-center gap-1 transition-all active:scale-95 shrink-0"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Appointment Now</span>
                      </button>

                      {/* Pay Advance (Disabled for Phase 5) */}
                      <button 
                        disabled
                        className="bg-slate-900 text-slate-600 border border-slate-850 rounded-lg p-2 flex flex-col items-center justify-center shrink-0 w-12 h-11 cursor-not-allowed opacity-50"
                        title="Pay Advance (Disabled until Booking Handshake)"
                      >
                        <span className="text-[10px] font-bold">💳</span>
                        <span className="text-[5px] text-slate-600 uppercase tracking-wide">ADVANCE</span>
                      </button>

                    </div>

                    {/* PHOTO LIGHTBOX VIEW MODAL */}
                    {selectedPhotoUrl && (
                      <div className="absolute inset-0 bg-slate-950/95 z-50 flex flex-col justify-between p-4 animate-fadeIn">
                        <div className="flex justify-between items-center text-slate-200">
                          <span className="text-[9px] font-mono uppercase bg-slate-900 px-2.5 py-1 rounded border border-slate-800 text-slate-300">Lightbox Portfolio Zoom</span>
                          <button 
                            onClick={() => { 
                              setSelectedPhotoUrl(null); 
                              setZoomScale(1); 
                            }} 
                            className="bg-slate-900 hover:bg-slate-800 p-1.5 rounded-full text-slate-400 hover:text-white"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="flex-1 flex items-center justify-center overflow-hidden">
                          <img 
                            src={selectedPhotoUrl} 
                            alt="Zoomed" 
                            className="max-h-[280px] max-w-full object-contain rounded-xl shadow-2xl transition-transform duration-200 border border-slate-850 bg-slate-900"
                            style={{ transform: `scale(${zoomScale})` }}
                          />
                        </div>
                        <div className="flex flex-col items-center gap-2 pb-2">
                          <span className="text-[8px] font-mono text-slate-500">Dual-Finger Zoom Simulator</span>
                          <div className="flex items-center gap-3 bg-slate-900 p-1 rounded-full border border-slate-800">
                            <button 
                              onClick={() => setZoomScale(prev => Math.max(0.5, prev - 0.25))} 
                              className="bg-slate-800 text-slate-200 px-2.5 py-1 rounded-full text-[9px] hover:bg-slate-700"
                            >
                              - Zoom Out
                            </button>
                            <span className="text-[10px] text-slate-300 font-mono font-bold w-10 text-center">{Math.round(zoomScale * 100)}%</span>
                            <button 
                              onClick={() => setZoomScale(prev => Math.min(2.5, prev + 0.25))} 
                              className="bg-slate-800 text-slate-200 px-2.5 py-1 rounded-full text-[9px] hover:bg-slate-700"
                            >
                              + Zoom In
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* VIDEO PLAYER MODAL */}
                    {playingVideoId && (() => {
                      const vid = extended.videos.find(v => v.id === playingVideoId);
                      if (!vid) return null;
                      return (
                        <div className="absolute inset-0 bg-slate-950/95 z-50 flex flex-col justify-center p-4 animate-fadeIn">
                          <div className="absolute top-4 inset-x-4 flex justify-between items-center">
                            <span className="text-[9px] text-cyan-400 font-bold uppercase tracking-wider font-mono bg-cyan-950/20 px-2 py-0.5 rounded border border-cyan-950/40">Cinematic Portfolio Player</span>
                            <button 
                              onClick={() => { 
                                setPlayingVideoId(null); 
                                setVideoPlaying(false); 
                              }} 
                              className="bg-slate-900 hover:bg-slate-800 p-1.5 rounded-full text-slate-400 hover:text-white"
                            >
                              ✕
                            </button>
                          </div>
                          <div className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 aspect-video relative flex flex-col justify-center items-center shadow-2xl">
                            <img src={vid.thumbnail} className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none" />
                            
                            {videoPlaying ? (
                              <div className="z-10 flex flex-col items-center gap-2">
                                <span className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin"></span>
                                <span className="text-[9px] text-cyan-400 font-mono font-bold animate-pulse">Streaming {vid.title}...</span>
                                <button 
                                  onClick={() => setVideoPlaying(false)}
                                  className="mt-2 text-[8px] bg-slate-950/80 px-2 py-1 rounded text-slate-400 hover:text-white"
                                >
                                  ▮▮ Pause Video
                                </button>
                              </div>
                            ) : (
                              <div className="z-10 flex flex-col items-center gap-3">
                                <button 
                                  onClick={() => setVideoPlaying(true)} 
                                  className="bg-cyan-500 text-slate-950 rounded-full w-12 h-12 flex items-center justify-center font-bold text-lg shadow-lg hover:bg-cyan-400 transition-transform active:scale-95"
                                >
                                  ▶
                                </button>
                                <span className="text-[8px] text-slate-400 font-mono">Simulate HLS Video Pipeline</span>
                              </div>
                            )}
                          </div>
                          <div className="mt-4 space-y-2.5 bg-slate-900/40 border border-slate-900 p-3 rounded-xl">
                            <h4 className="text-xs font-bold text-slate-200">{vid.title}</h4>
                            <div className="h-1 w-full bg-slate-850 rounded overflow-hidden">
                              <div 
                                className="h-full bg-cyan-500 transition-all duration-300"
                                style={{ width: videoPlaying ? '48%' : '12%' }}
                              ></div>
                            </div>
                            <div className="flex items-center justify-between text-[9px] text-slate-400 font-mono">
                              <span>{videoPlaying ? "Buffering index.m3u8..." : "Ready to Stream"}</span>
                              <span>{vid.duration}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* LIVE CHAT DRAWER */}
                    {showChatModal && (
                      <div className="absolute inset-0 bg-slate-950 z-50 flex flex-col justify-between animate-slideUp">
                        {/* Chat Header */}
                        <div className="bg-slate-900 p-3 border-b border-slate-800 flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <img src={shop.logo_url} className="w-6 h-6 rounded-full border border-slate-800 object-cover" />
                            <div>
                              <h4 className="text-[10px] font-bold text-slate-200">{shop.business_name}</h4>
                              <span className="text-[7px] text-emerald-400 font-mono block">● Active Secure Connection</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => setShowChatModal(false)}
                            className="bg-slate-950 border border-slate-850 p-1 px-2 rounded-md text-[9px] text-slate-400 hover:text-white"
                          >
                            ✕ Back
                          </button>
                        </div>

                        {/* Message Threads */}
                        <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5 scrollbar-none">
                          {chatMessages.map((msg, i) => {
                            const isCustomer = msg.sender === 'customer';
                            return (
                              <div key={i} className={`flex ${isCustomer ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
                                <div className={`max-w-[80%] rounded-2xl p-2.5 text-[10px] ${
                                  isCustomer 
                                    ? 'bg-amber-500 text-slate-950 font-medium rounded-tr-none' 
                                    : 'bg-slate-900 border border-slate-850 text-slate-300 rounded-tl-none'
                                }`}>
                                  <p className="leading-normal">{msg.text}</p>
                                  <span className={`text-[6px] block mt-1 text-right ${isCustomer ? 'text-slate-900/60' : 'text-slate-500'}`}>{msg.time}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Quick Text Chips */}
                        <div className="bg-slate-950 px-3 py-1 border-t border-slate-900 flex gap-1.5 overflow-x-auto scrollbar-none">
                          {[
                            "Hello, are you available next Sunday?",
                            "Can you send a standard quote?",
                            "Do you work in my area?"
                          ].map((chip) => (
                            <button
                              key={chip}
                              onClick={() => {
                                const newMessages = [...chatMessages, { sender: 'customer' as const, text: chip, time: 'Just now' }];
                                setChatMessages(newMessages);
                                onAddLog('SUCCESS', `Sent secure inquiry text to ${shop.owner_name}`);
                                
                                // Auto responder handshake
                                setTimeout(() => {
                                  setChatMessages(prev => [
                                    ...prev,
                                    { sender: 'seller', text: `Thank you for your message! Yes, we can certainly accommodate that inquiry. Please trigger the "Book Appointment" to secure your date slot immediately.`, time: 'Just now' }
                                  ]);
                                  onAddLog('SUCCESS', `Received auto-handshake reply from ${shop.owner_name}`);
                                }, 1500);
                              }}
                              className="shrink-0 bg-slate-900 hover:bg-slate-800 border border-slate-850 text-slate-300 text-[8px] py-1 px-2.5 rounded-full transition-colors whitespace-nowrap"
                            >
                              {chip}
                            </button>
                          ))}
                        </div>

                        {/* Chat input box */}
                        <div className="bg-slate-900/60 p-2.5 border-t border-slate-800 flex gap-2">
                          <input
                            type="text"
                            placeholder="Type a secure message..."
                            value={typedMessage}
                            onChange={(e) => setTypedMessage(e.target.value)}
                            className="flex-1 bg-slate-950 border border-slate-850 rounded-lg px-2.5 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500 placeholder-slate-600"
                          />
                          <button
                            onClick={() => {
                              if (!typedMessage.trim()) return;
                              const newMessages = [...chatMessages, { sender: 'customer' as const, text: typedMessage, time: 'Just now' }];
                              setChatMessages(newMessages);
                              onAddLog('SUCCESS', `Sent custom inquiry: "${typedMessage}"`);
                              setTypedMessage('');

                              // Auto responder
                              setTimeout(() => {
                                setChatMessages(prev => [
                                  ...prev,
                                  { sender: 'seller', text: `Vanakkam! We have received your inquiry. Let\'s coordinate dates. Please proceed with the booking calendar handshake.`, time: 'Just now' }
                                ]);
                              }, 1800);
                            }}
                            className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[10px] px-3 py-1.5 rounded-lg"
                          >
                            Send
                          </button>
                        </div>
                      </div>
                    )}

                    {/* DIALER PHONE OVERLAY */}
                    {showCallModal && (
                      <div className="absolute inset-0 bg-slate-950/95 z-50 flex flex-col justify-between p-6 animate-fadeIn">
                        <div className="flex justify-between items-center">
                          <span className="text-[8px] font-mono uppercase bg-slate-900 px-2 py-0.5 rounded text-slate-400 border border-slate-800">VoIP Handshake Simulator</span>
                          <span className="text-[7px] text-emerald-400 font-bold uppercase font-mono">Twilio Secured</span>
                        </div>

                        <div className="flex flex-col items-center gap-4 py-8 text-center">
                          <div className="relative">
                            <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping"></div>
                            <img src={shop.logo_url} className="w-20 h-20 rounded-full border-4 border-slate-900 object-cover shadow-2xl relative z-10" />
                          </div>

                          <div>
                            <h4 className="text-sm font-bold text-slate-100 mt-2">{shop.owner_name}</h4>
                            <span className="text-[9px] text-slate-500 block font-mono uppercase tracking-wide mt-0.5">{shop.business_name}</span>
                          </div>

                          <div className="bg-slate-900 p-3 rounded-2xl border border-slate-850 max-w-[200px] mt-2 space-y-1">
                            {callModalType === 'masked' ? (
                              <>
                                <span className="text-[9px] font-mono text-purple-400 font-bold uppercase block">Masked Private Bridge</span>
                                <p className="text-[9px] text-slate-400 leading-normal">
                                  Your true phone number is masked. Connection is routed via our secure proxy.
                                </p>
                                <span className="text-[11px] font-mono font-bold text-slate-200 block mt-1">{extended.contactOptions.maskedPhone}</span>
                              </>
                            ) : (
                              <>
                                <span className="text-[9px] font-mono text-emerald-400 font-bold uppercase block">Direct Line Connection</span>
                                <p className="text-[9px] text-slate-400 leading-normal">
                                  Connecting a standard carrier call to the partner registered phone.
                                </p>
                                <span className="text-[11px] font-mono font-bold text-slate-200 block mt-1">{extended.contactOptions.phone}</span>
                              </>
                            )}
                          </div>

                          <div className="text-[9px] text-emerald-400 font-mono animate-pulse font-bold mt-4">
                            [ ringing cellular node... ]
                          </div>
                        </div>

                        <button 
                          onClick={() => setShowCallModal(false)}
                          className="w-full bg-red-500 hover:bg-red-400 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
                        >
                          ✕ Disconnect Call
                        </button>
                      </div>
                    )}

                    {/* ESCROW APPOINTMENT BOOKING MODAL */}
                    {showBookingModal && (
                      <div className="absolute inset-0 bg-slate-950 z-50 flex flex-col justify-between overflow-y-auto scrollbar-none animate-slideUp">
                        {/* Modal Header */}
                        <div className="bg-slate-900 p-3 border-b border-slate-800 flex justify-between items-center sticky top-0 z-20">
                          <div>
                            <span className="text-[8px] font-mono text-amber-500 font-bold uppercase">Booking Handshake Wizard</span>
                            <h4 className="text-[10px] font-bold text-slate-200 leading-none mt-0.5">Secure Escrow Scheduling</h4>
                          </div>
                          <button 
                            onClick={() => setShowBookingModal(false)}
                            className="bg-slate-950 hover:bg-slate-800 p-1.5 rounded text-xs text-slate-400 hover:text-white"
                          >
                            ✕ Cancel
                          </button>
                        </div>

                        {/* Form Contents */}
                        <div className="p-3.5 space-y-4 flex-1">
                          
                          {/* Step 1: Package selection */}
                          <div className="space-y-1.5">
                            <label className="block text-[8px] text-slate-500 uppercase font-mono">1. Select Service Package</label>
                            <div className="grid grid-cols-2 gap-1.5">
                              {extended.packages.map((pkg) => (
                                <button
                                  key={pkg.type}
                                  type="button"
                                  onClick={() => {
                                    setBookingPackage(pkg.type);
                                    onAddLog('INFO', `Selected booking tier: ${pkg.type.toUpperCase()}`);
                                  }}
                                  className={`p-2.5 rounded-lg border text-left flex flex-col justify-between h-20 transition-all ${
                                    bookingPackage === pkg.type 
                                      ? 'bg-amber-950/35 border-amber-500 ring-1 ring-amber-500/20' 
                                      : 'bg-slate-900/60 border-slate-900 hover:border-slate-800'
                                  }`}
                                >
                                  <span className={`text-[9px] font-bold ${bookingPackage === pkg.type ? 'text-amber-400' : 'text-slate-300'}`}>{pkg.name}</span>
                                  <div className="mt-auto flex justify-between items-center w-full text-[8px] font-mono">
                                    <span className="text-slate-500">{pkg.duration}</span>
                                    <span className="text-amber-400 font-bold">{pkg.price}</span>
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Step 2: Calendar Date Selection */}
                          <div className="space-y-1.5">
                            <label className="block text-[8px] text-slate-500 uppercase font-mono">2. Select Appointment Date (July 2026)</label>
                            
                            {/* Calendar Header */}
                            <div className="bg-slate-900 rounded-xl p-2 border border-slate-850">
                              <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 px-1 mb-2">
                                <span className="font-bold text-amber-400">JULY 2026</span>
                                <span>TAMIL NADU SLOTS</span>
                              </div>
                              <div className="grid grid-cols-7 gap-1 text-center text-[8px] font-mono mb-1.5 text-slate-500">
                                <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                              </div>
                              <div className="grid grid-cols-7 gap-1">
                                {/* Padding for offset starting Wed */}
                                <span className="aspect-square bg-transparent"></span>
                                <span className="aspect-square bg-transparent"></span>
                                <span className="aspect-square bg-transparent"></span>
                                {[...Array(21)].map((_, i) => {
                                  const day = i + 1;
                                  const dateStr = `2026-07-${day < 10 ? '0' + day : day}`;
                                  const isSelected = bookingDate === dateStr;
                                  const isUnavail = day % 6 === 0; // Simulate some booked slots

                                  return (
                                    <button
                                      key={day}
                                      type="button"
                                      disabled={isUnavail}
                                      onClick={() => {
                                        setBookingDate(dateStr);
                                        onAddLog('INFO', `Selected calendar date: ${dateStr}`);
                                      }}
                                      className={`aspect-square rounded flex items-center justify-center font-mono font-bold text-[8px] transition-all ${
                                        isUnavail 
                                          ? 'bg-slate-950 text-slate-800 cursor-not-allowed line-through' 
                                          : isSelected 
                                          ? 'bg-amber-500 text-slate-950 font-extrabold scale-105' 
                                          : 'bg-slate-950 hover:bg-slate-800 text-slate-300'
                                      }`}
                                    >
                                      {day}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          {/* Step 3: Specific instructions */}
                          <div className="space-y-1.5">
                            <label className="block text-[8px] text-slate-500 uppercase font-mono">3. Special Handshake Notes</label>
                            <textarea
                              placeholder="Describe any special instructions, preferences, venue locations, or phone number to verify..."
                              value={bookingNotes}
                              onChange={(e) => setBookingNotes(e.target.value)}
                              rows={2}
                              className="w-full bg-slate-900 border border-slate-850 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500 placeholder-slate-600 font-sans"
                            />
                          </div>

                          {/* Price & Escrow Breakdown Panel */}
                          {(() => {
                            const pData = extended.packages.find(p => p.type === bookingPackage) || extended.packages[1];
                            return (
                              <div className="bg-slate-900 p-3 rounded-xl border border-slate-850 space-y-1.5 text-[9px] font-sans">
                                <span className="text-[7px] font-mono text-slate-500 uppercase tracking-wider block">Escrow Ledger Calculations:</span>
                                <div className="flex justify-between text-slate-300">
                                  <span>Package Base Price ({pData.name}):</span>
                                  <span className="font-mono text-slate-100">{pData.price}</span>
                                </div>
                                <div className="flex justify-between text-amber-400 font-semibold border-t border-slate-850 pt-1.5">
                                  <span>20% Locked Escrow Advance (Due Now):</span>
                                  <span className="font-mono text-amber-400">{pData.advance}</span>
                                </div>
                                <div className="flex justify-between text-slate-400 text-[8px]">
                                  <span>80% COD Balance (Due on Completion):</span>
                                  <span className="font-mono">
                                    {pData.type === 'custom' ? 'TBD' : '₹' + (parseInt(pData.price.replace('₹', '').replace(',', '').replace(' / Plate', '').trim()) - parseInt(pData.advance.replace('₹', '').replace(',', '').replace(' Base Deposit', '').trim())).toLocaleString('en-IN')}
                                  </span>
                                </div>
                                <div className="bg-slate-950 p-1.5 rounded text-[7px] text-slate-500 font-mono leading-tight mt-1">
                                  🛡️ Secured via Giggl Escrow Protection. The 20% advance is safely held in trust. It is only released to the vendor upon your final digital completion signature or service handshake.
                                </div>
                              </div>
                            );
                          })()}

                        </div>

                        {/* Submit Action Block */}
                        <div className="p-3 border-t border-slate-900 bg-slate-900/60 sticky bottom-0 z-20">
                          {bookingSuccess ? (
                            <div className="space-y-2 text-center py-2 animate-fadeIn">
                              <div className="w-8 h-8 bg-emerald-500/15 border border-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">✓</div>
                              <h5 className="text-[11px] font-bold text-slate-100 uppercase">Handshake Successful!</h5>
                              <p className="text-[9px] text-slate-400 leading-normal max-w-[200px] mx-auto">
                                Booking registered on Supabase ledger. Advance payment token initialized for Hashing.
                              </p>
                              <button
                                onClick={() => {
                                  setShowBookingModal(false);
                                  setBookingSuccess(false);
                                }}
                                className="bg-slate-950 border border-slate-800 text-slate-300 text-[9px] py-1 px-3 rounded-md hover:text-white"
                              >
                                Got it
                              </button>
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                const selectedPack = extended.packages.find(p => p.type === bookingPackage) || extended.packages[1];
                                onAddLog('ROUTER', `Handshake initiated. Creating contract: ${shop.business_name} @ ${bookingDate}`);
                                onAddLog('DATABASE', `INSERT INTO public.bookings (seller_id, package_type, status, appointment_date) VALUES ('${shop.id}', '${bookingPackage}', 'PENDING_ADVANCE', '${bookingDate}')`);
                                onAddLog('DATABASE', `INSERT INTO public.escrow_ledger (booking_id, advance_amount, status) VALUES (gen_random_uuid(), '${selectedPack.advance}', 'LOCKED')`);
                                setBookingSuccess(true);
                              }}
                              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-amber-500/10"
                            >
                              🤝 Confirm Handshake Booking
                            </button>
                          )}
                        </div>

                      </div>
                    )}

                  </div>
                );
              })()}
            </div>
          )}
          {screen === 'SELLER_VERIFICATION' && (
            <div className="flex-1 bg-slate-950 p-4 flex flex-col justify-between overflow-y-auto scrollbar-none">
              <div>
                {/* Header step progress */}
                <div className="flex items-center justify-between border-b border-slate-900 pb-2 mb-4">
                  <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider">
                    Seller Registry (Step {regStep} of 3)
                  </span>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3].map(st => (
                      <span 
                        key={st}
                        className={`w-1.5 h-1.5 rounded-full ${st <= regStep ? 'bg-amber-500' : 'bg-slate-800'}`}
                      ></span>
                    ))}
                  </div>
                </div>

                {/* STEP 1: BUSINESS BASICS */}
                {regStep === 1 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                      <Sliders className="w-4 h-4 text-amber-500" />
                      1. Brand & Identity
                    </h3>

                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        Business Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Madurai Super Electric Works"
                        value={regBusinessName}
                        onChange={(e) => setRegBusinessName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        Owner Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Ramakrishnan"
                        value={regOwnerName}
                        onChange={(e) => setRegOwnerName(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. +91 94452 11029"
                        value={regPhone}
                        onChange={(e) => setRegPhone(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                          District Anchor
                        </label>
                        <select
                          value={regDistrict}
                          onChange={(e) => setRegDistrict(e.target.value as District)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-[11px] text-slate-100 focus:outline-none focus:border-amber-500"
                        >
                          {tnDistricts.map(dst => (
                            <option key={dst} value={dst}>{dst}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                          Category
                        </label>
                        <select
                          value={regCategory}
                          onChange={(e) => setRegCategory(e.target.value as ServiceCategory)}
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-[10px] text-slate-100 focus:outline-none focus:border-amber-500"
                        >
                          {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: BRANDING ASSETS */}
                {regStep === 2 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                      <Store className="w-4 h-4 text-amber-500" />
                      2. Visual Assets & Portfolio
                    </h3>

                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        Brand Logo
                      </label>
                      <div className="flex items-center gap-3 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                        <img 
                          src={regLogo} 
                          alt="logo placeholder" 
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            onAddLog('INFO', 'Generated local mock shop logo');
                            setRegLogo('https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=150');
                          }}
                          className="flex items-center gap-1 text-[10px] text-amber-500 border border-amber-500/20 px-2 py-1 rounded bg-amber-500/5 font-semibold hover:bg-amber-500/10 transition-colors"
                        >
                          <Upload className="w-3 h-3" />
                          Change Asset
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        Cover Banner
                      </label>
                      <div className="flex items-center gap-3 bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                        <img 
                          src={regBanner} 
                          alt="banner placeholder" 
                          referrerPolicy="no-referrer"
                          className="w-16 h-10 rounded object-cover"
                        />
                        <button 
                          type="button"
                          onClick={() => {
                            onAddLog('INFO', 'Generated local mock shop cover banner');
                            setRegBanner('https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600');
                          }}
                          className="flex items-center gap-1 text-[10px] text-amber-500 border border-amber-500/20 px-2 py-1 rounded bg-amber-500/5 font-semibold hover:bg-amber-500/10 transition-colors"
                        >
                          <Upload className="w-3 h-3" />
                          Change Asset
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        Shop Description
                      </label>
                      <textarea
                        value={regDescription}
                        onChange={(e) => setRegDescription(e.target.value)}
                        placeholder="Write service details, specialization, and localized experience..."
                        rows={3}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>
                )}

                {/* STEP 3: DOCUMENT EVIDENCE & SUBMIT */}
                {regStep === 3 && (
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-slate-200 uppercase tracking-wide mb-1 flex items-center gap-1.5">
                      <FileCheck className="w-4 h-4 text-amber-500" />
                      3. KYC & Document Verification
                    </h3>

                    <div className="p-2.5 bg-amber-500/5 border border-amber-500/10 rounded-xl text-[10px] text-amber-400 flex items-start gap-1.5">
                      <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <p className="leading-relaxed">
                        These documents are encrypted and locked within a private database. Only approved Giggl administrators can view credentials.
                      </p>
                    </div>

                    {/* Aadhaar File Upload */}
                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        Aadhaar ID Proof (Required) *
                      </label>
                      {regAadhaar ? (
                        <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-emerald-500/20">
                          <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                            {regAadhaar}
                          </span>
                          <button 
                            onClick={() => {
                              onAddLog('INFO', 'Deleted Aadhaar document draft file');
                              setRegAadhaar('');
                            }}
                            className="text-slate-500 hover:text-red-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            onAddLog('INFO', 'Uploaded file: aadhaar_proof_scanned.pdf');
                            setRegAadhaar('aadhaar_proof_scanned.pdf');
                          }}
                          className="w-full border-2 border-dashed border-slate-800 hover:border-amber-500 py-3 rounded-lg bg-slate-900 flex flex-col items-center justify-center cursor-pointer"
                        >
                          <Upload className="w-4 h-4 text-slate-500 mb-1" />
                          <span className="text-[10px] font-semibold text-slate-400">Attach Aadhaar (PDF / JPEG)</span>
                        </button>
                      )}
                    </div>

                    {/* PAN File Upload */}
                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        PAN Card (Required) *
                      </label>
                      {regPan ? (
                        <div className="flex items-center justify-between bg-slate-900 p-2 rounded-lg border border-emerald-500/20">
                          <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                            {regPan}
                          </span>
                          <button 
                            onClick={() => {
                              onAddLog('INFO', 'Deleted PAN document draft file');
                              setRegPan('');
                            }}
                            className="text-slate-500 hover:text-red-400"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => {
                            onAddLog('INFO', 'Uploaded file: pan_card_scanned.pdf');
                            setRegPan('pan_card_scanned.pdf');
                          }}
                          className="w-full border-2 border-dashed border-slate-800 hover:border-amber-500 py-3 rounded-lg bg-slate-900 flex flex-col items-center justify-center cursor-pointer"
                        >
                          <Upload className="w-4 h-4 text-slate-500 mb-1" />
                          <span className="text-[10px] font-semibold text-slate-400">Attach PAN Card (PDF / JPEG)</span>
                        </button>
                      )}
                    </div>

                    {/* GST optional */}
                    <div>
                      <label className="block text-[9px] text-slate-400 uppercase tracking-wider font-mono mb-1">
                        GST Number (Optional)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 33AAAAA1111A1Z1"
                        value={regGst}
                        onChange={(e) => setRegGst(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-mono"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Navigation Button Footer */}
              <div className="flex gap-2 border-t border-slate-900 pt-3 mt-4">
                {regStep > 1 && (
                  <button
                    onClick={() => setRegStep(prev => prev - 1)}
                    className="flex-1 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs py-2 rounded-lg"
                  >
                    Back Step
                  </button>
                )}

                {regStep < 3 ? (
                  <button
                    onClick={() => {
                      if (regStep === 1 && (!regBusinessName || !regOwnerName || !regPhone)) {
                        alert('Please fill out all mandatory identity fields');
                        return;
                      }
                      setRegStep(prev => prev + 1);
                    }}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-amber-500 font-bold text-xs py-2 rounded-lg flex items-center justify-center gap-1"
                  >
                    <span>Next Step</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={handleRegisterSubmit}
                    className="flex-1 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs py-2 rounded-lg shadow-md shadow-amber-500/10"
                  >
                    Submit Application
                  </button>
                )}
              </div>
            </div>
          )}

          {/* 8. SELLER DASHBOARD - PENDING EVALUATION STATE */}
          {screen === 'SELLER_DASHBOARD_PENDING' && (
            <div className="flex-1 bg-slate-950 p-6 flex flex-col justify-between">
              <div>
                <div className="text-center mt-6">
                  <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                    <AlertCircle className="w-8 h-8 text-amber-500" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-200 uppercase tracking-wide">
                    Application Under Appraisal
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                    Thank you for submitting your verification details to Giggl. Our operations team is currently validating your proof documents.
                  </p>
                </div>

                <div className="mt-8 space-y-3 bg-slate-900 p-4 rounded-xl border border-slate-800 text-xs">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-500 font-mono uppercase text-[10px]">Queue Position</span>
                    <span className="text-amber-400 font-bold">#14 (Pending Review)</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <span className="text-slate-500 font-mono uppercase text-[10px]">Avg Audit Speed</span>
                    <span className="text-slate-300">2-4 Hours</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 font-mono uppercase text-[10px]">Security Lock</span>
                    <span className="text-emerald-400 font-mono">ENCRYPTED</span>
                  </div>
                </div>

                {/* Trigger Logout inside pending */}
                <button
                  onClick={() => {
                    setCurrentEmail('');
                    setCurrentUserRole(null);
                    navigateTo('ENTRY');
                  }}
                  className="w-full mt-6 bg-slate-900 hover:bg-slate-850 border border-slate-800 py-2 rounded-lg text-xs font-semibold text-slate-400 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Exit Waiting Room
                </button>
              </div>

              <div className="text-center text-[10px] text-slate-600 bg-slate-900/40 p-2 rounded border border-slate-900">
                💡 <strong className="text-amber-500">Demo Tip:</strong> Sign in as <strong className="text-slate-300">sivachalam59@gmail.com</strong> to approve this application!
              </div>
            </div>
          )}

          {/* Booking Wizard View (Module 7) */}
          {screen === 'BOOKING_WIZARD' && (
            <BookingWizard
              shopId={selectedShopId}
              packageData={bookingWizardPackage}
              customerEmail={currentEmail || 'sivachalam59@gmail.com'}
              onAddLog={onAddLog}
              onNavigate={navigateTo}
              sellers={sellers}
            />
          )}

          {/* Customer Booking Ledger (Module 7) */}
          {screen === 'CUSTOMER_DASHBOARD' && (
            <CustomerDashboard
              customerEmail={currentEmail || 'sivachalam59@gmail.com'}
              onAddLog={onAddLog}
              onNavigate={navigateTo}
            />
          )}

          {/* 9. SELLER DASHBOARD - APPROVED STATE (PHASE 2 BOUNDARY PLACEHOLDER) */}
          {screen === 'SELLER_DASHBOARD_APPROVED' && (() => {
            const activeSellerRecord = sellers.find(s => s.email.toLowerCase() === (currentEmail || 'info@chennaibass.com').toLowerCase());
            const activeSellerId = activeSellerRecord ? activeSellerRecord.id : 'sel_1';
            return (
              <SellerDashboard
                sellerId={activeSellerId}
                sellerEmail={currentEmail || 'info@chennaibass.com'}
                onAddLog={onAddLog}
                onNavigate={navigateTo}
                onSignOut={() => {
                  setCurrentEmail('');
                  setCurrentUserRole(null);
                  navigateTo('ENTRY');
                  onAddLog('INFO', 'Seller logged out from dashboard.');
                }}
              />
            );
          })()}

          {/* 10. ADMIN BACKOFFICE SUITE */}
          {screen === 'ADMIN_PANEL' && (
            <div className="flex-1 bg-slate-950 flex flex-col justify-between overflow-hidden">
              
              {/* Admin Head info */}
              <div className="bg-slate-900 p-3 border-b border-slate-800 flex items-center justify-between">
                <span className="text-[10px] font-bold text-amber-500 font-mono flex items-center gap-1 uppercase tracking-wider">
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                  Ops Backoffice
                </span>
                
                <button 
                  onClick={() => {
                    setCurrentEmail('');
                    setCurrentUserRole(null);
                    navigateTo('ENTRY');
                  }}
                  className="text-[9px] text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded font-bold"
                >
                  Exit Panel
                </button>
              </div>

              {/* ADMIN SUB-TABS */}
              <div className="flex bg-slate-900 border-b border-slate-800 p-0.5 text-[9px] font-mono font-bold gap-0.5">
                <button
                  onClick={() => {
                    setAdminTab('VERIFICATIONS');
                    setReviewingSeller(null);
                  }}
                  className={`flex-1 py-1.5 text-center rounded transition-all ${
                    adminTab === 'VERIFICATIONS'
                      ? 'bg-amber-500 text-slate-950 shadow-sm font-black'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  📁 Verification Queue ({sellers.filter(s => s.status === 'PENDING').length})
                </button>
                <button
                  onClick={() => {
                    setAdminTab('MODERATION');
                    setReviewingSeller(null);
                  }}
                  className={`flex-1 py-1.5 text-center rounded transition-all relative ${
                    adminTab === 'MODERATION'
                      ? 'bg-amber-500 text-slate-950 shadow-sm font-black'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  🚨 Chat Reports ({useChatStore.getState().reports.filter(r => r.status === 'PENDING').length})
                </button>
              </div>

              {/* Grid content */}
              <div className="flex-1 p-3 overflow-y-auto scrollbar-none space-y-3">
                {adminTab === 'VERIFICATIONS' ? (
                  reviewingSeller ? (
                    // AUDIT PROFILE DETAIL SUB-PAGE
                    <div className="space-y-3">
                      <button
                        onClick={() => setReviewingSeller(null)}
                        className="text-[10px] text-amber-500 font-semibold flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3 h-3" />
                        Back to Review Queue
                      </button>

                      <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-3">
                        <div className="flex items-center gap-2">
                          <img 
                            src={reviewingSeller.logo_url} 
                            alt="logo" 
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-lg object-cover"
                          />
                          <div>
                            <h4 className="text-[11px] font-bold text-slate-100 uppercase">{reviewingSeller.business_name}</h4>
                            <span className="text-[9px] text-slate-400 font-mono">ID: {reviewingSeller.id}</span>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-[10px] font-mono bg-slate-950 p-2 rounded border border-slate-900">
                          <div>
                            <span className="text-slate-500 block">OWNER</span>
                            <span className="text-slate-200">{reviewingSeller.owner_name}</span>
                          </div>
                          <div>
                            <span className="text-slate-500 block">CONTACT</span>
                            <span className="text-slate-200">{reviewingSeller.phone}</span>
                          </div>
                          <div className="mt-1">
                            <span className="text-slate-500 block">DISTRICT</span>
                            <span className="text-slate-200">{reviewingSeller.district}</span>
                          </div>
                          <div className="mt-1">
                            <span className="text-slate-500 block">CATEGORY</span>
                            <span className="text-slate-200 truncate block">{reviewingSeller.category}</span>
                          </div>
                        </div>

                        {/* DOCUMENT VERIFICATION SCREEN SHOT */}
                        <div className="space-y-2 border-t border-slate-800 pt-2">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                            Evidence Attachments:
                          </span>
                          
                          <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-300">Aadhaar File Check</span>
                            <span className="text-amber-400 font-bold bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20 text-[9px]">
                              {reviewingSeller.aadhaar_url}
                            </span>
                          </div>

                          <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-300">PAN Card File Check</span>
                            <span className="text-amber-400 font-bold bg-amber-500/10 px-1.5 py-0.2 rounded border border-amber-500/20 text-[9px]">
                              {reviewingSeller.pan_url}
                            </span>
                          </div>

                          {reviewingSeller.gst_number && (
                            <div className="bg-slate-950 p-2.5 rounded border border-slate-800 flex items-center justify-between text-xs font-mono">
                              <span className="text-slate-300">GST Registration</span>
                              <span className="text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.2 rounded border border-emerald-500/20 text-[9px]">
                                {reviewingSeller.gst_number}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Action trigger inputs */}
                        <div className="space-y-2 border-t border-slate-800 pt-2">
                          <label className="block text-[9px] text-slate-400 uppercase font-mono">
                            Administrative Notes (Required for Reject/Correction):
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Please upload clear copy of Aadhaar..."
                            value={adminNotesText}
                            onChange={(e) => setAdminNotesText(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                          />

                          <div className="grid grid-cols-3 gap-1 pt-1.5">
                            <button
                              onClick={() => executeAdminAction(reviewingSeller.id, 'APPROVE')}
                              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[10px] py-2 rounded"
                            >
                              Approve
                            </button>
                            
                            <button
                              onClick={() => executeAdminAction(reviewingSeller.id, 'REQUEST_CHANGES')}
                              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-[10px] py-2 rounded"
                            >
                              Changes
                            </button>

                            <button
                              onClick={() => executeAdminAction(reviewingSeller.id, 'REJECT')}
                              className="bg-red-500 hover:bg-red-400 text-slate-950 font-bold text-[10px] py-2 rounded"
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    // QUEUE SUMMARY LIST
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">
                        Evaluation Registry List ({sellers.length})
                      </h4>

                      {sellers.map((sel) => (
                        <div 
                          key={sel.id} 
                          className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col justify-between gap-2"
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex items-center gap-2">
                              <img 
                                src={sel.logo_url} 
                                alt="logo" 
                                className="w-6 h-6 rounded-md object-cover"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <h5 className="text-[11px] font-bold text-slate-200 uppercase leading-tight">
                                  {sel.business_name}
                                </h5>
                                <span className="text-[9px] text-slate-500 font-mono">
                                  {sel.email}
                                </span>
                              </div>
                            </div>

                            <span className={`text-[8px] font-bold px-1.5 rounded-full uppercase tracking-wider ${
                              sel.status === 'APPROVED' 
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                                : sel.status === 'PENDING'
                                  ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                                  : 'bg-red-500/10 text-red-400 border border-red-500/20'
                            }`}>
                              {sel.status}
                            </span>
                          </div>

                          <div className="flex justify-between items-center text-[10px] border-t border-slate-800/80 pt-2">
                            <span className="text-slate-400 font-sans">
                              {sel.category} • {sel.district}
                            </span>
                            
                            <button
                              onClick={() => {
                                onAddLog('INFO', `Admin audit open for: ${sel.business_name}`);
                                setReviewingSeller(sel);
                              }}
                              className="text-amber-500 hover:text-amber-400 font-bold flex items-center gap-0.5"
                            >
                              Audit File
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )
                ) : (
                  // ADMIN CHAT MODERATION TAB
                  <div className="space-y-3">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono flex items-center gap-1">
                        <ShieldAlert className="w-4 h-4 text-rose-500 animate-pulse" />
                        Cultural Safety Reports
                      </h4>
                      <span className="text-[9px] font-mono bg-rose-500/10 text-rose-400 border border-rose-500/20 px-1.5 py-0.5 rounded">
                        SECURE LOGS
                      </span>
                    </div>

                    {useChatStore.getState().reports.length > 0 ? (
                      useChatStore.getState().reports.map((rep) => {
                        const linkedConv = rep.conversation_id 
                          ? useChatStore.getState().conversations.find(c => c.id === rep.conversation_id)
                          : null;
                        const bId = linkedConv?.booking_id;

                        return (
                          <div
                            key={rep.id}
                            className="bg-slate-900 border border-slate-800 rounded-xl p-3 flex flex-col gap-2 font-sans"
                          >
                            <div className="flex justify-between items-start">
                              <span className="text-[8px] font-mono text-rose-400 bg-rose-500/10 border border-rose-500/20 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                {rep.status} Report
                              </span>
                              <span className="text-[8px] font-mono text-slate-500">
                                {new Date(rep.created_at).toLocaleString()}
                              </span>
                            </div>

                            <div className="text-[10px] space-y-1 bg-slate-950 p-2.5 rounded border border-slate-850/50">
                              <p className="text-slate-400">
                                👤 <strong>Reporter:</strong> <span className="text-slate-200">{rep.reporter_email} ({rep.reporter_role})</span>
                              </p>
                              <p className="text-slate-400">
                                🚫 <strong>Reported User:</strong> <span className="text-slate-200">{rep.reported_email}</span>
                              </p>
                              <p className="text-slate-400">
                                💬 <strong>Linked Room ID:</strong> <span className="text-amber-500 font-mono text-[9px]">{rep.conversation_id}</span>
                              </p>
                              {bId && (
                                <p className="text-slate-400">
                                  📦 <strong>Booking ID:</strong> <span className="text-teal-400 font-mono text-[9px]">{bId}</span>
                                </p>
                              )}
                              <p className="text-rose-300 mt-2 italic border-t border-slate-900 pt-1.5">
                                "Reason: {rep.reason}"
                              </p>
                            </div>

                            {rep.status === 'PENDING' && (
                              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-850">
                                <button
                                  onClick={() => {
                                    useChatStore.getState().resolveReport(rep.id, onAddLog);
                                    onAddLog('ADMIN', `Admin dismissed safety report ${rep.id} for ${rep.reported_email}.`);
                                  }}
                                  className="bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-400 hover:text-slate-200 font-bold text-[9px] py-1.5 rounded uppercase tracking-wider font-mono transition-colors"
                                >
                                  Dismiss Report
                                </button>
                                <button
                                  onClick={() => {
                                    if (rep.conversation_id) {
                                      useChatStore.getState().toggleBlockConversation(rep.conversation_id, rep.reporter_role === 'CUSTOMER' ? 'SELLER' : 'CUSTOMER');
                                    }
                                    useChatStore.getState().resolveReport(rep.id, onAddLog);
                                    onAddLog('ADMIN', `Admin enforced Mute/Block action on ${rep.reported_email}.`);
                                  }}
                                  className="bg-red-500/15 hover:bg-red-500 text-red-400 hover:text-slate-950 border border-red-500/30 font-bold text-[9px] py-1.5 rounded uppercase tracking-wider font-mono transition-colors"
                                >
                                  Enforce Ban
                                </button>
                              </div>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-10 bg-slate-900/30 rounded-2xl border border-slate-900 space-y-2 font-sans">
                        <CheckCircle className="w-8 h-8 text-slate-700 mx-auto" />
                        <p className="text-xs font-bold text-slate-400 font-sans">0 Active safety reports</p>
                        <p className="text-[10px] text-slate-600 max-w-[190px] mx-auto leading-normal">
                          All communications conform to Giggl's Tamil Nadu cultural code of conduct.
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="p-2.5 bg-slate-900/60 border-t border-slate-800 text-[10px] text-slate-400 text-center">
                Review queue synced with Supabase Realtime API
              </div>
            </div>
          )}

          {/* DYNAMIC SHIELD ICON FLOATER */}
          <div className="absolute bottom-4 right-4 z-40 bg-slate-900/90 backdrop-blur border border-slate-800 rounded-full p-2 text-amber-500 shadow-md">
            <Sparkles className="w-4 h-4 animate-spin" />
          </div>
        </div>

        {/* Home Indicator bar */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-28 h-1 bg-slate-400 rounded-full z-40"></div>
      </div>
    </div>
  );
};
