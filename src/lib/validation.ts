import { z } from "zod";

export const BOOKING_TIME_SLOTS = [
  "Morning (9:00 AM – 12:30 PM)",
  "Afternoon (12:30 PM – 5:00 PM)",
  "Evening (5:00 PM – 9:30 PM)",
] as const;

export const CAMP_SECTIONS = ["ADC Smiles", "WCWO"] as const;

const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

const BLOCKED_DUMMY_PHONES = new Set<string>([
  "1234567890",
  "9876543210",
  "6789012345",
  "7890123456",
  "8901234567",
  "9000000000",
  "8000000000",
  "7000000000",
  "6000000000",
  "9999999999",
  "8888888888",
  "7777777777",
  "6666666666",
  "9898989898",
  "9090909090",
  "8989898989",
  "7878787878",
  "6767676767",
  "9999988888",
  "8888899999",
  "9999900000",
]);

/**
 * Strips spaces, hyphens, parentheses, dots, and leading +91 / 0091 / 91 / 0 prefixes
 * from an Indian mobile phone number string.
 */
export function normalizeIndianPhone(raw: string): string {
  const stripped = raw.trim().replace(/[\s\-().]/g, "").replace(/^\+/, "");
  if (stripped.startsWith("0091") && stripped.length === 14) {
    return stripped.slice(4);
  }
  if (stripped.startsWith("91") && stripped.length === 12) {
    return stripped.slice(2);
  }
  if (stripped.startsWith("0") && stripped.length === 11) {
    return stripped.slice(1);
  }
  return stripped;
}

function hasExcessiveRepeatingDigits(digits: string): boolean {
  const counts = new Map<string, number>();
  for (const ch of digits) {
    const next = (counts.get(ch) ?? 0) + 1;
    if (next >= 8) {
      return true;
    }
    counts.set(ch, next);
  }
  return false;
}

export function isDummyIndianPhone(digits: string): boolean {
  if (BLOCKED_DUMMY_PHONES.has(digits)) {
    return true;
  }
  if (hasExcessiveRepeatingDigits(digits)) {
    return true;
  }
  // Reject 5+5 repeated-digit pairs (e.g., 9999988888, 7777766666)
  if (/^(\d)\1{4}(\d)\2{4}$/.test(digits)) {
    return true;
  }
  // Reject 2-digit alternating patterns repeated 5 times (e.g., 9898989898)
  if (/^(\d{2})\1{4}$/.test(digits)) {
    return true;
  }
  return false;
}

export const indianPhoneSchema = z
  .string({ required_error: "Please enter a 10-digit Indian mobile number." })
  .transform(normalizeIndianPhone)
  .superRefine((digits, ctx) => {
    if (!INDIAN_MOBILE_REGEX.test(digits)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.",
      });
      return;
    }
    if (isDummyIndianPhone(digits)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Please enter a real mobile number so our clinic team can reach you.",
      });
    }
  });

/**
 * Returns today's calendar date in Asia/Kolkata (IST) as YYYY-MM-DD.
 */
export function getTodayIsoIST(now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const year = parts.find((p) => p.type === "year")?.value ?? "1970";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

/**
 * Parses a strict YYYY-MM-DD string into a UTC Date if and only if it represents a real calendar date.
 */
export function parseStrictIsoDate(isoDate: string): Date | null {
  if (!ISO_DATE_REGEX.test(isoDate)) {
    return null;
  }
  const [yStr, mStr, dStr] = isoDate.split("-");
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  if (!Number.isInteger(year) || !Number.isInteger(month) || !Number.isInteger(day)) {
    return null;
  }
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  return date;
}

export function isSundayIsoDate(isoDate: string): boolean {
  const parsed = parseStrictIsoDate(isoDate);
  return parsed !== null && parsed.getUTCDay() === 0;
}

export const campRequestSchema = z.object({
  section: z.enum(CAMP_SECTIONS, {
    errorMap: () => ({ message: "Please select either ADC Smiles or WCWO." }),
  }),
  name: z
    .string({ required_error: "Name or organization is required." })
    .trim()
    .min(2, "Please enter at least 2 characters for name or organization.")
    .max(120, "Name must be 120 characters or fewer."),
  phone: indianPhoneSchema,
  location: z
    .string({ required_error: "Camp venue, area, or district is required." })
    .trim()
    .min(4, "Please enter at least 4 characters for the camp location.")
    .max(260, "Location must be 260 characters or fewer."),
  preferredDate: z
    .string()
    .trim()
    .max(80, "Preferred date must be 80 characters or fewer.")
    .optional()
    .default(""),
  notes: z
    .string()
    .trim()
    .max(600, "Notes must be 600 characters or fewer.")
    .optional()
    .default(""),
  website: z
    .string()
    .max(0, "Invalid submission.")
    .optional()
    .default(""),
  formLoadedAt: z.number().finite().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export const bookingRequestSchema = z.object({
  name: z
    .string({ required_error: "Full name is required." })
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name must be 120 characters or fewer."),
  phone: indianPhoneSchema,
  treatment: z
    .string({ required_error: "Please select a treatment." })
    .trim()
    .min(2, "Please select a valid treatment.")
    .max(120, "Treatment name must be 120 characters or fewer."),
  preferredDate: z
    .string({ required_error: "Please choose a preferred appointment date." })
    .trim()
    .superRefine((value, ctx) => {
      const parsed = parseStrictIsoDate(value);
      if (!parsed) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Please choose a valid appointment date (YYYY-MM-DD).",
        });
        return;
      }
      const todayIST = getTodayIsoIST();
      if (value < todayIST) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Appointment date cannot be in the past. Please choose today or a future date.",
        });
        return;
      }
      if (parsed.getUTCDay() === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Clinic is closed on Sundays. Please choose Monday–Saturday.",
        });
      }
    }),
  timeSlot: z.enum(BOOKING_TIME_SLOTS, {
    errorMap: () => ({ message: "Please select a valid clinic time slot (9:00 AM – 9:30 PM)." }),
  }),
  paymentMode: z.literal("Pay at Clinic").default("Pay at Clinic"),
  notes: z
    .string()
    .trim()
    .max(500, "Notes must be 500 characters or fewer.")
    .optional()
    .default(""),
  website: z
    .string()
    .max(0, "Invalid submission.")
    .optional()
    .default(""),
  formLoadedAt: z.number().finite().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export type CampRequestInput = z.infer<typeof campRequestSchema>;
export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

export function extractFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? String(issue.path[0]) : "_form";
    if (!fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
