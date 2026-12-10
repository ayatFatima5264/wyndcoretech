"use client";

import { useState } from "react";
import { Icon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { SERVICE_OPTIONS } from "@/lib/site";

type FieldErrors = Partial<
  Record<"name" | "email" | "service" | "message" | "consent", string>
>;

type Status = "idle" | "submitting" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const fieldBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-brand-ink outline-none transition-colors placeholder:text-brand-muted/80 focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [serverMessage, setServerMessage] = useState<string>("");

  function validate(form: HTMLFormElement): FieldErrors {
    const data = new FormData(form);
    const errors: FieldErrors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const consent = data.get("consent");

    if (name.length < 2) {
      errors.name = "Please enter your full name.";
    }
    if (!emailPattern.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!service) {
      errors.service = "Please choose a topic.";
    }
    if (message.length < 10) {
      errors.message = "Please add a little more detail (at least 10 characters).";
    }
    if (!consent) {
      errors.consent = "Please confirm you agree to our privacy policy.";
    }
    return errors;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const errors = validate(form);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setServerMessage("");
      setStatus("idle");
      const firstKey = Object.keys(errors)[0];
      const firstField = form.querySelector<HTMLElement>(
        `[name="${firstKey}"]`,
      );
      firstField?.focus();
      return;
    }

    setFieldErrors({});
    setStatus("submitting");
    setServerMessage("");

    const data = new FormData(form);
    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      company: String(data.get("company") ?? ""),
      phone: String(data.get("phone") ?? ""),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? ""),
      consent: Boolean(data.get("consent")),
      website: String(data.get("website") ?? ""),
    };

    if (payload.website) {
      setStatus("success");
      form.reset();
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; message?: string; errors?: FieldErrors }
        | null;

      if (!response.ok || !result?.ok) {
        setFieldErrors(result?.errors ?? {});
        setServerMessage(
          result?.message ??
            "We could not send your message right now. Please try again in a moment.",
        );
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setServerMessage(
        "A network error stopped your message from sending. Please check your connection and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-3xl border border-brand-teal/30 bg-white p-8 text-center shadow-soft sm:p-10">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-teal-soft text-brand-teal">
          <Icon name="check" className="h-7 w-7" />
        </span>
        <h3 className="mt-5 font-display text-2xl font-semibold text-brand-ink">
          Thank you for reaching out.
        </h3>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-brand-grey">
          Your message has been received. A member of the Wyndcore team will
          review it and respond using the details you provided.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-brand-divider bg-white p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          htmlFor="name"
          error={fieldErrors.name}
          required
        >
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "name-error" : undefined}
            className={cn(
              fieldBase,
              fieldErrors.name ? "border-red-400" : "border-brand-divider",
            )}
            placeholder="Your name"
          />
        </Field>

        <Field
          label="Email address"
          htmlFor="email"
          error={fieldErrors.email}
          required
        >
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={cn(
              fieldBase,
              fieldErrors.email ? "border-red-400" : "border-brand-divider",
            )}
            placeholder="you@company.com"
          />
        </Field>

        <Field label="Company" htmlFor="company">
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            className={cn(fieldBase, "border-brand-divider")}
            placeholder="Company or organisation (optional)"
          />
        </Field>

        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className={cn(fieldBase, "border-brand-divider")}
            placeholder="Optional"
          />
        </Field>

        <div className="sm:col-span-2">
          <Field
            label="What can we help with?"
            htmlFor="service"
            error={fieldErrors.service}
            required
          >
            <select
              id="service"
              name="service"
              required
              defaultValue=""
              aria-invalid={Boolean(fieldErrors.service)}
              aria-describedby={fieldErrors.service ? "service-error" : undefined}
              className={cn(
                fieldBase,
                "select-arrow appearance-none pr-10",
                fieldErrors.service ? "border-red-400" : "border-brand-divider",
              )}
            >
              <option value="" disabled>
                Select a topic
              </option>
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field
            label="Your message"
            htmlFor="message"
            error={fieldErrors.message}
            required
          >
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? "message-error" : undefined}
              className={cn(
                fieldBase,
                "min-h-32 resize-y",
                fieldErrors.message ? "border-red-400" : "border-brand-divider",
              )}
              placeholder="Tell us a little about your goals, questions or the product you are interested in."
            />
          </Field>
        </div>
      </div>

      <div className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
      </div>

      <div className="mt-5">
        <label className="flex items-start gap-3 text-sm text-brand-grey">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={fieldErrors.consent ? "consent-error" : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-brand-divider text-brand-teal accent-brand-teal"
          />
          <span>
            I agree that Wyndcore Technologies may use the information I provide
            to respond to this enquiry, in line with the{" "}
            <a
              href="/privacy-policy"
              className="font-semibold text-brand-blue underline decoration-brand-teal/50 underline-offset-2 hover:text-brand-teal"
            >
              Privacy Policy
            </a>
            .
          </span>
        </label>
        {fieldErrors.consent ? (
          <p id="consent-error" className="mt-1.5 pl-7 text-xs font-medium text-red-600">
            {fieldErrors.consent}
          </p>
        ) : null}
      </div>

      {serverMessage ? (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <Icon name="bolt" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverMessage}</span>
        </div>
      ) : null}

      <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending...
            </>
          ) : (
            <>
              Send message
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </>
          )}
        </Button>
        <p className="text-xs leading-relaxed text-brand-grey">
          We use your details only to respond to your enquiry.
        </p>
      </div>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.1em] text-brand-ink"
      >
        {label}
        {required ? (
          <span className="ml-1 text-brand-teal" aria-hidden>
            *
          </span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
