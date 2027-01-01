"use client";

import React, { useState, useEffect, useRef } from "react";
import { X, Sparkles, Calendar, CheckCircle2, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CustomizeItineraryModalProps {
  isOpen: boolean;
  onClose: () => void;
  destinationName?: string;
}

export default function CustomizeItineraryModal({
  isOpen,
  onClose,
  destinationName = "",
}: CustomizeItineraryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [destination, setDestination] = useState(destinationName);
  const [travelDate, setTravelDate] = useState("");
  const [travellers, setTravellers] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState("");
  const [agreed, setAgreed] = useState(true);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const dateInputRef = useRef<HTMLInputElement>(null);

  // Safely open the date picker across browsers
  const openDatePicker = () => {
    if (dateInputRef.current) {
      if (typeof dateInputRef.current.showPicker === "function") {
        try {
          dateInputRef.current.showPicker();
          return;
        } catch {
          // Fall through to focus
        }
      }
      dateInputRef.current.focus();
    }
  };

  const handleClose = () => {
    if (isSuccess) {
      setName("");
      setPhone("");
      setTravelDate("");
      setTravellers("");
      setBudget("");
      setDetails("");
      setIsSuccess(false);
    }
    setErrorMsg("");
    onClose();
  };

  // Sync destination and default blurb when opened or when destination changes
  useEffect(() => {
    if (isOpen) {
      const activeDest = destinationName || "Travel";
      setDestination(activeDest);
      setDetails(`I'm interested in the "${activeDest}" package.`);
      setIsSuccess(false);
      setErrorMsg("");
    }
  }, [isOpen, destinationName]);

  // Handle escape key and lock body scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, handleClose]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!agreed) {
      setErrorMsg("Please agree to be contacted to proceed.");
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          destination,
          travelDate,
          travellers,
          budget,
          message: details,
          agreeContact: agreed,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit request.");
      }

      setIsSuccess(true);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative w-full max-w-2xl max-h-[92vh] flex flex-col bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-gray-100 my-auto"
            role="dialog"
            aria-modal="true"
          >
            {/* Top Blue Banner */}
            <div className="bg-[#10378E] text-white px-6 py-5 sm:px-8 sm:py-6 relative flex-shrink-0">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#F4A300]" />
                  <span className="text-[#F4A300] font-bold text-xs uppercase tracking-wider">
                    PERSONALIZED TRAVEL • {destination ? destination.toUpperCase() : "CUSTOM ITINERARY"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close dialog"
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-3 space-y-1">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                  Not A Booking Vendor.
                </h2>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F4A300] tracking-tight leading-tight">
                  A Structured Travel Partner.
                </h3>
              </div>

              <p className="text-blue-100/90 text-xs sm:text-sm leading-relaxed mt-2.5 max-w-xl">
                We don&apos;t bulk book. Every itinerary is crafted personally for you — built on
                clarity, execution discipline, and long-term trust.{" "}
                <strong className="text-white font-bold">Your trip, your way.</strong>
              </p>
            </div>

            {/* Form or Success State */}
            {isSuccess ? (
              <div className="p-8 sm:p-10 text-center space-y-4 overflow-y-auto">
                <div className="w-16 h-16 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h4 className="text-2xl font-bold text-[#0B1736]">
                  Itinerary Request Received!
                </h4>
                <p className="text-gray-600 max-w-md mx-auto text-sm leading-relaxed">
                  Thank you, <span className="font-semibold text-gray-900">{name}</span>! Our travel specialist will curate your personalized{" "}
                  <span className="font-semibold text-[#10378E]">{destination}</span> itinerary and reach out via WhatsApp/Phone shortly.
                </p>
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full sm:w-auto px-6 py-2.5 bg-[#10378E] hover:bg-[#0c2b70] text-white font-semibold text-sm rounded transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                  <a
                    href={`https://wa.me/message/TN5MBPRUZIHNC1?text=Hi%20ToeTripper%2C%20I%20just%20requested%20an%20itinerary%20for%20${encodeURIComponent(destination)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-6 py-2.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold text-sm rounded transition-colors inline-flex items-center justify-center cursor-pointer"
                  >
                    Chat on WhatsApp Now
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4 overflow-y-auto">
                {errorMsg && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded">
                    {errorMsg}
                  </div>
                )}

                {/* Row 1: Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custom-name"
                      className="block text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-1.5 cursor-pointer"
                    >
                      YOUR NAME *
                    </label>
                    <input
                      id="custom-name"
                      type="text"
                      required
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-gray-900 border border-gray-300 rounded focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] outline-none transition placeholder:text-gray-400 bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="custom-phone"
                      className="block text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-1.5 cursor-pointer"
                    >
                      PHONE / WHATSAPP *
                    </label>
                    <input
                      id="custom-phone"
                      type="tel"
                      required
                      placeholder="e.g. +91 98866 89001"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-gray-900 border border-gray-300 rounded focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] outline-none transition placeholder:text-gray-400 bg-white"
                    />
                  </div>
                </div>

                {/* Row 2: Destination & Travel Date */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custom-destination"
                      className="block text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-1.5 cursor-pointer"
                    >
                      DESTINATION *
                    </label>
                    <input
                      id="custom-destination"
                      type="text"
                      required
                      placeholder="e.g. Iceland"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-gray-900 border border-gray-300 rounded focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] outline-none transition placeholder:text-gray-400 bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="custom-travel-date"
                      className="block text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-1.5 cursor-pointer"
                    >
                      TRAVEL DATE *
                    </label>
                    <div
                      className="relative cursor-pointer"
                      onClick={openDatePicker}
                    >
                      <input
                        id="custom-travel-date"
                        ref={dateInputRef}
                        type="date"
                        required
                        min={new Date().toISOString().split("T")[0]}
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        onClick={(e) => {
                          e.stopPropagation();
                          openDatePicker();
                        }}
                        className="w-full px-3.5 py-2.5 pr-10 text-sm text-gray-900 border border-gray-300 rounded focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] outline-none transition bg-white cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:inset-0 [&::-webkit-calendar-picker-indicator]:w-full [&::-webkit-calendar-picker-indicator]:h-full"
                      />
                      <button
                        type="button"
                        tabIndex={-1}
                        aria-label="Open calendar"
                        onClick={(e) => {
                          e.stopPropagation();
                          openDatePicker();
                        }}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[#10378E] transition-colors p-1 cursor-pointer flex items-center justify-center"
                      >
                        <Calendar className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Row 3: Travellers & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="custom-travellers"
                      className="block text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-1.5 cursor-pointer"
                    >
                      TRAVELLERS *
                    </label>
                    <input
                      id="custom-travellers"
                      type="text"
                      required
                      placeholder="e.g. 2 travellers, 15 delegates"
                      value={travellers}
                      onChange={(e) => setTravellers(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-gray-900 border border-gray-300 rounded focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] outline-none transition placeholder:text-gray-400 bg-white"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="custom-budget"
                      className="block text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-1.5 cursor-pointer"
                    >
                      BUDGET PER PERSON
                    </label>
                    <input
                      id="custom-budget"
                      type="text"
                      placeholder="e.g. ₹50,000 / $1,000"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-gray-900 border border-gray-300 rounded focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] outline-none transition placeholder:text-gray-400 bg-white"
                    />
                  </div>
                </div>

                {/* Row 4: Additional Details */}
                <div>
                  <label
                    htmlFor="custom-details"
                    className="block text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-1.5 cursor-pointer"
                  >
                    ADDITIONAL DETAILS
                  </label>
                  <textarea
                    id="custom-details"
                    rows={3}
                    placeholder="Tell us any specific requirements, preferred airlines, hotel ratings, or interests..."
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm text-gray-900 border border-gray-300 rounded focus:border-[#10378E] focus:ring-1 focus:ring-[#10378E] outline-none transition placeholder:text-gray-400 bg-white resize-none"
                  />
                </div>

                {/* Row 5: Consent Checkbox */}
                <div className="flex items-center gap-2.5 pt-1">
                  <input
                    type="checkbox"
                    id="modal-consent"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-[#10378E] focus:ring-[#10378E] cursor-pointer"
                  />
                  <label
                    htmlFor="modal-consent"
                    className="text-xs sm:text-sm font-semibold text-gray-800 select-none cursor-pointer"
                  >
                    I agree to be contacted by ToeTripper via call or WhatsApp
                  </label>
                </div>

                {/* Row 6: Action Buttons */}
                <div className="flex items-center justify-between pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#10378E] hover:bg-[#0c2b70] text-white font-bold text-sm px-6 py-2.5 sm:py-3 rounded transition-colors shadow-sm disabled:opacity-60 flex items-center gap-2 cursor-pointer"
                  >
                    {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>Craft My Itinerary</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold text-sm px-6 py-2.5 rounded transition-colors cursor-pointer"
                  >
                    Maybe Later
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
