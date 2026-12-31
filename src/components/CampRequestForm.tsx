"use client";

import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  HeartHandshake,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  School,
  ShieldCheck,
} from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { useToast } from "@/components/MotionPrimitives";
import { buildWhatsAppUrl } from "@/data/clinic-data";

export type CampSection = "ADC Smiles" | "WCWO";

export interface CampRequestFormProps {
  defaultSection?: CampSection;
  activeSection?: CampSection;
  onSectionChange?: (section: CampSection) => void;
}

interface CampSheetRow {
  Date: string;
  Name: string;
  Phone: string;
  Location: string;
  "Preferred Date / Notes": string;
  Status: string;
}

interface CampSuccessResponse {
  ok: true;
  mode: "live" | "local-preview";
  section: CampSection;
  referenceId: string;
  sheetRow: CampSheetRow;
  message: string;
  whatsappFallbackUrl: string;
}

interface CampErrorResponse {
  ok: false;
  error?: string;
  fieldErrors?: Record<string, string>;
  referenceId?: string;
  whatsappFallbackUrl?: string;
}

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      callback?: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    },
  ) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
}

interface TurnstileWindow extends Window {
  turnstile?: TurnstileApi;
}

const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";

function buildClientCampFallbackMessage(params: {
  section: CampSection;
  name: string;
  phone: string;
  location: string;
  preferredDate: string;
  notes: string;
}): string {
  const lines = [
    "Hello Dr. Motika Abhishek's Outreach Team,",
    `I would like to request a free ${params.section} camp.`,
    "",
    `Program: ${params.section}`,
    `Name / School / Organization: ${params.name.trim() || "Not provided"}`,
    `Mobile: ${params.phone.trim() || "Not provided"}`,
    `Venue / Area / District: ${params.location.trim() || "Not provided"}`,
  ];
  if (params.preferredDate.trim()) {
    lines.push(`Preferred Date: ${params.preferredDate.trim()}`);
  }
  if (params.notes.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }
  return lines.join("\n");
}

