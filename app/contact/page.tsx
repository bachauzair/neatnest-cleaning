"use client";

import { useState } from "react";
import { submitContactForm } from "../actions/submit";
import type { ContactFormData } from "../lib/types";
import { CONTACT_FAQS, BUSINESS_HOURS, SERVICE_AREAS } from "../lib/data";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [reference, setReference] = useState("");
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    consent: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
    // Clear error for this field
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError("");
    setFieldErrors({});

    const response = await submitContactForm(formData);

    if (response.success && response.reference) {
      setSuccess(true);
      setReference(response.reference);
      // Reset form but keep success state
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
        consent: false,
      });
    } else {
      if (response.errors) {
        const newErrors: Record<string, string> = {};
        response.errors.forEach((err) => {
          newErrors[err.field] = err.message;
        });
        setFieldErrors(newErrors);
      }
      if (response.message) {
        setFormError(response.message);
      }
    }
    
    setIsSubmitting(false);
  };

  return (
    <div className="bg-warm-50 min-h-screen pb-20">
      <div className="bg-teal-900 text-white py-16 md:py-24">
        <div className="container-narrow text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-white">Contact Us</h1>
          <p className="text-lg md:text-xl text-teal-100">
            Have a question or need a custom cleaning plan? Get in touch with our team.
          </p>
        </div>
      </div>

      <div className="container-narrow py-12">
        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* ─── Contact Form ──────────────────────────────────────────── */}
          <div className="lg:w-2/3">
            <div className="bg-white rounded-xl shadow-sm border border-warm-200 p-8">
              {success ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h2 className="text-2xl font-bold mb-4">Message Sent Successfully</h2>
                  <p className="text-ink-600 mb-6 max-w-md mx-auto">
                    Thank you for reaching out. We have received your message and will get back to you 
                    as soon as possible.
                  </p>
                  <div className="bg-warm-50 p-4 rounded-lg inline-block mb-8">
                    <p className="text-sm text-ink-500 mb-1">Your Reference Number</p>
                    <p className="text-xl font-mono font-bold text-teal-800">{reference}</p>
                  </div>
                  <div>
                    <button onClick={() => setSuccess(false)} className="btn btn-outline">
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
                  
                  {formError && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-lg text-sm mb-6">
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="fullName" className="form-label">Full Name *</label>
                      <input
                        type="text"
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`form-input ${fieldErrors.fullName ? "form-input-error" : ""}`}
                        disabled={isSubmitting}
                      />
                      {fieldErrors.fullName && <p className="form-error">{fieldErrors.fullName}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="form-label">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`form-input ${fieldErrors.email ? "form-input-error" : ""}`}
                        disabled={isSubmitting}
                      />
                      {fieldErrors.email && <p className="form-error">{fieldErrors.email}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="form-label">Phone Number (Optional)</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className={`form-input ${fieldErrors.phone ? "form-input-error" : ""}`}
                        placeholder="+92 300 0000000"
                        disabled={isSubmitting}
                      />
                      {fieldErrors.phone && <p className="form-error">{fieldErrors.phone}</p>}
                    </div>
                    
                    <div>
                      <label htmlFor="subject" className="form-label">Subject *</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className={`form-input ${fieldErrors.subject ? "form-input-error" : ""}`}
                        disabled={isSubmitting}
                      />
                      {fieldErrors.subject && <p className="form-error">{fieldErrors.subject}</p>}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="form-label">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      className={`form-input resize-y ${fieldErrors.message ? "form-input-error" : ""}`}
                      disabled={isSubmitting}
                    />
                    {fieldErrors.message && <p className="form-error">{fieldErrors.message}</p>}
                  </div>

                  <div>
                    <label className="flex items-start gap-3">
                      <input
                        type="checkbox"
                        name="consent"
                        checked={formData.consent}
                        onChange={handleChange}
                        className="mt-1"
                        disabled={isSubmitting}
                      />
                      <span className="text-sm text-ink-600">
                        I consent to NeatNest Cleaning using my submitted details to respond to this 
                        enquiry. (This is a demo project. Please see our <a href="/privacy" className="text-teal-700 underline">Privacy Page</a>).
                      </span>
                    </label>
                    {fieldErrors.consent && <p className="form-error">{fieldErrors.consent}</p>}
                  </div>

                  <div>
                    <button 
                      type="submit" 
                      className="btn btn-primary w-full md:w-auto min-w-[200px]"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Sending..." : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          {/* ─── Sidebar ───────────────────────────────────────────────── */}
          <div className="lg:w-1/3">
            <div className="bg-teal-50 rounded-xl p-8 border border-teal-100 mb-8">
              <h3 className="font-bold text-teal-900 mb-4">Business Hours</h3>
              <ul className="space-y-3 mb-6">
                {BUSINESS_HOURS.map((bh, i) => (
                  <li key={i} className="flex justify-between text-sm">
                    <span className="text-teal-800">{bh.day}</span>
                    <span className="font-medium text-teal-900">{bh.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-teal-800 italic">
                * Note: Hours are illustrative for this demo.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-warm-200 shadow-sm mb-8">
              <h3 className="font-bold text-ink-900 mb-4">Service Area</h3>
              <p className="text-sm text-ink-600 mb-4">
                We provide services across {SERVICE_AREAS[0].name}, including:
              </p>
              <ul className="space-y-2 mb-4">
                {SERVICE_AREAS[0].zones.slice(0, 5).map((zone, i) => (
                  <li key={i} className="text-sm text-ink-700 flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 mr-2"></span>
                    {zone}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-ink-500 italic">and surrounding areas.</p>
            </div>

            <div className="bg-white rounded-xl p-8 border border-warm-200 shadow-sm">
              <h3 className="font-bold text-ink-900 mb-6">Frequently Asked Questions</h3>
              <div className="space-y-6">
                {CONTACT_FAQS.map((faq, index) => (
                  <div key={index}>
                    <h4 className="font-semibold text-sm text-ink-800 mb-1">{faq.question}</h4>
                    <p className="text-ink-600 text-xs">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
