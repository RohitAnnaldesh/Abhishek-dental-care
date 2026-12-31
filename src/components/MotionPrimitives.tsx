"use client";

import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* -------------------------------------------------------------------------- */
/*  Reveal                                                                     */
/* -------------------------------------------------------------------------- */

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * `useReducedMotion()` that is always `false` until after mount, so the first
 * client render matches the server HTML (no hydration mismatch), then flips to
 * the user's real preference.
 */
export function useSafeReducedMotion(): boolean {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted && Boolean(reduce);
}

/** GPU-only (transform + opacity) scroll reveal. Resolves instantly under reduced motion. */
export function Reveal({ children, className, delay = 0, y = 24 }: RevealProps) {
  const reduce = useSafeReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={reduce ? { opacity: 1, y: 0 } : undefined}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  AnimatedCounter                                                            */
/* -------------------------------------------------------------------------- */

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

function formatNumber(n: number, decimals: number): string {
  return n.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/** Counts up once when scrolled into view; shows the final value immediately under reduced motion. */
export function AnimatedCounter({
  value,
  suffix = "",
  decimals = 0,
  duration = 1.8,
}: AnimatedCounterProps) {
  const reduce = useSafeReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const [current, setCurrent] = useState(value);
  const armed = useRef(false);

  // Server + no-JS render the final value; once hydrated (and motion is allowed)
  // reset to 0 before paint so the count-up can start when scrolled into view.
  useLayoutEffect(() => {
    if (reduce) {
      setCurrent(value);
      return;
    }
    if (!armed.current) {
      armed.current = true;
      setCurrent(0);
    }
  }, [reduce, value]);

  useEffect(() => {
    if (reduce || !inView) return;
    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT,
      onUpdate: (latest) => setCurrent(latest),
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  const final = `${formatNumber(value, decimals)}${suffix}`;

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{final}</span>
      <span aria-hidden="true">{`${formatNumber(current, decimals)}${suffix}`}</span>
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Toasts                                                                     */
/* -------------------------------------------------------------------------- */

type ToastVariant = "success" | "error" | "info";

interface ToastOptions {
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastItem extends ToastOptions {
  id: number;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (opts: ToastOptions) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const TOAST_DURATION_MS = 5000;

const VARIANT_STYLES: Record<ToastVariant, { bar: string; icon: string }> = {
  success: { bar: "bg-emerald-600", icon: "text-emerald-700" },
  error: { bar: "bg-red-600", icon: "text-red-700" },
  info: { bar: "bg-[#0171E3]", icon: "text-[#00218F]" },
};

function VariantIcon({ variant }: { variant: ToastVariant }) {
  const cls = `h-5 w-5 shrink-0 ${VARIANT_STYLES[variant].icon}`;
  if (variant === "success") return <CheckCircle2 className={cls} aria-hidden="true" />;
  if (variant === "error") return <AlertCircle className={cls} aria-hidden="true" />;
  return <Info className={cls} aria-hidden="true" />;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const reduce = useSafeReducedMotion();
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const nextId = useRef(1);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer) clearTimeout(timer);
    timers.current.delete(id);
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (opts: ToastOptions) => {
      const id = nextId.current++;
      const item: ToastItem = { ...opts, id, variant: opts.variant ?? "info" };
      setToasts((prev) => [...prev.slice(-3), item]);
      timers.current.set(
        id,
        setTimeout(() => dismiss(id), TOAST_DURATION_MS),
      );
    },
    [dismiss],
  );

  useEffect(() => {
    const map = timers.current;
    return () => {
      map.forEach((timer) => clearTimeout(timer));
      map.clear();
    };
  }, []);

  const value = useMemo<ToastContextValue>(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-label="Notifications"
        className="pointer-events-none fixed inset-x-3 top-[72px] z-[70] flex flex-col gap-3 sm:inset-x-auto sm:bottom-6 sm:right-6 sm:top-auto sm:w-[380px]"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              layout={!reduce}
              role={toast.variant === "error" ? "alert" : "status"}
              initial={reduce ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: EASE_OUT }}
              className="pointer-events-auto relative flex items-start gap-3 overflow-hidden rounded-xl border border-slate-200 bg-white py-4 pl-5 pr-3 shadow-xl shadow-slate-900/10"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 w-1 ${VARIANT_STYLES[toast.variant].bar}`}
              />
              <VariantIcon variant={toast.variant} />
              <div className="min-w-0 flex-1">
                <p className="font-display text-[15px] font-bold leading-snug text-[#00218F]">
                  {toast.title}
                </p>
                {toast.description ? (
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    {toast.description}
                  </p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                aria-label="Dismiss notification"
                className="-my-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#00218F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0171E3]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

/** Returns `{ showToast }`. Safe no-op outside a provider so pages never crash. */
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  return ctx ?? { showToast: () => undefined };
}
