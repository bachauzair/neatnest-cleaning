/**
 * Enquiry persistence using JSON files.
 *
 * How it works:
 * - Enquiries are stored in a `data/enquiries.json` file in the project root.
 * - Each enquiry gets a unique ID (UUID v4) and a human-readable reference (NN-XXXXXX).
 * - The file is read and written atomically using a simple lock mechanism.
 *
 * Deployment limitations:
 * - This approach works for local development and single-instance deployments.
 * - For production with multiple server instances, use a proper database (PostgreSQL, etc.).
 * - File I/O is not suitable for high-concurrency scenarios.
 *
 * Data retention:
 * - The purgeOldEnquiries function removes entries older than DEMO_DATA_RETENTION_DAYS.
 */

import { promises as fs } from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";
import type {
  Enquiry,
  EnquirySource,
  EnquiryStatus,
  QuoteFormData,
  ContactFormData,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "enquiries.json");

// Simple in-memory lock to prevent concurrent writes
let writeLock = false;

async function acquireLock(): Promise<void> {
  let attempts = 0;
  while (writeLock && attempts < 50) {
    await new Promise((r) => setTimeout(r, 100));
    attempts++;
  }
  writeLock = true;
}

function releaseLock(): void {
  writeLock = false;
}

async function ensureDataDir(): Promise<void> {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {
    // Directory may already exist
  }
}

async function readEnquiries(): Promise<Enquiry[]> {
  await ensureDataDir();
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Enquiry[];
  } catch {
    return [];
  }
}

async function writeEnquiries(enquiries: Enquiry[]): Promise<void> {
  await ensureDataDir();
  const tmpFile = DATA_FILE + ".tmp";
  await fs.writeFile(tmpFile, JSON.stringify(enquiries, null, 2), "utf-8");
  await fs.rename(tmpFile, DATA_FILE);
}

function generateReference(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return `NN-${code}`;
}

// ─── Public API ─────────────────────────────────────────────────

export async function createEnquiry(
  source: EnquirySource,
  data: QuoteFormData | ContactFormData,
  ip?: string
): Promise<Enquiry> {
  await acquireLock();
  try {
    const enquiries = await readEnquiries();
    const now = new Date().toISOString();
    const enquiry: Enquiry = {
      id: uuidv4(),
      reference: generateReference(),
      source,
      status: "new",
      data,
      createdAt: now,
      updatedAt: now,
      ip,
    };
    enquiries.push(enquiry);
    await writeEnquiries(enquiries);
    return enquiry;
  } finally {
    releaseLock();
  }
}

export async function getAllEnquiries(): Promise<Enquiry[]> {
  const enquiries = await readEnquiries();
  return enquiries.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getEnquiryById(id: string): Promise<Enquiry | null> {
  const enquiries = await readEnquiries();
  return enquiries.find((e) => e.id === id) ?? null;
}

export async function getEnquiryByReference(
  reference: string
): Promise<Enquiry | null> {
  const enquiries = await readEnquiries();
  return enquiries.find((e) => e.reference === reference) ?? null;
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<Enquiry | null> {
  await acquireLock();
  try {
    const enquiries = await readEnquiries();
    const index = enquiries.findIndex((e) => e.id === id);
    if (index === -1) return null;
    enquiries[index].status = status;
    enquiries[index].updatedAt = new Date().toISOString();
    await writeEnquiries(enquiries);
    return enquiries[index];
  } finally {
    releaseLock();
  }
}

export async function deleteEnquiry(id: string): Promise<boolean> {
  await acquireLock();
  try {
    const enquiries = await readEnquiries();
    const filtered = enquiries.filter((e) => e.id !== id);
    if (filtered.length === enquiries.length) return false;
    await writeEnquiries(filtered);
    return true;
  } finally {
    releaseLock();
  }
}

export async function purgeOldEnquiries(days?: number): Promise<number> {
  const retentionDays =
    days ?? parseInt(process.env.DEMO_DATA_RETENTION_DAYS ?? "30", 10);
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - retentionDays);

  await acquireLock();
  try {
    const enquiries = await readEnquiries();
    const kept = enquiries.filter(
      (e) => new Date(e.createdAt) >= cutoff
    );
    const purged = enquiries.length - kept.length;
    if (purged > 0) {
      await writeEnquiries(kept);
    }
    return purged;
  } finally {
    releaseLock();
  }
}

// ─── Rate Limiting ──────────────────────────────────────────────
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkRateLimit(ip: string): boolean {
  const max = parseInt(process.env.RATE_LIMIT_MAX ?? "5", 10);
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + 3600000 }); // 1 hour
    return true;
  }

  if (entry.count >= max) {
    return false;
  }

  entry.count++;
  return true;
}

// ─── Seeded demo data for public demo mode ──────────────────────
export async function seedDemoData(): Promise<void> {
  const enquiries = await readEnquiries();
  if (enquiries.length > 0) return; // Already seeded

  const demoEnquiries: Enquiry[] = [
    {
      id: "demo-1",
      reference: "NN-DEMO01",
      source: "quote-form",
      status: "new",
      data: {
        service: "regular-home-cleaning",
        propertyType: "apartment",
        floorArea: 1200,
        bedrooms: 2,
        bathrooms: 2,
        frequency: "weekly",
        extras: {
          insideFridge: false,
          insideOven: false,
          interiorWindows: true,
          balconyCleaning: false,
        },
        serviceArea: "Gulberg",
        preferredDate: "2026-10-10",
        preferredTime: "morning",
        notes: "Please use fragrance-free products if possible.",
        fullName: "Demo User",
        email: "demo@example.com",
        phone: "+92 300 1234567",
        contactMethod: "email",
        consent: true,
      } as QuoteFormData,
      createdAt: "2026-10-01T10:00:00.000Z",
      updatedAt: "2026-10-01T10:00:00.000Z",
    },
    {
      id: "demo-2",
      reference: "NN-DEMO02",
      source: "quote-form",
      status: "contacted",
      data: {
        service: "deep-cleaning",
        propertyType: "house",
        floorArea: 2500,
        bedrooms: 4,
        bathrooms: 3,
        frequency: "one-time",
        extras: {
          insideFridge: true,
          insideOven: true,
          interiorWindows: true,
          balconyCleaning: true,
        },
        serviceArea: "DHA (Defence Housing Authority)",
        preferredDate: "2026-10-15",
        preferredTime: "afternoon",
        notes: "",
        fullName: "Sample Client",
        email: "sample@example.com",
        phone: "+92 321 9876543",
        contactMethod: "phone",
        consent: true,
      } as QuoteFormData,
      createdAt: "2026-09-28T14:30:00.000Z",
      updatedAt: "2026-09-29T09:00:00.000Z",
    },
    {
      id: "demo-3",
      reference: "NN-DEMO03",
      source: "contact-form",
      status: "quoted",
      data: {
        fullName: "Test Enquirer",
        email: "test@example.com",
        phone: "+92 333 5551234",
        subject: "Office cleaning query",
        message:
          "We have a shared office space in Johar Town, around 2,000 sq ft. Could you provide a quote for weekly cleaning?",
        consent: true,
      } as ContactFormData,
      createdAt: "2026-09-25T08:15:00.000Z",
      updatedAt: "2026-09-27T11:00:00.000Z",
    },
  ];

  await acquireLock();
  try {
    await writeEnquiries(demoEnquiries);
  } finally {
    releaseLock();
  }
}
