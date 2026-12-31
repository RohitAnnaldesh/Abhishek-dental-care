"use client";

import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { useToast } from "@/components/MotionPrimitives";
import {
  buildWhatsAppUrl,
  CLINIC,
  CORE_TREATMENTS,
  TREATMENT_TIME_SLOTS,
  type TreatmentTimeSlot,
} from "@/data/clinic-data";

export interface BookingFormProps {
  selectedTreatment?: string;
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

interface BookingSuccessResponse {
  ok: true;
  bookingRef: string;
  paymentMode: "Pay at Clinic";
  summary: BookingSummary;
  whatsappUrl: string;
}

interface BookingErrorResponse {
  ok: false;
  error?: string;
  fieldErrors?: Record<string, string>;
  whatsappUrl?: string;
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

function getTodayIsoIST(): string {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === "year")?.value ?? "2026";
  const month = parts.find((p) => p.type === "month")?.value ?? "01";
  const day = parts.find((p) => p.type === "day")?.value ?? "01";
  return `${year}-${month}-${day}`;
}

function isSundayIso(isoDate: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return false;
  }
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.getUTCDay() === 0;
}

function getNextWorkingDateIsoIST(): string {
  const today = getTodayIsoIST();
  if (!isSundayIso(today)) {
    return today;
  }
  const [y, m, d] = today.split("-").map(Number);
  const monday = new Date(Date.UTC(y, m - 1, d + 1));
  const yy = monday.getUTCFullYear();
  const mm = String(monday.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(monday.getUTCDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

function resolveTreatmentName(input?: string): string {
  const fallback = CORE_TREATMENTS[0]?.name ?? "Dental Consultation";
  if (!input || !input.trim()) {
    return fallback;
  }
  const target = input.trim().toLowerCase();
  const exact = CORE_TREATMENTS.find(
    (t) => t.name.toLowerCase() === target || t.id.toLowerCase() === target,
  );
  if (exact) {
    return exact.name;
  }
  const partial = CORE_TREATMENTS.find(
    (t) =>
      t.name.toLowerCase().includes(target) ||
      target.includes(t.name.toLowerCase()),
  );
  return partial ? partial.name : fallback;
}

function normalizePhoneDigits(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function BookingForm({ selectedTreatment }: BookingFormProps) {
  const formId = useId();
  const { showToast } = useToast();

  const [todayMin, setTodayMin] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [treatment, setTreatment] = useState<string>(() =>
    resolveTreatmentName(selectedTreatment),
  );
  const [preferredDate, setPreferredDate] = useState<string>("");
  const [timeSlot, setTimeSlot] = useState<TreatmentTimeSlot>(
    TREATMENT_TIME_SLOTS[0],
  );
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [fallbackWhatsappUrl, setFallbackWhatsappUrl] = useState<string | null>(
    null,
  );
  const [copiedFallback, setCopiedFallback] = useState(false);
  const [confirmation, setConfirmation] =
    useState<BookingSuccessResponse | null>(null);

  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const formLoadedAtRef = useRef<number>(Date.now());

  const turnstileSiteKey = (
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? ""
  ).trim();

  // Initialize IST date defaults on mount to avoid SSR/client hydration drift
  useEffect(() => {
    formLoadedAtRef.current = Date.now();
    const today = getTodayIsoIST();
    setTodayMin(today);
    setPreferredDate((prev) => prev || getNextWorkingDateIsoIST());
  }, []);

  // Sync treatment dropdown whenever user clicks a treatment from SymptomSelector or query param
  useEffect(() => {
    if (selectedTreatment) {
      setTreatment(resolveTreatmentName(selectedTreatment));
      setConfirmation(null);
      setFormError(null);
    }
  }, [selectedTreatment]);

  // Optional Turnstile mount when configured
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

  const sundaySelected = preferredDate ? isSundayIso(preferredDate) : false;
  const normalizedPhone = normalizePhoneDigits(phone);

  const fallbackDetailsText = [
    `Hello ${CLINIC.name},`,
    "I would like to book an appointment (Pay at Clinic).",
    "",
    `Patient: ${name.trim() || "Not provided"}`,
    `Mobile: ${phone.trim() || "Not provided"}`,
    `Treatment: ${treatment}`,
    `Preferred Date: ${preferredDate || "Not selected"}`,
    `Time Slot: ${timeSlot}`,
    `Payment Mode: Pay at Clinic`,
    ...(notes.trim() ? [`Notes: ${notes.trim()}`] : []),
  ].join("\n");

  const effectiveFallbackWhatsApp =
    fallbackWhatsappUrl ?? buildWhatsAppUrl(fallbackDetailsText);

  const handleCopyFallback = async () => {
    try {
      await navigator.clipboard.writeText(fallbackDetailsText);
      setCopiedFallback(true);
      showToast({
        variant: "info",
        title: "Booking details copied",
        description: `Send directly to ${CLINIC.phoneDisplay} on WhatsApp.`,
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
    setNotes("");
    setWebsite("");
    setFieldErrors({});
    setFormError(null);
    setFallbackWhatsappUrl(null);
    setTurnstileToken("");
    setPreferredDate(getNextWorkingDateIsoIST());
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) {
      return;
    }

    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = "Please enter your full name.";
    }
    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      nextErrors.phone =
        "Enter a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.";
    }
    if (!preferredDate) {
      nextErrors.preferredDate = "Please select your preferred appointment date.";
    } else if (isSundayIso(preferredDate)) {
      nextErrors.preferredDate =
        "Clinic is closed on Sundays. Please choose Monday–Saturday.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setFormError(
        nextErrors.preferredDate ??
          "Please check the highlighted fields and try again.",
      );
      return;
    }

    setSubmitting(true);
    setFormError(null);
    setFieldErrors({});
    setFallbackWhatsappUrl(null);

    try {
      const payload: Record<string, unknown> = {
        name: name.trim(),
        phone: phone.trim(),
        treatment,
        preferredDate,
        timeSlot,
        paymentMode: "Pay at Clinic",
        notes: notes.trim(),
        website,
        formLoadedAt: formLoadedAtRef.current,
      };
      if (turnstileToken) {
        payload.turnstileToken = turnstileToken;
      }

      const response = await fetch("/api/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as
        | BookingSuccessResponse
        | BookingErrorResponse
        | null;

      if (!response.ok || !data || !data.ok) {
        const errData = data && !data.ok ? data : null;
        const message =
          errData?.error ??
          (response.status === 429
            ? "Too many booking requests right now. Please wait a minute or confirm directly on WhatsApp."
            : "We could not complete your booking automatically. Please confirm directly on WhatsApp below.");

        if (errData?.fieldErrors) {
          setFieldErrors(errData.fieldErrors);
        }
        if (errData?.whatsappUrl) {
          setFallbackWhatsappUrl(errData.whatsappUrl);
        }
        setFormError(message);

        const win = window as TurnstileWindow;
        if (turnstileWidgetIdRef.current && win.turnstile) {
          win.turnstile.reset(turnstileWidgetIdRef.current);
          setTurnstileToken("");
        }

        showToast({
          variant: "error",
          title: "Appointment not submitted",
          description: message,
        });
        return;
      }

      setConfirmation(data);
      showToast({
        variant: "success",
        title: "Appointment Request Received",
        description: `${data.bookingRef} · Pay at Clinic`,
      });
    } catch {
      const message =
        "Network error while submitting your booking. Tap below to confirm your appointment directly on WhatsApp.";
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
    const { summary } = confirmation;
    return (
      <div
        className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
        data-testid="booking-confirmation"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0171E3]">
                Appointment Slot Requested
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#00218F]">
                Ref {confirmation.bookingRef}
              </h3>
            </div>
          </div>
          <span className="inline-flex items-center rounded-full border border-[#00218F]/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#00218F]">
            {confirmation.paymentMode}
          </span>
        </div>

        <p className="mt-5 text-[15px] leading-relaxed text-[#1E293B]">
          Thank you,{" "}
          <strong className="font-semibold text-[#00218F]">
            {summary.name}
          </strong>
          . Your visit details at{" "}
          <strong className="font-semibold text-[#0F172A]">
            {CLINIC.name}
          </strong>{" "}
          are ready. No online payment is required—tap below to send instant
          confirmation on WhatsApp.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
              Treatment
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
              {summary.treatment}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
              Preferred Date &amp; Slot
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
              {summary.preferredDate} · {summary.timeSlot}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
              Patient Mobile
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#0F172A]">
              +91 {summary.phone}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#475569]">
              Payment Policy
            </dt>
            <dd className="mt-1 text-sm font-semibold text-[#00218F]">
              {summary.paymentMode} · Transparent Fees
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={confirmation.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0171E3] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005BB8]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Confirm on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#00218F]/25 bg-white px-5 py-3 text-sm font-semibold text-[#00218F] transition-colors hover:border-[#00218F] hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Book Another Visit
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
      <div className="border-b border-slate-200 pb-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#00218F]/20 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#00218F]">
          <ShieldCheck
            className="h-3.5 w-3.5 text-[#0171E3]"
            aria-hidden="true"
          />
          Pay at Clinic · No Online Payment
        </span>
        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#00218F]">
          Schedule Your Appointment
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
          Open Monday–Saturday, 9:00 AM – 9:30 PM (Sunday Closed). Clear
          diagnosis and ethical fees explained before any procedure.
        </p>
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
              Full Name{" "}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (fieldErrors.name) {
                  setFieldErrors((prev) => ({ ...prev, name: "" }));
                }
              }}
              placeholder="Patient full name"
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
                aria-describedby={
                  fieldErrors.phone ? `${formId}-phone-err` : undefined
                }
                className={`block min-h-[48px] w-full rounded-xl border bg-white py-3 pl-12 pr-4 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors ${
                  fieldErrors.phone
                    ? "border-red-500 focus:border-red-600"
                    : "border-slate-300 focus:border-[#0171E3]"
                }`}
              />
            </div>
            {fieldErrors.phone ? (
              <p
                id={`${formId}-phone-err`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {fieldErrors.phone}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${formId}-treatment`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Treatment / Reason for Visit{" "}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <select
              id={`${formId}-treatment`}
              name="treatment"
              value={treatment}
              onChange={(e) => setTreatment(e.target.value)}
              className="mt-1.5 block min-h-[48px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0F172A] transition-colors focus:border-[#0171E3]"
            >
              {CORE_TREATMENTS.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${formId}-date`}
              className="block text-sm font-semibold text-[#0F172A]"
            >
              Preferred Date (Mon–Sat){" "}
              <span className="text-red-600" aria-hidden="true">
                *
              </span>
            </label>
            <div className="relative mt-1.5">
              <Calendar
                className="pointer-events-none absolute left-3.5 top-3.5 h-5 w-5 text-slate-400"
                aria-hidden="true"
              />
              <input
                id={`${formId}-date`}
                name="preferredDate"
                type="date"
                required
                min={todayMin || undefined}
                value={preferredDate}
                onChange={(e) => {
                  setPreferredDate(e.target.value);
                  if (fieldErrors.preferredDate) {
                    setFieldErrors((prev) => ({ ...prev, preferredDate: "" }));
                  }
                }}
                aria-invalid={Boolean(fieldErrors.preferredDate || sundaySelected)}
                aria-describedby={
                  sundaySelected || fieldErrors.preferredDate
                    ? `${formId}-date-err`
                    : undefined
                }
                className={`block min-h-[48px] w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-base text-[#0F172A] transition-colors ${
                  sundaySelected || fieldErrors.preferredDate
                    ? "border-red-500 focus:border-red-600"
                    : "border-slate-300 focus:border-[#0171E3]"
                }`}
              />
            </div>
            {sundaySelected ? (
              <p
                id={`${formId}-date-err`}
                role="alert"
                className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-red-700"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Clinic is closed on Sundays. Please choose Monday–Saturday.
              </p>
            ) : fieldErrors.preferredDate ? (
              <p
                id={`${formId}-date-err`}
                className="mt-1.5 text-xs font-medium text-red-700"
              >
                {fieldErrors.preferredDate}
              </p>
            ) : null}
          </div>
        </div>

        {/* Time Slot Radio Cards */}
        <fieldset>
          <legend className="flex items-center gap-1.5 text-sm font-semibold text-[#0F172A]">
            <Clock className="h-4 w-4 text-[#0171E3]" aria-hidden="true" />
            Preferred Time Slot (Mon–Sat, 9:00 AM – 9:30 PM)
          </legend>
          <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {TREATMENT_TIME_SLOTS.map((slot) => {
              const checked = timeSlot === slot;
              const [period, hours] = slot.split(" (");
              const cleanHours = hours ? hours.replace(")", "") : "";
              return (
                <label
                  key={slot}
                  className={`flex min-h-[56px] cursor-pointer flex-col justify-center rounded-xl border px-3.5 py-2.5 transition-colors ${
                    checked
                      ? "border-[#0171E3] bg-white ring-2 ring-[#0171E3]/20"
                      : "border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <input
                    type="radio"
                    name="timeSlot"
                    value={slot}
                    checked={checked}
                    onChange={() => setTimeSlot(slot)}
                    className="sr-only"
                  />
                  <span className="font-display text-sm font-bold text-[#00218F]">
                    {period}
                  </span>
                  {cleanHours ? (
                    <span className="mt-0.5 text-xs text-[#475569]">
                      {cleanHours}
                    </span>
                  ) : null}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor={`${formId}-notes`}
            className="block text-sm font-semibold text-[#0F172A]"
          >
            Symptoms or Notes{" "}
            <span className="font-normal text-[#475569]">(Optional)</span>
          </label>
          <textarea
            id={`${formId}-notes`}
            name="notes"
            rows={2}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., Sensitivity in lower right molar, or visiting with an elderly parent"
            className="mt-1.5 block min-h-[76px] w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-[#0F172A] placeholder:text-slate-400 transition-colors focus:border-[#0171E3]"
          />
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
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={effectiveFallbackWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg bg-[#0171E3] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005BB8]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Book via WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyFallback}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-red-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#00218F] transition-colors hover:bg-slate-50"
                  >
                    {copiedFallback ? (
                      <Check
                        className="h-3.5 w-3.5 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    {copiedFallback ? "Copied" : "Copy Details"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={submitting || sundaySelected}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl bg-[#0171E3] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#005BB8] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Requesting Slot...
              </>
            ) : (
              <>Confirm Appointment (Pay at Clinic)</>
            )}
          </button>

          <a
            href={CLINIC.phoneHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 text-sm font-semibold text-[#00218F] hover:text-[#0171E3]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {CLINIC.phoneDisplay}
          </a>
        </div>
      </form>
    </div>
  );
}
