"use client";

import { useState, useEffect } from "react";
import "./contact.css";
import Header from "@/components/rebuild/layout/Header";
import Footer from "@/components/rebuild/layout/Footer";
import FaqSection from "@/components/rebuild/sections/FaqSection";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Calendar, Clock, Video, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "MICE and Events",
    destination: "",
    travelDate: "",
    groupSize: "25 - 50 delegates",
    budget: "₹1,00,000 - ₹2,50,000 per person",
    appointmentDate: "",
    appointmentTime: "10:00 AM - 12:00 PM",
    appointmentType: "Google Meet / Video Call",
    message: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const theme = params.get("theme");
    const destination = params.get("destination");
    if (theme || destination) {
      setFormData((prev) => ({
        ...prev,
        serviceType: theme ? "Experiential Holidays" : prev.serviceType,
        destination: destination || prev.destination,
        message: theme
          ? `I would like to plan a customised "${theme}" journey.`
          : prev.message,
      }));
    }
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          serviceType: "MICE and Events",
          destination: "",
          travelDate: "",
          groupSize: "25 - 50 delegates",
          budget: "₹1,00,000 - ₹2,50,000 per person",
          appointmentDate: "",
          appointmentTime: "10:00 AM - 12:00 PM",
          appointmentType: "Google Meet / Video Call",
          message: "",
        });
        setTimeout(() => setStatus("idle"), 6000);
      } else {
        throw new Error(result.error || "Failed to send message");
      }
    } catch (error: unknown) {
      const msg = error instanceof Error ? error.message : "Failed to send enquiry. Please try again.";
      setStatus("error");
      setErrorMessage(msg);
      setTimeout(() => setStatus("idle"), 6000);
    }
  };

  return (
    <div className="tt-root min-h-screen bg-white text-[#1c1c1a] antialiased">
      <Header />

      <main>
        <section className="section contact-page pt-28">
          <div className="padding-4-5rem">
            <div className="space-page-top" />
            <div className="title-block contact-title-block">
              <motion.h1
                className="hero-title contact-hero-title"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                CONTACT US
              </motion.h1>

              <motion.h5
                className="max-width-31rem contact-hero-copy text-base sm:text-xl text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.15 }}
              >
                Plan your corporate offsite, MICE event, or curated holiday with one accountable partner.
              </motion.h5>
            </div>

            <div className="space-7rem" />

            <div className="contact-hero-grid">
              <div className="contact-left-panel">
                <div className="contact-intro-block">
                  <h2 className="contact-heading font-display">Plan Your Journey or Book an Appointment</h2>
                  <p className="contact-subheading">
                    Share your requirements below and our senior travel architects will curate an end-to-end proposal within 24 business hours.
                  </p>
                </div>

                <form className="contact-form-minimal" onSubmit={handleSubmit} aria-label="Appointment and Travel Enquiry form">
                  {/* Row 1: Name & Email */}
                  <div className="contact-form-grid-2">
                    <div className="contact-field-row">
                      <label htmlFor="name">Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        required
                      />
                    </div>

                    <div className="contact-field-row">
                      <label htmlFor="email">Work / Personal Email *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        required
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Service Type */}
                  <div className="contact-form-grid-2">
                    <div className="contact-field-row">
                      <label htmlFor="phone">Phone / WhatsApp Number *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98866 89001"
                        value={formData.phone}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        required
                      />
                    </div>

                    <div className="contact-field-row">
                      <label htmlFor="serviceType">Service Type *</label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        required
                      >
                        <option value="MICE and Events">MICE & Corporate Offsite</option>
                        <option value="Corporate Travel Desk">Corporate Travel Desk</option>
                        <option value="Experiential Holidays">Curated Experiential Holiday</option>
                        <option value="VIP CXO Retreat">VIP / CXO Leadership Retreat</option>
                        <option value="Other Bespoke">Other Bespoke Requirement</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 3: Destination & Travel Dates */}
                  <div className="contact-form-grid-2">
                    <div className="contact-field-row">
                      <label htmlFor="destination">Preferred Destination *</label>
                      <input
                        id="destination"
                        name="destination"
                        type="text"
                        placeholder="e.g. Japan, Vietnam, Dubai, Goa"
                        value={formData.destination}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        required
                      />
                    </div>

                    <div className="contact-field-row">
                      <label htmlFor="travelDate">Target Travel Date / Month *</label>
                      <input
                        id="travelDate"
                        name="travelDate"
                        type="text"
                        placeholder="e.g. Dec 2026 or Q1 2027"
                        value={formData.travelDate}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                        required
                      />
                    </div>
                  </div>

                  {/* Row 4: Group Size & Budget Range */}
                  <div className="contact-form-grid-2">
                    <div className="contact-field-row">
                      <label htmlFor="groupSize">Group Size / Headcount *</label>
                      <select
                        id="groupSize"
                        name="groupSize"
                        value={formData.groupSize}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                      >
                        <option value="1 - 10 delegates">1 - 10 Delegates / VIP</option>
                        <option value="10 - 25 delegates">10 - 25 Delegates</option>
                        <option value="25 - 50 delegates">25 - 50 Delegates</option>
                        <option value="50 - 100 delegates">50 - 100 Delegates</option>
                        <option value="100 - 250 delegates">100 - 250 Delegates</option>
                        <option value="250+ delegates">250+ Delegates (Large MICE)</option>
                        <option value="Individual / Couple">Individual / Family Trip</option>
                      </select>
                    </div>

                    <div className="contact-field-row">
                      <label htmlFor="budget">Indicative Budget per Person</label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                      >
                        <option value="Starting from ₹50,000">Starting from ₹50,000 / person</option>
                        <option value="₹50,000 - ₹1,00,000 per person">₹50,000 - ₹1,00,000 / person</option>
                        <option value="₹1,00,000 - ₹2,50,000 per person">₹1,00,000 - ₹2,50,000 / person</option>
                        <option value="₹2,50,000+ per person">₹2,50,000+ / person (Luxury / CXO)</option>
                        <option value="Flexible / Needs Consultation">Flexible / Needs Consultation</option>
                      </select>
                    </div>
                  </div>

                  {/* Book an Appointment Card with Date & Time Picker */}
                  <div className="contact-appointment-card">
                    <div className="contact-appointment-title">
                      <Calendar className="w-4 h-4 text-[#193B9D]" />
                      <span>Book an Appointment / Consultation Call</span>
                    </div>

                    <div className="contact-form-grid-2">
                      <div className="contact-field-row">
                        <label htmlFor="appointmentDate">Preferred Meeting Date</label>
                        <input
                          id="appointmentDate"
                          name="appointmentDate"
                          type="date"
                          value={formData.appointmentDate}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                        />
                      </div>

                      <div className="contact-field-row">
                        <label htmlFor="appointmentTime">Preferred Time Slot</label>
                        <select
                          id="appointmentTime"
                          name="appointmentTime"
                          value={formData.appointmentTime}
                          onChange={handleChange}
                          disabled={status === "submitting"}
                        >
                          <option value="10:00 AM - 12:00 PM">Morning: 10:00 AM - 12:00 PM</option>
                          <option value="02:00 PM - 04:00 PM">Afternoon: 02:00 PM - 04:00 PM</option>
                          <option value="04:00 PM - 06:00 PM">Evening: 04:00 PM - 06:00 PM</option>
                          <option value="After 06:00 PM">Late Evening: After 06:00 PM</option>
                        </select>
                      </div>
                    </div>

                    <div className="contact-field-row">
                      <label htmlFor="appointmentType">Meeting Format</label>
                      <select
                        id="appointmentType"
                        name="appointmentType"
                        value={formData.appointmentType}
                        onChange={handleChange}
                        disabled={status === "submitting"}
                      >
                        <option value="Google Meet / Video Call">Virtual Video Call (Google Meet / Zoom)</option>
                        <option value="Phone Consultation">Phone Call Consultation</option>
                        <option value="In-Person Mumbai Office">In-Person at Mumbai Office (Dhobitalao)</option>
                      </select>
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="contact-field-row">
                    <label htmlFor="message">Specific Objectives / Notes</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      placeholder="Tell us about special hotel requirements, flight origins, conference needs, or dietary preferences..."
                      value={formData.message}
                      onChange={handleChange}
                      disabled={status === "submitting"}
                    />
                  </div>

                  <button
                    type="submit"
                    className="contact-submit-btn inline-flex items-center gap-2"
                    disabled={status === "submitting"}
                  >
                    <span>{status === "submitting" ? "Sending Request..." : "Request Proposal & Book"}</span>
                  </button>

                  {status === "success" && (
                    <div className="flex items-center gap-2 p-3.5 rounded-xl bg-emerald-50 text-emerald-800 text-sm font-semibold border border-emerald-200 mt-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                      <span>Thank you! Your enquiry has been received. Our senior travel desk will contact you shortly.</span>
                    </div>
                  )}

                  {status === "error" && (
                    <p style={{ color: "#ef4444", marginTop: "1rem", fontWeight: 500 }}>
                      ✗ {errorMessage}
                    </p>
                  )}
                </form>

                {/* Unified Contact Details with Tap-to-Call & Single Primary Email */}
                <div className="contact-info-grid" aria-label="Contact details">
                  <article className="contact-info-card">
                    <Phone size={20} strokeWidth={1.8} className="text-[#193B9D]" />
                    <h3>Phone Number</h3>
                    <p>
                      <a
                        href="tel:+919886689001"
                        className="hover:text-[#193B9D] hover:underline font-semibold text-[#111111]"
                      >
                        +91 98866 89001
                      </a>
                    </p>
                    <span className="text-[11px] text-[#5a6474]">Tap-to-call · Mon-Sat 9:30 AM - 7:00 PM</span>
                  </article>

                  <article className="contact-info-card">
                    <Mail size={20} strokeWidth={1.8} className="text-[#193B9D]" />
                    <h3>Primary Email</h3>
                    <p>
                      <a
                        href="mailto:nikita@toetripper.com"
                        className="hover:text-[#193B9D] hover:underline font-semibold text-[#111111]"
                      >
                        nikita@toetripper.com
                      </a>
                    </p>
                    <span className="text-[11px] text-[#5a6474]">Corporate & Holiday Desks</span>
                  </article>

                  <article className="contact-info-card contact-info-card-full">
                    <MapPin size={20} strokeWidth={1.8} className="text-[#193B9D]" />
                    <h3>Head Office Address</h3>
                    <p>
                      1/3, Wellington Street, 1St Floor,<br />
                      R.No.6, Mehta House,<br />
                      Dhobitalao, Mumbai 400002, India
                    </p>
                  </article>
                </div>
              </div>

              <div className="contact-right-panel relative">
                <img
                  src="/images/explore2.jpg"
                  alt="Toe Tripper team consultation and travel planning session"
                  className="contact-side-image rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="contact-findus-section">
              <div className="office-block">
                <h5 className="office-kicker uppercase font-bold text-xs">Find Your Way</h5>
                <h2 className="office-heading font-display font-bold">Find Our Mumbai Office</h2>
                <p className="office-copy">
                  Visit us at Mehta House, Dhobitalao, Mumbai. Meet our travel architects in person for an espresso and a structured walkthrough of your next offsite or dream vacation.
                </p>
              </div>

              <div className="contact-map-wrap shadow-lg">
                <iframe
                  title="Toe Tripper Office Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7547.446529975757!2d72.81747652046647!3d18.94363944656837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce1fea5b705b%3A0x92ba0dd9f1d3e98d!2sMehta%20House!5e0!3m2!1sen!2sus!4v1781607849111!5m2!1sen!2sus"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* Corporate & Travel FAQ Section */}
        <section className="bg-white border-t border-[#e2e8f0]">
          <FaqSection />
        </section>
      </main>

      <Footer />
    </div>
  );
}
