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
  Users, 
  FileText, 
  ChevronRight, 
  Sparkles, 
  ShieldCheck, 
  Info,
  CheckCircle2,
  XCircle,
  HelpCircle,
  AlertTriangle
} from 'lucide-react';
import { useBookingStore } from '../data/bookingStore';
import { SellerRecord } from '../types';

interface BookingWizardProps {
  shopId: string;
  packageData: any;
  customerEmail: string;
  onAddLog: (type: string, msg: string) => void;
  onNavigate: (screen: any) => void;
  sellers: SellerRecord[];
}

export default function BookingWizard({
  shopId,
  packageData,
  customerEmail,
  onAddLog,
  onNavigate,
  sellers
}: BookingWizardProps) {
  const store = useBookingStore();
  
  // Find current seller info
  const shop = sellers.find(s => s.id === shopId);
  const businessName = shop ? shop.business_name : 'Unknown Service Professional';

  // Wizard Steps state
  const [step, setStep] = useState<2 | 3 | 4 | 5 | 6>(2); // 2: Date, 3: Slot, 4: Details, 5: Summary, 6: Success

  // Form states
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('Morning Session (6 AM - 12 PM)');
  const [eventType, setEventType] = useState<string>('Wedding');
  const [venueAddress, setVenueAddress] = useState<string>('');
  const [guestCount, setGuestCount] = useState<number>(200);
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [wizardError, setWizardError] = useState<string | null>(null);

  // Time Slot Options
  const timeSlots = [
    'Morning Session (6 AM - 12 PM)',
    'Lunch Session (11 AM - 3 PM)',
    'Evening Session (4 PM - 10 PM)',
    'Full Day Event (9 AM - 6 PM)'
  ];

  // Generates 14 days from tomorrow
  const getNext14Days = () => {
    const list = [];
    const today = new Date();
    for (let i = 1; i <= 14; i++) {
      const nextDate = new Date(today);
      nextDate.setDate(today.getDate() + i);
      const yyyy = nextDate.getFullYear();
      const mm = String(nextDate.getMonth() + 1).padStart(2, '0');
      const dd = String(nextDate.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;
      
      const dayName = nextDate.toLocaleDateString('en-US', { weekday: 'short' });
      const dayNum = nextDate.getDate();
      const monthName = nextDate.toLocaleDateString('en-US', { month: 'short' });

      // Check if blocked
      const isBlocked = store.blockedDates.some(
        b => b.seller_id === shopId && b.blocked_date === dateStr
      );

      list.push({
        dateStr,
        dayName,
        dayNum,
        monthName,
        isBlocked
      });
    }
    return list;
  };

  const daysList = getNext14Days();

  // Handle Form Submission / Booking Creation
  const handleConfirmBooking = () => {
    setWizardError(null);
    onAddLog('INFO', `Validating booking slots on ${selectedDate} / ${selectedTimeSlot}...`);

    const result = store.createBooking({
      customer_id: customerEmail || 'sivachalam59@gmail.com',
      seller_id: shopId,
      business_name: businessName,
      package_name: packageData.name,
      price: packageData.price,
      advance: packageData.advance,
      event_date: selectedDate,
      event_time: selectedTimeSlot,
      event_type: eventType,
      venue: venueAddress || 'Coimbatore Grand Hall, TN',
      guest_count: guestCount,
      notes: specialNotes
    }, sellers, onAddLog);

    if (result.success) {
      setStep(6); // Success screen
    } else {
      setWizardError(result.error || 'Booking creation failed.');
    }
  };

  return (
    <div className="flex-1 bg-slate-950 flex flex-col justify-between overflow-y-auto scrollbar-none font-sans p-4">
      
      {/* HEADER BAR */}
      <div className="flex items-center gap-1.5 mb-4 border-b border-slate-900 pb-3">
        {step > 2 && step < 6 ? (
          <button 
            onClick={() => {
              setWizardError(null);
              setStep((step - 1) as any);
            }}
            className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        ) : (
          <button 
            onClick={() => onNavigate('SELLER_PROFILE')}
            className="p-1 hover:bg-slate-900 rounded-full text-slate-400 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}
        <div className="flex-1">
          <span className="text-[8px] font-mono text-amber-500 uppercase tracking-widest">{packageData.name}</span>
          <h3 className="text-xs font-bold text-slate-100 flex items-center gap-1">
            Booking Service Wizard
            <span className="text-[9px] font-mono text-slate-500">({step < 6 ? `Step ${step - 1}/4` : 'Complete'})</span>
          </h3>
        </div>
      </div>

      {/* ERROR ALERT */}
      {wizardError && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 mb-4 text-xs text-red-400 flex items-start gap-2 animate-bounce">
          <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold">Booking Validation Alert</p>
            <p className="text-[11px] leading-relaxed mt-0.5">{wizardError}</p>
          </div>
        </div>
      )}

      {/* WIZARD CONTENT SWITCHER */}
      <div className="flex-1">
        
        {/* STEP 2: CHOOSE EVENT DATE */}
        {step === 2 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="text-center">
              <Calendar className="w-8 h-8 text-amber-500 mx-auto mb-1.5" />
              <h4 className="text-sm font-bold text-slate-100">Select Event Date</h4>
              <p className="text-[10px] text-slate-400">Choose an available date in the next fortnight.</p>
            </div>

            {/* Horizontal 14-day slot cards */}
            <div className="grid grid-cols-4 gap-2">
              {daysList.map((day) => {
                const isSelected = selectedDate === day.dateStr;
                return (
                  <button
                    key={day.dateStr}
                    disabled={day.isBlocked}
                    onClick={() => {
                      setSelectedDate(day.dateStr);
                      setWizardError(null);
                      onAddLog('INFO', `Selected booking date anchor: ${day.dateStr}`);
                    }}
                    className={`p-2.5 rounded-xl border text-center transition-all flex flex-col justify-between items-center relative ${
                      day.isBlocked
                        ? 'bg-red-950/20 border-red-950 text-red-600 cursor-not-allowed opacity-50'
                        : isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-500 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <span className={`text-[8px] font-mono uppercase ${isSelected ? 'text-slate-950' : 'text-slate-500'}`}>
                      {day.monthName}
                    </span>
                    <span className="text-sm font-extrabold my-0.5 leading-none">
                      {day.dayNum}
                    </span>
                    <span className={`text-[8px] font-mono ${isSelected ? 'text-slate-950' : 'text-slate-400'}`}>
                      {day.dayName}
                    </span>

                    {day.isBlocked && (
                      <span className="absolute -bottom-1 inset-x-0 mx-auto text-[5px] bg-red-600 text-white font-mono px-1 rounded-full uppercase scale-90">
                        Blocked
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="bg-slate-900/40 p-3 rounded-xl border border-slate-900 text-[10px] text-slate-400 leading-relaxed font-sans">
              <span className="font-bold text-amber-500 block mb-0.5 font-mono uppercase tracking-wide">Tamil Nadu Muhurtham Alert:</span>
              Our calendar filters are optimized for real-time Tamil astrologic calendar integrations and local festival lockdowns. Check with the guild before booking on dry holidays.
            </div>
          </div>
        )}

        {/* STEP 3: CHOOSE TIME SLOT */}
        {step === 3 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="text-center">
              <Clock className="w-8 h-8 text-amber-500 mx-auto mb-1.5" />
              <h4 className="text-sm font-bold text-slate-100">Choose Event Session</h4>
              <p className="text-[10px] text-slate-400">Select a slot on <strong className="text-amber-400">{selectedDate}</strong>.</p>
            </div>

            <div className="space-y-2.5">
              {timeSlots.map((slot) => {
                const isSelected = selectedTimeSlot === slot;
                const isAvailable = store.isDateAvailable(shopId, selectedDate, slot);

                return (
                  <button
                    key={slot}
                    disabled={!isAvailable}
                    onClick={() => {
                      setSelectedTimeSlot(slot);
                      setWizardError(null);
                      onAddLog('INFO', `Selected slot: ${slot}`);
                    }}
                    className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between ${
                      !isAvailable
                        ? 'bg-red-950/20 border-red-950/40 text-slate-600 cursor-not-allowed'
                        : isSelected
                        ? 'bg-amber-500 border-amber-500 text-slate-950 font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <span className="text-xs block font-bold">{slot}</span>
                      <span className={`text-[9px] font-mono ${isSelected ? 'text-slate-800' : 'text-slate-500'}`}>
                        {isAvailable ? '✓ Fully Available for Lock-In' : '✕ Double Booking Collision Detected'}
                      </span>
                    </div>
                    {!isAvailable && (
                      <span className="text-[8px] bg-red-600 text-white border border-red-600 px-1.5 py-0.5 rounded font-mono uppercase">
                        Booked
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 4: ENTER EVENT DETAILS */}
        {step === 4 && (
          <div className="space-y-3.5 animate-fadeIn">
            <div className="text-center">
              <FileText className="w-8 h-8 text-amber-500 mx-auto mb-1.5" />
              <h4 className="text-sm font-bold text-slate-100">Enter Event Logistics</h4>
              <p className="text-[10px] text-slate-400">Furnish details to customize your performance.</p>
            </div>

            <div className="space-y-3 font-sans">
              {/* Event Type */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono uppercase">Event Occasion</label>
                <select
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-slate-100 p-2.5 rounded-xl focus:outline-none focus:border-amber-500 font-medium"
                >
                  <option value="Wedding">Wedding (Muhurtham & Reception)</option>
                  <option value="Engagement">Engagement Ring Ceremony</option>
                  <option value="Sangeet">Sangeet / DJ Night Party</option>
                  <option value="Temple Festival">Traditional Temple Kovil Tiruvizha</option>
                  <option value="Puberty Ceremony">Traditional Manjal Neeratu Vizha</option>
                  <option value="Corporate Event">Corporate Celebration / Concert</option>
                  <option value="Private Gathering">Private Jam / Birthday Bash</option>
                </select>
              </div>

              {/* Venue Address */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono uppercase">Physical Venue Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={venueAddress}
                    onChange={(e) => setVenueAddress(e.target.value)}
                    placeholder="e.g. Sri Meenakshi Mahal, Chennai"
                    className="w-full bg-slate-900 border border-slate-800 text-xs text-slate-100 pl-9 pr-3 py-2.5 rounded-xl focus:outline-none focus:border-amber-500 placeholder-slate-600 font-sans"
                  />
                </div>
              </div>

              {/* Guest Count */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono uppercase">
                  <span>Expected Guests</span>
                  <span className="text-amber-400 font-bold font-mono">{guestCount} heads</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-500 shrink-0" />
                  <input
                    type="range"
                    min="50"
                    max="1500"
                    step="50"
                    value={guestCount}
                    onChange={(e) => setGuestCount(parseInt(e.target.value))}
                    className="flex-1 accent-amber-500 bg-slate-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              {/* Special Notes */}
              <div className="space-y-1">
                <label className="text-[10px] text-slate-400 font-mono uppercase">Notes or Special Requirements</label>
                <textarea
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  placeholder="Mention meal specifics, photo focus, sound levels or song choice priorities..."
                  rows={3}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-slate-100 p-2.5 rounded-xl focus:outline-none focus:border-amber-500 placeholder-slate-600 font-sans resize-none leading-relaxed"
                ></textarea>
              </div>
            </div>
          </div>
        )}

        {/* STEP 5: BOOKING SUMMARY */}
        {step === 5 && (
          <div className="space-y-4 animate-fadeIn">
            <div className="text-center">
              <Sparkles className="w-8 h-8 text-amber-500 mx-auto mb-1.5" />
              <h4 className="text-sm font-bold text-slate-100">Review Booking Agreement</h4>
              <p className="text-[10px] text-slate-400">Review and verify the lock-in pricing terms.</p>
            </div>

            {/* Contract Summary Card */}
            <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-slate-900 to-amber-950/10 p-3 border-b border-slate-850">
                <span className="text-[8px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-1.5 py-0.2 rounded font-mono uppercase font-bold">
                  Escrow Contract
                </span>
                <h5 className="text-[11px] font-black text-slate-100 uppercase tracking-wide mt-1.5">
                  {businessName}
                </h5>
              </div>

              <div className="p-3 space-y-2.5 text-xs text-slate-300 font-sans">
                <div className="grid grid-cols-2 gap-2 text-[10px]">
                  <div>
                    <span className="text-slate-500 block text-[7px] font-mono uppercase">Service Guild Package</span>
                    <span className="text-slate-200 font-bold">{packageData.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[7px] font-mono uppercase">Lock-In Price Quote</span>
                    <span className="text-amber-400 font-bold">{packageData.price}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-[10px] pt-2 border-t border-slate-850">
                  <div>
                    <span className="text-slate-500 block text-[7px] font-mono uppercase">Event Occasion & Date</span>
                    <span className="text-slate-200 font-bold">{eventType} on {selectedDate}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block text-[7px] font-mono uppercase">Allocated Session</span>
                    <span className="text-slate-200 font-bold truncate block">{selectedTimeSlot}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-850 space-y-1">
                  <span className="text-slate-500 block text-[7px] font-mono uppercase">Physical Venue Venue Address</span>
                  <p className="text-[10px] text-slate-200 leading-normal">{venueAddress || 'Coimbatore Grand Hall, TN'}</p>
                </div>

                {specialNotes && (
                  <div className="pt-2 border-t border-slate-850 space-y-0.5">
                    <span className="text-slate-500 block text-[7px] font-mono uppercase">Special Instructions</span>
                    <p className="text-[9px] text-slate-400 italic leading-relaxed font-sans">"{specialNotes}"</p>
                  </div>
                )}
              </div>

              {/* Escrow Advance block */}
              <div className="bg-slate-950 p-3 border-t border-slate-850 flex items-center justify-between text-xs">
                <div>
                  <span className="text-slate-500 text-[8px] font-mono uppercase block">20% Safe-Escrow Advance</span>
                  <span className="text-amber-400 font-black font-mono text-sm">{packageData.advance}</span>
                </div>
                <div className="max-w-[140px] text-right text-slate-500 text-[8px] leading-tight">
                  Funds will be safely secured in the Giggl Escrow Ledger until the event has concluded.
                </div>
              </div>
            </div>

            {/* Security Guarantee Badge */}
            <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-850 flex items-center gap-2 text-[10px] text-slate-400 leading-normal font-sans">
              <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0" />
              <span>
                <strong className="text-slate-200 font-medium">Giggl Escrow Safe-Guarantee:</strong> Professional payment advances are protected. Sellers only receive escrow upon satisfactory delivery.
              </span>
            </div>
          </div>
        )}

        {/* STEP 6: BOOKING SUCCESS OVERLAY */}
        {step === 6 && (
          <div className="space-y-4 py-8 animate-fadeIn text-center">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/35 rounded-full flex items-center justify-center mx-auto text-emerald-400 mb-2">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <h4 className="text-base font-black text-slate-100 uppercase tracking-wide font-mono">
              Booking Contract Registered!
            </h4>
            <p className="text-[11px] text-slate-400 max-w-[240px] mx-auto leading-normal">
              Your escrow transaction has been initiated. The seller has been alerted to lock-in the date in their schedule.
            </p>

            {/* Summary details */}
            <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-900 max-w-[260px] mx-auto space-y-1.5 text-[10px] text-slate-300 font-sans text-left">
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Service:</span>
                <span className="text-slate-200 font-bold truncate max-w-[150px]">{businessName}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Package:</span>
                <span className="text-slate-200 font-bold">{packageData.name}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Session Date:</span>
                <span className="text-amber-400 font-bold">{selectedDate}</span>
              </div>
              <div className="flex justify-between font-mono">
                <span className="text-slate-500">Advance Escrow:</span>
                <span className="text-emerald-400 font-bold">{packageData.advance}</span>
              </div>
            </div>

            <button 
              onClick={() => onNavigate('CUSTOMER_DASHBOARD')}
              className="w-full max-w-[260px] py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-[10px] rounded-xl uppercase tracking-wider font-mono shadow-md transition-colors"
            >
              Go To My Bookings
            </button>
          </div>
        )}

      </div>

      {/* FOOTER BUTTONS */}
      {step < 6 && (
        <div className="border-t border-slate-900 pt-3 mt-4 flex items-center justify-between shrink-0">
          <div className="text-[9px] font-mono text-slate-500">
            {step === 2 && 'Step 1: Date Anchor'}
            {step === 3 && 'Step 2: Session Selection'}
            {step === 4 && 'Step 3: Occasion Details'}
            {step === 5 && 'Step 4: Lock-In Escrow'}
          </div>

          <div className="flex gap-2">
            {step === 2 && (
              <button
                disabled={!selectedDate}
                onClick={() => {
                  setStep(3);
                  onAddLog('INFO', `Navigated to Time Slot Selection.`);
                }}
                className={`py-1.5 px-4 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 shadow transition-all ${
                  selectedDate
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                <span>Choose Session</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}

            {step === 3 && (
              <button
                disabled={!selectedTimeSlot}
                onClick={() => {
                  setStep(4);
                  onAddLog('INFO', `Navigated to Details Form.`);
                }}
                className="bg-amber-500 text-slate-950 hover:bg-amber-400 py-1.5 px-4 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 shadow transition-all"
              >
                <span>Enter Logistics</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}

            {step === 4 && (
              <button
                disabled={!venueAddress.trim()}
                onClick={() => {
                  setStep(5);
                  onAddLog('INFO', `Navigated to Contract Summary.`);
                }}
                className={`py-1.5 px-4 font-bold text-[9px] rounded-lg uppercase tracking-wider font-mono flex items-center gap-1 shadow transition-all ${
                  venueAddress.trim()
                    ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                    : 'bg-slate-900 border border-slate-800 text-slate-600 cursor-not-allowed'
                }`}
              >
                <span>Review Terms</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}

            {step === 5 && (
              <button
                onClick={handleConfirmBooking}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-1.5 px-4 rounded-lg text-[9px] uppercase tracking-wide shadow-md transition-all font-mono"
              >
                Confirm Escrow Contract
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
