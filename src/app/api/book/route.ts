import { NextResponse } from "next/server";
import { checkRateLimit } from "@/lib/rate-limit";
import {
  checkMinSubmitDelay,
  formatPhoneForSheets,
  generateReferenceCode,
  getClientIp,
  getIsoTimestampIST,
  readLimitedJsonBody,
  sanitizeForSheets,
  sanitizeText,
  verifyTurnstileIfConfigured,
} from "@/lib/security";
import { bookingRequestSchema, extractFieldErrors } from "@/lib/validation";

const CLINIC_WHATSAPP_NUMBER = "919505061316";
const MAX_BODY_BYTES = 16 * 1024;
const DOWNSTREAM_TIMEOUT_MS = 8000;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

type HookStatus = "sent" | "failed" | "unconfigured";

interface IntegrationStatus {
  googleSheets: HookStatus;
  twilioWhatsApp: HookStatus;
  clinicWebhook: HookStatus;
}

interface BookingSummary {
  bookingRef: string;
  name: string;
  phone: string;
  treatment: string;
  preferredDate: string;
  timeSlot: string;
  paymentMode: "Pay at Clinic";
  notes: string;
  createdAt: string;
}

function readEnv(name: string): string {
  const raw = process.env[name];
  return typeof raw === "string" ? raw.trim() : "";
}

function buildBookingWhatsAppText(summary: BookingSummary): string {
  const lines = [
    `Hello Abhishek Dental Care & Poly Clinic,`,
    `I have requested an appointment (Pay at Clinic).`,
    ``,
    `Booking Ref: ${summary.bookingRef}`,
    `Patient: ${summary.name}`,
    `Mobile: ${summary.phone}`,
    `Treatment: ${summary.treatment}`,
    `Preferred Date: ${summary.preferredDate}`,
    `Time Slot: ${summary.timeSlot}`,
    `Payment Mode: ${summary.paymentMode}`,
  ];
  if (summary.notes) {
    lines.push(`Notes: ${summary.notes}`);
  }
  return lines.join("\n");
}

function buildBookingWhatsAppUrl(summary: BookingSummary): string {
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    buildBookingWhatsAppText(summary)
  )}`;
}

async function dispatchGoogleSheetsBooking(
  webhookUrl: string,
  summary: BookingSummary
): Promise<boolean> {
  const preferredAndNotes = [
    `${summary.preferredDate} · ${summary.timeSlot}`,
    summary.notes,
  ]
    .filter(Boolean)
    .join(" | ");

  const sheetRow = {
    Date: summary.createdAt,
    Name: sanitizeForSheets(summary.name),
    Phone: formatPhoneForSheets(summary.phone),
    Location: sanitizeForSheets(summary.treatment),
    "Preferred Date / Notes": sanitizeForSheets(preferredAndNotes),
    Status: "New",
  };

  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      section: "Bookings",
      bookingRef: summary.bookingRef,
      sheetRow,
      booking: {
        ...summary,
        name: sanitizeForSheets(summary.name),
        phone: formatPhoneForSheets(summary.phone),
        treatment: sanitizeForSheets(summary.treatment),
        notes: sanitizeForSheets(summary.notes),
      },
    }),
    signal: AbortSignal.timeout(DOWNSTREAM_TIMEOUT_MS),
  });

  if (!response.ok) {
    return false;
  }
  try {
    const payload = (await response.json()) as { ok?: boolean };
    if (payload && payload.ok === false) {
      return false;
    }
  } catch {
    // Non-JSON 2xx responses are treated as accepted
  }
  return true;
}

async function dispatchTwilioWhatsApp(
  accountSid: string,
  authToken: string,
  from: string,
  to: string,
  summary: BookingSummary
): Promise<boolean> {
  const body = new URLSearchParams();
  body.set("From", from);
  body.set("To", to);
  body.set(
    "Body",
    `New Clinic Booking (${summary.bookingRef})\n` +
      `Patient: ${summary.name}\n` +
      `Mobile: +91 ${summary.phone}\n` +
      `Treatment: ${summary.treatment}\n` +
      `Date: ${summary.preferredDate} (${summary.timeSlot})\n` +
      `Payment: ${summary.paymentMode}` +
      (summary.notes ? `\nNotes: ${summary.notes}` : "")
  );

  const authHeader = `Basic ${btoa(`${accountSid}:${authToken}`)}`;
  const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${encodeURIComponent(
    accountSid
  )}/Messages.json`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: body.toString(),
    signal: AbortSignal.timeout(DOWNSTREAM_TIMEOUT_MS),
  });

  return response.ok;
}

