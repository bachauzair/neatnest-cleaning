"use server";

import { headers } from "next/headers";
import { 
  validateContactForm, 
  validateQuoteForm, 
  isLikelySpam 
} from "../lib/validation";
import { createEnquiry, checkRateLimit } from "../lib/db";
import type { ContactFormData, QuoteFormData } from "../lib/types";

export type ActionResponse = {
  success: boolean;
  message?: string;
  reference?: string;
  errors?: { field: string; message: string }[];
};

async function getClientIp() {
  const headersList = await headers();
  // Vercel / proxy headers
  const forwardedFor = headersList.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return headersList.get("x-real-ip") || "unknown";
}

export async function submitContactForm(data: ContactFormData): Promise<ActionResponse> {
  try {
    // 1. Rate limiting
    const ip = await getClientIp();
    if (!checkRateLimit(ip)) {
      return {
        success: false,
        message: "Too many requests. Please try again later.",
      };
    }

    // 2. Validation
    const errors = validateContactForm(data);
    if (errors.length > 0) {
      return { success: false, errors };
    }

    // 3. Spam check
    if (isLikelySpam(data.message) || isLikelySpam(data.subject)) {
      // Silently reject
      return {
        success: true,
        reference: "NN-REJECT", 
      };
    }

    // 4. Save to DB
    const enquiry = await createEnquiry("contact-form", data, ip);

    // 5. Success
    return {
      success: true,
      reference: enquiry.reference,
    };
  } catch (error) {
    console.error("Contact form submission error:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}

export async function submitQuoteForm(data: QuoteFormData): Promise<ActionResponse> {
  try {
    // 1. Rate limiting
    const ip = await getClientIp();
    if (!checkRateLimit(ip)) {
      return {
        success: false,
        message: "Too many requests. Please try again later.",
      };
    }

    // 2. Validation
    const errors = validateQuoteForm(data);
    if (errors.length > 0) {
      return { success: false, errors };
    }

    // 3. Spam check
    if (isLikelySpam(data.notes)) {
      // Silently reject
      return {
        success: true,
        reference: "NN-REJECT", 
      };
    }

    // 4. Save to DB
    const enquiry = await createEnquiry("quote-form", data, ip);

    // 5. Success
    return {
      success: true,
      reference: enquiry.reference,
    };
  } catch (error) {
    console.error("Quote form submission error:", error);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again.",
    };
  }
}
