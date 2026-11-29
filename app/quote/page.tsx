"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { submitQuoteForm } from "../actions/submit";
import type { QuoteFormData } from "../lib/types";
import { SERVICES, PACKAGES, SERVICE_AREAS, TIME_WINDOWS } from "../lib/data";
import Link from "next/link";

function QuoteFormInner() {
  const searchParams = useSearchParams();
  const defaultService = searchParams.get("service") ?? searchParams.get("package") ?? "";
  
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [reference, setReference] = useState("");
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [formData, setFormData] = useState<QuoteFormData>({
    service: defaultService as QuoteFormData["service"],
    propertyType: "apartment",
    floorArea: 1000,
    bedrooms: 2,
    bathrooms: 1,
    frequency: "one-time",
    extras: {
      insideFridge: false,
      insideOven: false,
      interiorWindows: false,
      balconyCleaning: false,
    },
    serviceArea: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
    fullName: "",
    email: "",
    phone: "",
    contactMethod: "email",
    consent: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      if (name.startsWith("extra_")) {
        const extraName = name.replace("extra_", "");
        setFormData(prev => ({
          ...prev,
          extras: {
            ...prev.extras,
            [extraName]: checked
          }
        }));
      } else {
        setFormData(prev => ({ ...prev, [name]: checked }));
      }
    } else if (type === "number") {
      setFormData(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }

    if (fieldErrors[name]) {
      setFieldErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const validateStep = (currentStep: number) => {
    const errors: Record<string, string> = {};
    let isValid = true;

    if (currentStep === 1) {
      if (!formData.service) { errors.service = "Please select a service"; isValid = false; }
      if (!formData.propertyType) { errors.propertyType = "Please select a property type"; isValid = false; }
      if (formData.floorArea < 100) { errors.floorArea = "Invalid floor area"; isValid = false; }
    } else if (currentStep === 2) {
      if (!formData.serviceArea) { errors.serviceArea = "Please select a service area"; isValid = false; }
      if (!formData.preferredDate) { errors.preferredDate = "Please select a date"; isValid = false; }
      if (!formData.preferredTime) { errors.preferredTime = "Please select a time"; isValid = false; }
      
      if (formData.preferredDate) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selected = new Date(formData.preferredDate);
        if (selected < today) {
          errors.preferredDate = "Please select a future date";
          isValid = false;
        }
      }
    }

    setFieldErrors(errors);
    return isValid;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;

    setIsSubmitting(true);
    setFormError("");

    const response = await submitQuoteForm(formData);

    if (response.success && response.reference) {
      setSuccess(true);
      setReference(response.reference);
      window.scrollTo(0, 0);
    } else {
      if (response.errors) {
        const newErrors: Record<string, string> = {};
        response.errors.forEach(err => newErrors[err.field] = err.message);
        setFieldErrors(newErrors);
      }
      if (response.message) {
        setFormError(response.message);
      }
    }
    
    setIsSubmitting(false);
  };

  const isOffice = formData.propertyType === "office";

  if (success) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-warm-200 p-8 md:p-12 text-center max-w-2xl mx-auto my-12">
        <div className="w-20 h-20 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold mb-4">Quotation Requested</h2>
        <p className="text-ink-600 mb-8 text-lg">
          Thank you! We&apos;ve received your requirements and will email your personalised quote 
          within one working day.
        </p>
        <div className="bg-warm-50 p-6 rounded-lg inline-block mb-10 w-full md:w-auto">
          <p className="text-sm text-ink-500 mb-2">Your Enquiry Reference</p>
          <p className="text-3xl font-mono font-bold text-teal-800 tracking-widest">{reference}</p>
        </div>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link href="/" className="btn btn-primary">
            Return to Home
          </Link>
          <button 
            onClick={() => {
              setSuccess(false);
              setStep(1);
            }} 
            className="btn btn-outline"
          >
            Request another quote
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto my-12">
      {/* ─── Progress Bar ────────────────────────────────────────────── */}
      <div className="mb-10 relative">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-warm-200 -translate-y-1/2 z-0 rounded-full" />
        <div 
          className="absolute top-1/2 left-0 h-1 bg-teal-500 -translate-y-1/2 z-0 transition-all duration-300 rounded-full" 
          style={{ width: `${((step - 1) / 2) * 100}%` }}
        />
        <div className="relative z-10 flex justify-between">
          {[1, 2, 3].map((num) => (
            <div 
              key={num} 
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${
                step >= num 
                  ? "bg-teal-600 text-white border-4 border-white shadow-sm" 
                  : "bg-white text-ink-400 border-4 border-warm-200"
              }`}
            >
              {num}
            </div>
          ))}
        </div>
        <div className="relative z-10 flex justify-between mt-2 px-1">
          <span className={`text-xs font-medium ${step >= 1 ? "text-teal-800" : "text-ink-400"}`}>Requirements</span>
          <span className={`text-xs font-medium ${step >= 2 ? "text-teal-800" : "text-ink-400"}`}>Location</span>
          <span className={`text-xs font-medium ${step >= 3 ? "text-teal-800" : "text-ink-400"}`}>Details</span>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-warm-200 overflow-hidden">
        {formError && (
          <div className="bg-red-50 text-red-700 p-4 border-b border-red-100 text-sm">
            {formError}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="p-6 md:p-8">
          
          {/* ─── Step 1: Requirements ────────────────────────────────────── */}
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-2xl font-bold">What needs cleaning?</h2>
              
              <div>
                <label className="form-label mb-3">Service or Package *</label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`form-input bg-white ${fieldErrors.service ? "form-input-error" : ""}`}
                >
                  <option value="" disabled>Select a service...</option>
                  <optgroup label="Individual Services">
                    {SERVICES.map(s => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                  </optgroup>
                  <optgroup label="Bundled Packages">
                    {PACKAGES.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
                  </optgroup>
                </select>
                {fieldErrors.service && <p className="form-error">{fieldErrors.service}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label mb-3">Property Type *</label>
                  <div className="flex gap-4">
                    {["apartment", "house", "office"].map(type => (
                      <label key={type} className="flex-1 cursor-pointer">
                        <input
                          type="radio"
                          name="propertyType"
                          value={type}
                          checked={formData.propertyType === type}
                          onChange={handleChange}
                          className="peer sr-only"
                        />
                        <div className="text-center py-3 border rounded-lg peer-checked:bg-teal-50 peer-checked:border-teal-500 peer-checked:text-teal-800 capitalize transition-all">
                          {type}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="form-label">Approx. Floor Area (sq ft) *</label>
                  <input
                    type="number"
                    name="floorArea"
                    min="100"
                    step="100"
                    value={formData.floorArea}
                    onChange={handleChange}
                    className={`form-input mt-3 ${fieldErrors.floorArea ? "form-input-error" : ""}`}
                  />
                  {fieldErrors.floorArea && <p className="form-error">{fieldErrors.floorArea}</p>}
                </div>
              </div>

              {!isOffice && (
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="form-label">Bedrooms *</label>
                    <input
                      type="number"
                      name="bedrooms"
                      min="0"
                      max="20"
                      value={formData.bedrooms}
                      onChange={handleChange}
                      className={`form-input ${fieldErrors.bedrooms ? "form-input-error" : ""}`}
                    />
                  </div>
                  <div>
                    <label className="form-label">Bathrooms *</label>
                    <input
                      type="number"
                      name="bathrooms"
                      min="1"
                      max="20"
                      value={formData.bathrooms}
                      onChange={handleChange}
                      className={`form-input ${fieldErrors.bathrooms ? "form-input-error" : ""}`}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="form-label mb-3">Cleaning Frequency *</label>
                <select
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                  className="form-input bg-white"
                >
                  <option value="one-time">One-time / Once off</option>
                  <option value="weekly">Weekly</option>
                  <option value="fortnightly">Fortnightly (Every 2 weeks)</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              <div>
                <label className="form-label mb-3">Optional Extras</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-warm-50 transition-colors">
                    <input type="checkbox" name="extra_insideFridge" checked={formData.extras.insideFridge} onChange={handleChange} className="w-4 h-4 text-teal-600 focus:ring-teal-500" />
                    <span className="text-sm">Inside Fridge (+2,500 PKR)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-warm-50 transition-colors">
                    <input type="checkbox" name="extra_insideOven" checked={formData.extras.insideOven} onChange={handleChange} className="w-4 h-4 text-teal-600 focus:ring-teal-500" />
                    <span className="text-sm">Inside Oven (+3,000 PKR)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-warm-50 transition-colors">
                    <input type="checkbox" name="extra_interiorWindows" checked={formData.extras.interiorWindows} onChange={handleChange} className="w-4 h-4 text-teal-600 focus:ring-teal-500" />
                    <span className="text-sm">Interior Windows (+2,000 PKR)</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border rounded-lg cursor-pointer hover:bg-warm-50 transition-colors">
                    <input type="checkbox" name="extra_balconyCleaning" checked={formData.extras.balconyCleaning} onChange={handleChange} className="w-4 h-4 text-teal-600 focus:ring-teal-500" />
                    <span className="text-sm">Balcony Cleaning (+3,500 PKR)</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* ─── Step 2: Location ──────────────────────────────────────── */}
          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-2xl font-bold">When & Where?</h2>

              <div>
                <label className="form-label">Service Area in {SERVICE_AREAS[0].name} *</label>
                <select
                  name="serviceArea"
                  value={formData.serviceArea}
                  onChange={handleChange}
                  className={`form-input bg-white ${fieldErrors.serviceArea ? "form-input-error" : ""}`}
                >
                  <option value="" disabled>Select your area...</option>
                  {SERVICE_AREAS[0].zones.map(zone => (
                    <option key={zone} value={zone}>{zone}</option>
                  ))}
                  <option value="other">Other (Please specify in notes)</option>
                </select>
                {fieldErrors.serviceArea && <p className="form-error">{fieldErrors.serviceArea}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Preferred Date *</label>
                  <input
                    type="date"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleChange}
                    min={new Date().toISOString().split('T')[0]}
                    className={`form-input ${fieldErrors.preferredDate ? "form-input-error" : ""}`}
                  />
                  {fieldErrors.preferredDate && <p className="form-error">{fieldErrors.preferredDate}</p>}
                </div>
                <div>
                  <label className="form-label">Preferred Arrival Time *</label>
                  <select
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleChange}
                    className={`form-input bg-white ${fieldErrors.preferredTime ? "form-input-error" : ""}`}
                  >
                    <option value="" disabled>Select time window...</option>
                    {TIME_WINDOWS.map(window => (
                      <option key={window.value} value={window.value}>{window.label}</option>
                    ))}
                  </select>
                  {fieldErrors.preferredTime && <p className="form-error">{fieldErrors.preferredTime}</p>}
                </div>
              </div>

              <div>
                <label className="form-label">Additional Notes</label>
                <textarea
                  name="notes"
                  rows={4}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Any specific focus areas, pet information, or access details..."
                  className="form-input resize-y"
                />
              </div>
            </div>
          )}

          {/* ─── Step 3: Contact ───────────────────────────────────────── */}
          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-300">
              <h2 className="text-2xl font-bold">Your Details</h2>

              <div className="bg-warm-100 p-6 rounded-lg mb-8">
                <h3 className="font-semibold text-ink-900 mb-2">Review Summary</h3>
                <ul className="text-sm text-ink-700 space-y-1">
                  <li><span className="font-medium text-ink-900">Service:</span> {formData.service}</li>
                  <li><span className="font-medium text-ink-900">Property:</span> {formData.propertyType}, {formData.floorArea} sq ft</li>
                  <li><span className="font-medium text-ink-900">Area:</span> {formData.serviceArea}</li>
                  <li><span className="font-medium text-ink-900">Date:</span> {formData.preferredDate} ({formData.preferredTime})</li>
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Full Name *</label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={`form-input ${fieldErrors.fullName ? "form-input-error" : ""}`}
                  />
                  {fieldErrors.fullName && <p className="form-error">{fieldErrors.fullName}</p>}
                </div>
                <div>
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${fieldErrors.email ? "form-input-error" : ""}`}
                  />
                  {fieldErrors.email && <p className="form-error">{fieldErrors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="form-label">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+92 300 1234567"
                    className={`form-input ${fieldErrors.phone ? "form-input-error" : ""}`}
                  />
                  {fieldErrors.phone && <p className="form-error">{fieldErrors.phone}</p>}
                </div>
                <div>
                  <label className="form-label">Preferred Contact Method</label>
                  <select
                    name="contactMethod"
                    value={formData.contactMethod}
                    onChange={handleChange}
                    className="form-input bg-white"
                  >
                    <option value="email">Email</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="phone">Phone Call</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-warm-200">
                <label className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleChange}
                    className="mt-1"
                  />
                  <span className="text-sm text-ink-600">
                    I consent to NeatNest Cleaning using my details to process this quotation request. 
                    (Demo: Do not submit real personal data. See <a href="/privacy" target="_blank" className="text-teal-700 underline">Privacy</a>).
                  </span>
                </label>
                {fieldErrors.consent && <p className="form-error">{fieldErrors.consent}</p>}
              </div>
            </div>
          )}

          {/* ─── Navigation Buttons ────────────────────────────────────── */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-warm-100">
            {step > 1 ? (
              <button type="button" onClick={prevStep} className="btn btn-outline" disabled={isSubmitting}>
                Back
              </button>
            ) : (
              <div /> // Spacer
            )}
            
            {step < 3 ? (
              <button type="button" onClick={nextStep} className="btn btn-primary ml-auto">
                Next Step
              </button>
            ) : (
              <button type="submit" className="btn btn-primary min-w-[200px]" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Request Quotation"}
              </button>
            )}
          </div>
          
        </form>
      </div>
    </div>
  );
}

export default function QuotePage() {
  return (
    <div className="bg-warm-50 min-h-screen pb-20">
      <div className="bg-teal-900 text-white py-12 md:py-16">
        <div className="container-narrow text-center max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 text-white">Request a Quote</h1>
          <p className="text-teal-100">
            Tell us about your space, and we&apos;ll send a personalised quotation.
          </p>
        </div>
      </div>
      <div className="container-narrow">
        <Suspense fallback={<div className="py-20 text-center text-ink-500">Loading form...</div>}>
          <QuoteFormInner />
        </Suspense>
      </div>
    </div>
  );
}
