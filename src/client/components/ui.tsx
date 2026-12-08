/**
 * Chrome primitives, styled to the platform design system.
 * No raw hex, font or pixel value lives here — everything resolves through the
 * theme tokens in styles.css so one file rebrands the whole app.
 */
import type { ButtonHTMLAttributes, InputHTMLAttributes, ReactNode, TextareaHTMLAttributes } from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger";

// 28px, 8px corners, never a pill. The tighter left padding is an optical fix
// for a leading icon, so it applies only when there is one.
const VARIANTS: Record<Variant, string> = {
  primary: "bg-primary text-on-primary shadow-solid hover:bg-primary-hover has-[>svg:first-child]:pl-1.5",
  secondary: "bg-surface text-foreground shadow-raised hover:bg-sunken has-[>svg:first-child]:pl-1.5",
  ghost: "text-muted hover:bg-sunken hover:text-foreground",
  danger: "bg-danger-tint text-danger hover:bg-danger-solid hover:text-on-accent",
};

/** The button look, for an `<a>` or a file `<label>` that acts as one. */
export function buttonClass(variant: Variant = "secondary") {
  return `inline-flex h-7 shrink-0 cursor-pointer items-center justify-center gap-x-1.5 whitespace-nowrap rounded-sm px-2 text-sm font-medium
    transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-50 ${VARIANTS[variant]}`;
}

export function Button({
  variant = "secondary",
  className = "",
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button {...rest} className={`${buttonClass(variant)} ${className}`} />;
}

/** A group title on a page or inside a card (label): 13px, sentence case. */
export function SectionLabel({ children }: { children: ReactNode }) {
  return <div className="section-label">{children}</div>;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-md bg-surface shadow-edge ${className}`}>{children}</div>;
}

/** A titled zone inside a card. Every zone after the first draws a divider. */
export function Zone({
  label,
  action,
  children,
  first = false,
}: {
  label: string;
  action?: ReactNode;
  children: ReactNode;
  first?: boolean;
}) {
  return (
    <div className={`p-5 ${first ? "" : "border-t border-border"}`}>
      <div className="mb-3 flex min-h-7 items-center justify-between gap-3">
        <h2 className="text-[0.9375rem] font-semibold">{label}</h2>
        {action}
      </div>
      {children}
    </div>
  );
}

/** A fact. Quiet by construction: 20px, 4px corners, no border. */
export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-5 items-center whitespace-nowrap rounded-xs bg-sunken px-2 text-[0.8125rem] leading-5 text-muted">
      {children}
    </span>
  );
}

/** A signal: tint fill, same-hue text at medium weight, no border. */
export function Badge({ tone, children }: { tone: "success" | "warning" | "danger"; children: ReactNode }) {
  const tones = {
    success: "bg-success-tint text-success",
    warning: "bg-warning-tint text-warning",
    danger: "bg-danger-tint text-danger",
  } as const;
  return (
    <span className={`inline-flex h-5 items-center whitespace-nowrap rounded-full px-2 text-[0.8125rem] font-medium leading-5 ${tones[tone]}`}>
      {children}
    </span>
  );
}

/**
 * A choice that toggles on and off (a format to include, a category filter).
 * The chosen one is a neutral fill with an ink ring, never the accent.
 */
export function toggleClass(on: boolean) {
  return `inline-flex h-7 items-center whitespace-nowrap rounded-sm px-2 text-[0.8125rem] transition-colors duration-150 ${
    on
      ? "bg-sunken font-medium text-foreground shadow-[inset_0_0_0_1px_var(--ring)]"
      : "bg-surface text-muted shadow-edge hover:bg-sunken hover:text-foreground"
  }`;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="section-label">{label}</span>
      {children}
      {hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  );
}

// Fields: white with an inset ring; focus thickens it to ink with a halo, so
// nothing shifts by a pixel.
const CONTROL =
  "w-full rounded-sm bg-surface px-3 text-[0.9375rem] text-foreground shadow-edge transition-shadow " +
  "placeholder:text-faint focus:shadow-[inset_0_0_0_1px_var(--ring),0_0_0_3px_var(--ring-halo)] focus:outline-none";

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${CONTROL} h-8 ${props.className ?? ""}`} />;
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${CONTROL} py-2 ${props.className ?? ""}`} />;
}

/**
 * Borderless by design — an empty bordered box reads as a broken component.
 * The border earns its place only once there are rows to contain.
 */
export function EmptyState({ title, action }: { title: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <p className="max-w-sm text-sm text-muted">{title}</p>
      {action}
    </div>
  );
}

/** Loading is the shape of the answer: bars where the content will be. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`skeleton block rounded-full ${className}`} />;
}

/** View switcher: the active segment is raised white on a sunken track, never an ink fill. */
export function Segmented<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T;
  options: Array<{ value: T; label: string }>;
  onChange: (v: T) => void;
}) {
  return (
    <div className="inline-flex h-7 items-center gap-0.5 rounded-sm bg-sunken p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          aria-pressed={value === o.value}
          className={`h-6 rounded-[0.375rem] px-2 text-[0.8125rem] font-medium transition-colors duration-150 ${
            value === o.value ? "bg-surface text-foreground shadow-raised" : "text-muted hover:text-foreground"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Spinner({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 text-[0.8125rem] text-muted">
      <span className="size-3 animate-spin rounded-full border-2 border-border border-t-primary" aria-hidden />
      {label}
    </div>
  );
}
