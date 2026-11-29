import type { QuoteFormData, ContactFormData } from "./types";

export interface ValidationError {
  field: string;
  message: string;
}

// Pakistani phone: +92 3XX XXXXXXX or 03XX-XXXXXXX, or international formats
const PHONE_REGEX = /^(\+?\d{1,4}[\s-]?)?\(?\d{2,4}\)?[\s.-]?\d{3,4}[\s.-]?\d{3,4}$/;

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/\s/g, "");
  return PHONE_REGEX.test(cleaned) && cleaned.length >= 10 && cleaned.length <= 16;
}

function isFutureDate(dateStr: string): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const date = new Date(dateStr + "T00:00:00");
  return date >= today;
}

export function validateQuoteForm(data: QuoteFormData): ValidationError[] {
  const errors: ValidationError[] = [];

  // Step 1
  if (!data.service) {
    errors.push({ field: "service", message: "Please select a service or package." });
  }
  if (!data.propertyType) {
    errors.push({ field: "propertyType", message: "Please select a property type." });
  }
  if (!data.floorArea || data.floorArea < 100 || data.floorArea > 50000) {
    errors.push({
      field: "floorArea",
      message: "Please enter a floor area between 100 and 50,000 sq ft.",
    });
  }
  if (data.propertyType !== "office") {
    if (!data.bedrooms || data.bedrooms < 0 || data.bedrooms > 20) {
      errors.push({
        field: "bedrooms",
        message: "Please enter the number of bedrooms (0–20).",
      });
    }
    if (!data.bathrooms || data.bathrooms < 1 || data.bathrooms > 20) {
      errors.push({
        field: "bathrooms",
        message: "Please enter the number of bathrooms (1–20).",
      });
    }
  }
  if (!data.frequency) {
    errors.push({ field: "frequency", message: "Please select a cleaning frequency." });
  }

  // Step 2
  if (!data.serviceArea) {
    errors.push({ field: "serviceArea", message: "Please select a service area." });
  }
  if (!data.preferredDate) {
    errors.push({ field: "preferredDate", message: "Please select a preferred date." });
  } else if (!isFutureDate(data.preferredDate)) {
    errors.push({
      field: "preferredDate",
      message: "Please select a date in the future.",
    });
  }
  if (!data.preferredTime) {
    errors.push({
      field: "preferredTime",
      message: "Please select a preferred time window.",
    });
  }

  // Step 3
  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.push({
      field: "fullName",
      message: "Please enter your full name (at least 2 characters).",
    });
  }
  if (!data.email || !isValidEmail(data.email)) {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  }
  if (!data.phone || !isValidPhone(data.phone)) {
    errors.push({
      field: "phone",
      message:
        "Please enter a valid phone number (e.g. +92 300 1234567 or 0300-1234567).",
    });
  }
  if (!data.contactMethod) {
    errors.push({
      field: "contactMethod",
      message: "Please select a preferred contact method.",
    });
  }
  if (!data.consent) {
    errors.push({
      field: "consent",
      message: "Please confirm that you consent to us using your details to respond.",
    });
  }

  return errors;
}

export function validateContactForm(data: ContactFormData): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.push({
      field: "fullName",
      message: "Please enter your full name (at least 2 characters).",
    });
  }
  if (!data.email || !isValidEmail(data.email)) {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  }
  if (data.phone && !isValidPhone(data.phone)) {
    errors.push({
      field: "phone",
      message: "Please enter a valid phone number.",
    });
  }
  if (!data.subject || data.subject.trim().length < 3) {
    errors.push({
      field: "subject",
      message: "Please enter a subject (at least 3 characters).",
    });
  }
  if (!data.message || data.message.trim().length < 10) {
    errors.push({
      field: "message",
      message: "Please enter a message (at least 10 characters).",
    });
  }
  if (!data.consent) {
    errors.push({
      field: "consent",
      message: "Please confirm that you consent to us using your details to respond.",
    });
  }

  return errors;
}

// Basic spam detection: check for common spam patterns
export function isLikelySpam(text: string): boolean {
  const spamPatterns = [
    /\b(viagra|casino|lottery|cryptocurrency|bitcoin)\b/i,
    /https?:\/\/\S+\s+https?:\/\/\S+\s+https?:\/\/\S+/i, // 3+ URLs
    /<script/i,
    /\[url=/i,
  ];
  return spamPatterns.some((pattern) => pattern.test(text));
}
