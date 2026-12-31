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
import { campRequestSchema, extractFieldErrors } from "@/lib/validation";

const CLINIC_WHATSAPP_NUMBER = "919505061316";
const MAX_BODY_BYTES = 16 * 1024;
const WEBHOOK_TIMEOUT_MS = 8000;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

interface CampSheetRow {
  Date: string;
  Name: string;
  Phone: string;
  Location: string;
  "Preferred Date / Notes": string;
  Status: "New";
}

function buildCampWhatsAppUrl(params: {
  referenceId: string;
  section: "ADC Smiles" | "WCWO";
  name: string;
  phone: string;
  location: string;
  preferredDate: string;
  notes: string;
}): string {
  const lines = [
    `Hello Dr. Motika Abhishek's Outreach Team,`,
    `I would like to request a free *${params.section}* camp.`,
    ``,
    `Reference: ${params.referenceId}`,
    `Name / Org: ${params.name}`,
    `Mobile: ${params.phone}`,
    `Location: ${params.location}`,
  ];
  if (params.preferredDate) {
    lines.push(`Preferred Date: ${params.preferredDate}`);
  }
  if (params.notes) {
    lines.push(`Notes: ${params.notes}`);
  }
  return `https://wa.me/${CLINIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export async function POST(request: Request): Promise<NextResponse> {
  const clientIp = getClientIp(request);
  const rateLimit = checkRateLimit("camp-request", clientIp);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many camp requests from this network. Please wait a moment and try again.",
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

  // Honeypot rejection before schema details
  if (typeof raw.website === "string" && raw.website.trim().length > 0) {
    return NextResponse.json(
      { ok: false, error: "Unable to process this submission. Please try again." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  // Minimum human form-fill delay check when client supplies formLoadedAt
  if (raw.formLoadedAt !== undefined) {
    const loadedAt = typeof raw.formLoadedAt === "number" ? raw.formLoadedAt : Number.NaN;
    if (!checkMinSubmitDelay(loadedAt)) {
      return NextResponse.json(
        { ok: false, error: "Please take a moment to review your camp details before submitting." },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }
  }

  const parsed = campRequestSchema.safeParse(raw);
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

  const section = parsed.data.section;
  const cleanName = sanitizeText(parsed.data.name, 120);
  const cleanPhone = parsed.data.phone;
  const cleanLocation = sanitizeText(parsed.data.location, 260);
  const cleanPreferredDate = sanitizeText(parsed.data.preferredDate, 80);
  const cleanNotes = sanitizeText(parsed.data.notes, 600);

  const noteParts: string[] = [];
  if (cleanPreferredDate) {
    noteParts.push(`Preferred: ${cleanPreferredDate}`);
  }
  if (cleanNotes) {
    noteParts.push(cleanNotes);
  }
  const combinedNotes = noteParts.join(" | ");

  const referenceId = generateReferenceCode(section === "ADC Smiles" ? "ADCS" : "WCWO");
  const isoDateIST = getIsoTimestampIST();

  const sheetRow: CampSheetRow = {
    Date: isoDateIST,
    Name: sanitizeForSheets(cleanName),
    Phone: formatPhoneForSheets(cleanPhone),
    Location: sanitizeForSheets(cleanLocation),
    "Preferred Date / Notes": sanitizeForSheets(combinedNotes),
    Status: "New",
  };

  const whatsappFallbackUrl = buildCampWhatsAppUrl({
    referenceId,
    section,
    name: cleanName,
    phone: cleanPhone,
    location: cleanLocation,
    preferredDate: cleanPreferredDate,
    notes: cleanNotes,
  });

  const webhookRaw = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const webhookUrl = typeof webhookRaw === "string" ? webhookRaw.trim() : "";

  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: true,
        mode: "local-preview",
        section,
        referenceId,
        sheetRow,
        message: `Your ${section} camp request (${referenceId}) is ready. Live tracker sync is in local preview mode—you can also share directly on WhatsApp.`,
        whatsappFallbackUrl,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        section,
        referenceId,
        sheetRow,
        submittedAt: isoDateIST,
      }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    });

    let upstreamPayload: { ok?: boolean } | null = null;
    try {
      upstreamPayload = (await upstream.json()) as { ok?: boolean };
    } catch {
      upstreamPayload = null;
    }

    if (!upstream.ok || upstreamPayload?.ok === false) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "We could not record your camp request in the tracker right now. Please tap below to send it directly on WhatsApp.",
          referenceId,
          whatsappFallbackUrl,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mode: "live",
        section,
        referenceId,
        sheetRow,
        message: `Thank you! Your ${section} camp request (${referenceId}) has been logged. Our coordination team will contact you shortly.`,
        whatsappFallbackUrl,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not reach the camp tracker right now. Please tap below to share your request directly on WhatsApp.",
        referenceId,
        whatsappFallbackUrl,
      },
      { status: 502, headers: NO_STORE_HEADERS }
    );
  }
}