async function dispatchClinicWebhook(
  webhookUrl: string,
  summary: BookingSummary,
  whatsappUrl: string
): Promise<boolean> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: "clinic_booking",
      bookingRef: summary.bookingRef,
      summary,
      whatsappUrl,
    }),
    signal: AbortSignal.timeout(DOWNSTREAM_TIMEOUT_MS),
  });

  return response.ok;
}

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit("book", clientIp);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many booking attempts from this network. Please wait a moment and try again.",
      },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const bodyResult = await readLimitedJsonBody(request, MAX_BODY_BYTES);
  if (!bodyResult.ok) {
    return NextResponse.json(
      { ok: false, error: bodyResult.error },
      { status: bodyResult.status, headers: NO_STORE_HEADERS }
    );
  }

  const raw = bodyResult.data;

  // Honeypot rejection
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Unable to process this booking request. Please try again." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Anti-bot minimum submit delay check
  if (raw.formLoadedAt !== undefined) {
    const loadedAt = typeof raw.formLoadedAt === "number" ? raw.formLoadedAt : Number.NaN;
    if (!checkMinSubmitDelay(loadedAt)) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment to review your appointment details before submitting." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
  }

  const parsed = bookingRequestSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors = extractFieldErrors(parsed.error);
    const firstError =
      parsed.error.issues[0]?.message ?? "Please check the highlighted fields and try again.";
    return NextResponse.json(
      {
        ok: false,
        error: firstError,
        fieldErrors,
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const turnstile = await verifyTurnstileIfConfigured(parsed.data.turnstileToken, clientIp);
  if (!turnstile.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: turnstile.error ?? "Security verification failed. Please retry.",
      },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const bookingRef = generateReferenceCode("ADC");
  const summary: BookingSummary = {
    bookingRef,
    name: sanitizeText(parsed.data.name, 120),
    phone: parsed.data.phone,
    treatment: sanitizeText(parsed.data.treatment, 120),
    preferredDate: parsed.data.preferredDate,
    timeSlot: parsed.data.timeSlot,
    paymentMode: "Pay at Clinic",
    notes: sanitizeText(parsed.data.notes, 500),
    createdAt: getIsoTimestampIST(),
  };

  const whatsappUrl = buildBookingWhatsAppUrl(summary);

  const integrationStatus: IntegrationStatus = {
    googleSheets: "unconfigured",
    twilioWhatsApp: "unconfigured",
    clinicWebhook: "unconfigured",
  };

  const tasks: Array<{
    key: keyof IntegrationStatus;
    promise: Promise<boolean>;
  }> = [];

  const sheetsBookingsUrl = readEnv("GOOGLE_SHEETS_BOOKINGS_WEBHOOK_URL");
  if (sheetsBookingsUrl) {
    tasks.push({
      key: "googleSheets",
      promise: dispatchGoogleSheetsBooking(sheetsBookingsUrl, summary),
    });
  }

  const twilioSid = readEnv("TWILIO_ACCOUNT_SID");
  const twilioToken = readEnv("TWILIO_AUTH_TOKEN");
  const twilioFrom = readEnv("TWILIO_WHATSAPP_FROM");
  const twilioTo = readEnv("TWILIO_WHATSAPP_TO");
  if (twilioSid && twilioToken && twilioFrom && twilioTo) {
    tasks.push({
      key: "twilioWhatsApp",
      promise: dispatchTwilioWhatsApp(twilioSid, twilioToken, twilioFrom, twilioTo, summary),
    });
  }

  const clinicWebhookUrl = readEnv("CLINIC_WHATSAPP_WEBHOOK_URL");
  if (clinicWebhookUrl) {
    tasks.push({
      key: "clinicWebhook",
      promise: dispatchClinicWebhook(clinicWebhookUrl, summary, whatsappUrl),
    });
  }

  if (tasks.length > 0) {
    const settled = await Promise.allSettled(tasks.map((t) => t.promise));
    let succeededCount = 0;

    settled.forEach((result, idx) => {
      const taskKey = tasks[idx]?.key;
      if (!taskKey) {
        return;
      }
      if (result.status === "fulfilled" && result.value) {
        integrationStatus[taskKey] = "sent";
        succeededCount += 1;
      } else {
        integrationStatus[taskKey] = "failed";
      }
    });

    if (succeededCount === 0) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not reach our clinic booking desk automatically right now. Please confirm your slot directly on WhatsApp.",
          bookingRef,
          paymentMode: "Pay at Clinic",
          summary,
          whatsappUrl,
          integrationStatus,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }
  }

  return NextResponse.json(
    {
      ok: true,
      bookingRef,
      paymentMode: "Pay at Clinic",
      summary,
      whatsappUrl,
      integrationStatus,
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}