function normalizePhoneHint(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function CampRequestForm({
  defaultSection = "ADC Smiles",
  activeSection,
  onSectionChange,
}: CampRequestFormProps) {
  const formId = useId();
  const { showToast } = useToast();

  const [internalSection, setInternalSection] = useState<CampSection>(
    activeSection ?? defaultSection,
  );
  const section: CampSection = activeSection ?? internalSection;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [fallbackWhatsappUrl, setFallbackWhatsappUrl] = useState<string | null>(
    null,
  );
  const [copiedFallback, setCopiedFallback] = useState(false);
  const [confirmation, setConfirmation] = useState<CampSuccessResponse | null>(
    null,
  );

  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const formLoadedAtRef = useRef<number>(Date.now());
  const prevActiveSectionRef = useRef<CampSection | undefined>(activeSection);

  const turnstileSiteKey = (
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""
  ).trim();

  useEffect(() => {
    formLoadedAtRef.current = Date.now();
  }, []);

  // If the parent explicitly switches activeSection (e.g., clicking WCWO button after submitting ADC Smiles),
  // reveal the form again pre-selected to the newly chosen mission.
  useEffect(() => {
    if (
      activeSection !== undefined &&
      prevActiveSectionRef.current !== undefined &&
      activeSection !== prevActiveSectionRef.current
    ) {
      setInternalSection(activeSection);
      setConfirmation(null);
      setFormError(null);
      setFieldErrors({});
    }
    prevActiveSectionRef.current = activeSection;
  }, [activeSection]);

  // Optional Cloudflare Turnstile widget setup when NEXT_PUBLIC_TURNSTILE_SITE_KEY is configured
  useEffect(() => {
    if (!turnstileSiteKey || confirmation) {
      return;
    }

    let cancelled = false;
    const win = window as TurnstileWindow;

    const mountWidget = () => {
      if (cancelled || !turnstileContainerRef.current || !win.turnstile) {
        return;
      }
      if (turnstileWidgetIdRef.current) {
        return;
      }
      turnstileWidgetIdRef.current = win.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: turnstileSiteKey,
          theme: "light",
          callback: (token: string) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(""),
          "error-callback": () => setTurnstileToken(""),
        },
      );
    };

    if (win.turnstile) {
      mountWidget();
    } else {
      let script = document.getElementById(
        TURNSTILE_SCRIPT_ID,
      ) as HTMLScriptElement | null;
      if (!script) {
        script = document.createElement("script");
        script.id = TURNSTILE_SCRIPT_ID;
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener("load", mountWidget);
      return () => {
        cancelled = true;
        script?.removeEventListener("load", mountWidget);
        if (turnstileWidgetIdRef.current && win.turnstile) {
          win.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && win.turnstile) {
        win.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [turnstileSiteKey, confirmation]);

  const handleSectionSelect = useCallback(
    (next: CampSection) => {
      setInternalSection(next);
      onSectionChange?.(next);
      setFormError(null);
    },
    [onSectionChange],
  );

  const normalizedPhoneDigits = normalizePhoneHint(phone);
  const phoneLooksValid = /^[6-9]\d{9}$/.test(normalizedPhoneDigits);

  const fallbackPlainText = buildClientCampFallbackMessage({
    section,
    name,
    phone,
    location,
    preferredDate,
    notes,
  });

  const computedFallbackWhatsApp =
    fallbackWhatsappUrl ?? buildWhatsAppUrl(fallbackPlainText);

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(fallbackPlainText);
      setCopiedFallback(true);
      showToast({
        variant: "info",
        title: "Camp details copied",
        description: "Paste them directly in WhatsApp or SMS to +91 95050 61316.",
      });
      setTimeout(() => setCopiedFallback(false), 2500);
    } catch {
      showToast({
        variant: "info",
        title: "Use WhatsApp button below",
        description: "Clipboard access was blocked by the browser.",
      });
    }
  };

  const handleReset = () => {
    setConfirmation(null);
    setName("");
    setPhone("");
    setLocation("");
    setPreferredDate("");
    setNotes("");
    setWebsite("");
    setFieldErrors({});
    setFormError(null);
    setFallbackWhatsappUrl(null);
    setTurnstileToken("");
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    // Lightweight inline client check before hitting API
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your name, school, or organization.";
    }
    if (!/^[6-9]\d{9}$/.test(normalizedPhoneDigits)) {
      nextErrors.phone =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }
    if (location.trim().length < 4) {
      nextErrors.location =
        "Please include the camp venue, area, mandal, or district.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError("Please review the highlighted fields and try again.");
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});
    setFallbackWhatsappUrl(null);

    try {
      const payload: Record<string, unknown> = {
        section,
        name: name.trim(),
        phone: phone.trim(),
        location: location.trim(),
        preferredDate: preferredDate.trim(),
        notes: notes.trim(),
        website,
        formLoadedAt: formLoadedAtRef.current,
      };
      if (turnstileToken) {
        payload.turnstileToken = turnstileToken;
      }

      const response = await fetch("/api/camp-request", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | CampSuccessResponse
        | CampErrorResponse
        | null;

      if (!response.ok || !data || !data.ok) {
        const errData = data && !data.ok ? data : null;
        const message =
          errData?.error ??
          (response.status === 429
            ? "Too many camp requests right now. Please wait a minute or share directly on WhatsApp."
            : "We could not submit your camp request right now. Please copy your details or send via WhatsApp below.");

        if (errData?.fieldErrors) {
          setFieldErrors(errData.fieldErrors);
        }
        if (errData?.whatsappFallbackUrl) {
          setFallbackWhatsappUrl(errData.whatsappFallbackUrl);
        }
        setFormError(message);

        const win = window as TurnstileWindow;
        if (turnstileWidgetIdRef.current && win.turnstile) {
          win.turnstile.reset(turnstileWidgetIdRef.current);
          setTurnstileToken("");
        }

        showToast({
          variant: "error",
          title: "Camp request not sent",
          description: message,
        });
        return;
      }

      setConfirmation(data);
      showToast({
        variant: "success",
        title: `${data.section} Camp Request Logged`,
        description: `Reference ${data.referenceId} · Our outreach team will follow up.`,
      });
    } catch {
      const message =
        "Network error while contacting the outreach tracker. Use the WhatsApp or Copy buttons below so your request reaches us.";
      setFormError(message);
      showToast({
        variant: "error",
        title: "Connection issue",
        description: message,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    const summaryEntries: Array<{ label: string; value: string }> = [
      { label: "Date", value: confirmation.sheetRow.Date },
      { label: "Name", value: confirmation.sheetRow.Name },
      {
        label: "Phone",
        value: confirmation.sheetRow.Phone.replace(/^'/, "+91 "),
      },
      { label: "Location", value: confirmation.sheetRow.Location },
      {
        label: "Preferred Date / Notes",
        value:
          confirmation.sheetRow["Preferred Date / Notes"] ||
          "Flexible · Team to coordinate",
      },
      { label: "Status", value: confirmation.sheetRow.Status },
    ];

    return (
      <div
        className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
        data-testid="camp-request-confirmation"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                {confirmation.section} · Camp Request Confirmed
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#00218F]">
                Reference {confirmation.referenceId}
              </h3>
            </div>
          </div>
          <span className="inline-flex items-center rounded-full border border-[#00218F]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#00218F]">
            100% Free Community Camp
          </span>
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-[#1E293B]">
          {confirmation.message}
        </p>

        {confirmation.mode === "local-preview" ? (
          <div
            role="status"
            className="mt-4 rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-3 text-sm leading-relaxed text-amber-950"
          >
            <strong className="font-semibold">Local Preview Mode:</strong>{" "}
            Live Google Sheets webhook is not connected in this preview
            environment. Your 6-column tracker payload was validated cleanly—tap{" "}
            <strong>Share on WhatsApp</strong> below to reach the outreach
            desk directly.
          </div>
        ) : null}

        <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {summaryEntries.map((entry) => (
            <div
              key={entry.label}
              className="rounded-xl border border-slate-200 bg-white p-3.5"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
                {entry.label}
              </dt>
              <dd className="mt-1 break-words text-sm font-medium text-[#0F172A]">
                {entry.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={confirmation.whatsappFallbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0171E3] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005BB8]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Share Camp Request on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#00218F]/25 bg-white px-5 py-3 text-sm font-semibold text-[#00218F] transition-colors hover:border-[#00218F] hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Submit Another Camp Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
      <div className="border-b border-slate-200 pb-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#00218F]/15 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#00218F]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#0171E3]" aria-hidden="true" />
          Free Community &amp; School Camp Request
        </span>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#00218F]">
          Invite Our Medical &amp; Dental Outreach Team
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
          Select the program that fits your community. All screenings, awareness
          sessions, and coordination are conducted free of charge.
        </p>
      </div>

      {/* Dual Mission Toggle */}
      <div
        role="group"
        aria-label="Select outreach camp program"
        className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => handleSectionSelect("ADC Smiles")}
          aria-pressed={section === "ADC Smiles"}
          className={`flex min-h-[64px] items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
            section === "ADC Smiles"
              ? "border-[#0171E3] bg-white ring-2 ring-[#0171E3]/20"
              : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white"
          }`}
        >
          <span
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
              section === "ADC Smiles"
                ? "bg-[#0171E3] text-white"
                : "bg-slate-100 text-[#00218F]"
            }`}
          >
            <School className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-sm font-bold text-[#00218F]">
              ADC Smiles
            </span>
            <span className="mt-0.5 block text-xs leading-snug text-[#475569]">
              School &amp; Children&apos;s Dental Camps
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleSectionSelect("WCWO")}
          aria-pressed={section === "WCWO"}
          className={`flex min-h-[64px] items-start gap-3 rounded-xl border p-4 text-left transition-colors ${
            section === "WCWO"
              ? "border-[#0171E3] bg-white ring-2 ring-[#0171E3]/20"
              : "border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white"
          }`}
        >
          <span
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
              section === "WCWO"
                ? "bg-[#0171E3] text-white"
                : "bg-slate-100 text-[#00218F]"
            }`}
          >
            <HeartHandshake className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block font-display text-sm font-bold text-[#00218F]">
              WCWO
            </span>
            <span className="mt-0.5 block text-xs leading-snug text-[#475569]">
              Community Health &amp; Medical Camps
            </span>
          </span>
        </button>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        {/* Hidden Honeypot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor={`${formId}-website`}>Website</label>
          <input
            id={`${formId}-website`}
            name="website"
            type="text"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${formId}-name`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Name / School / Organization{" "}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              required
              autoComplete="organization"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
              placeholder={
                section === "ADC Smiles"
                  ? "e.g., ZPHS High School / Principal Name"
                  : "e.g., Resident Welfare Assoc. / Coordinator"
              }
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? `${formId}-name-err` : undefined}
              className={`mt-1.5 block min-h-[48px] w-full rounded-xl border bg-white px-4 py-3 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors ${
                fieldErrors.name
                  ? "border-red-500 focus:border-red-600"
                  : "border-slate-300 focus:border-[#0171E3]"
              }`}
            />
            {fieldErrors.name ? (
              <p
                id={`${formId}-name-err`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${formId}-phone`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              10-Digit Indian Mobile{" "}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative mt-1.5">
              <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-sm font-semibold text-[#475569]">
                +91
              </span>
              <input
                id={`${formId}-phone`}
                name="phone"
                type="tel"
                inputMode="numeric"
                required
                autoComplete="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (fieldErrors.phone) {
                    setFieldErrors((prev) => ({ ...prev, phone: "" }));
                  }
                }}
                placeholder="98480 12345"
                aria-invalid={Boolean(fieldErrors.phone)}
                aria-describedby={`${formId}-phone-hint`}
                className={`block min-h-[48px] w-full rounded-xl border bg-white py-3 pl-12 pr-4 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors ${
                  fieldErrors.phone
                    ? "border-red-500 focus:border-red-600"
                    : "border-slate-300 focus:border-[#0171E3]"
                }`}
              />
            </div>
            {fieldErrors.phone ? (
              <p
                id={`${formId}-phone-hint`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {fieldErrors.phone}
              </p>
            ) : (
              <p
                id={`${formId}-phone-hint`}
                className={`mt-1.5 text-xs ${
                  phone.length > 0 && phoneLooksValid
                    ? "font-medium text-emerald-700"
                    : "text-[#475569]"
                }`}
              >
                {phone.length > 0 && phoneLooksValid
                  ? "Valid 10-digit Indian mobile format."
                  : "Enter a reachable 10-digit mobile starting with 6, 7, 8, or 9."}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor={`${formId}-location`}
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Venue / Area / Mandal &amp; District{" "}
            <span className="text-red-600" aria-hidden="true">
              *
            </span>
          </label>
          <div className="relative mt-1.5">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400"
              aria-hidden="true"
            />
            <input
              id={`${formId}-location`}
              name="location"
              type="text"
              required
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                if (fieldErrors.location) {
                  setFieldErrors((prev) => ({ ...prev, location: "" }));
                }
              }}
              placeholder="e.g., ZPHS Amberpet, Musheerabad Mandal, Hyderabad"
              aria-invalid={Boolean(fieldErrors.location)}
              aria-describedby={
                fieldErrors.location ? `${formId}-location-err` : undefined
              }
              className={`block min-h-[48px] w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors ${
                fieldErrors.location
                  ? "border-red-500 focus:border-red-600"
                  : "border-slate-300 focus:border-[#0171E3]"
              }`}
            />
          </div>
          {fieldErrors.location ? (
            <p
              id={`${formId}-location-err`}
              className="mt-1.5 text-xs font-medium text-red-700"
            >
              {fieldErrors.location}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${formId}-date`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Preferred Date{" "}
              <span className="font-normal text-[#475569]">(Optional)</span>
            </label>
            <div className="relative mt-1.5">
              <Calendar
                className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400"
                aria-hidden="true"
              />
              <input
                id={`${formId}-date`}
                name="preferredDate"
                type="text"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                placeholder="e.g., Next Saturday morning"
                className="block min-h-[48px] w-full rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-4 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0171E3]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={`${formId}-notes`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Expected Attendees &amp; Notes{" "}
              <span className="font-normal text-[#475569]">(Optional)</span>
            </label>
            <input
              id={`${formId}-notes`}
              name="notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g., ~150 students, classes 1–8"
              className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0171E3]"
            />
          </div>
        </div>

        {turnstileSiteKey ? (
          <div className="pt-1">
            <div className="origin-left scale-[0.85] sm:scale-100">
              <div ref={turnstileContainerRef} />
            </div>
          </div>
        ) : null}

        {formError ? (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-red-600"
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-red-900">{formError}</p>
                <p className="mt-1 text-xs leading-relaxed text-red-800">
                  You never hit a dead end—copy your request or send it directly
                  to our outreach desk on WhatsApp.
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyFallback}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#00218F] transition-colors hover:bg-slate-50"
                  >
                    {copiedFallback ? (
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {copiedFallback ? "Copied Details" : "Copy Request Details"}
                  </button>
                  <a
                    href={computedFallbackWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0171E3] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005BB8]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Send on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0171E3] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#005BB8] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting Request...
              </>
            ) : (
              <>Request Free {section} Camp</>
            )}
          </button>
          <a
            href="tel:+919505061316"
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-semibold text-[#00218F] hover:text-[#0171E3]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Or call +91 95050 61316
          </a>
        </div>
      </form>
    </div>
  );
}
