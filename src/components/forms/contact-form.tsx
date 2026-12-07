"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { buttonStyles } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/ui/whatsapp-button";
import {
  budgetRanges,
  contactSchema,
  websiteTypes,
  type ContactInput,
} from "@/lib/contact-schema";
import { formspreeEndpoint } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = { kind: "sent" | "error"; message: string } | null;

const fieldClass =
  "h-12 w-full rounded-xl border border-border bg-background px-3 text-sm text-foreground outline-none";

export function ContactForm() {
  const searchParams = useSearchParams();
  const statusRef = useRef<HTMLHeadingElement>(null);
  const [status, setStatus] = useState<Status>(null);
  const [pending, setPending] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      businessName: "",
      email: "",
      phone: "",
      websiteType: "",
      budget: "",
      message: "",
      faxNumber: "",
    },
  });

  useEffect(() => {
    const type = searchParams.get("type");
    const budget = searchParams.get("budget");

    if (type && (websiteTypes as readonly string[]).includes(type)) {
      setValue("websiteType", type);
    }

    if (budget && (budgetRanges as readonly string[]).includes(budget)) {
      setValue("budget", budget);
    }
  }, [searchParams, setValue]);

  useEffect(() => {
    if (status) statusRef.current?.focus();
  }, [status]);

  async function onSubmit(values: ContactInput) {
    setPending(true);
    setStatus(null);

    if (values.faxNumber?.trim()) {
      setStatus({
        kind: "sent",
        message: "We have your enquiry and will reply to the email you gave us.",
      });
      setPending(false);
      return;
    }

    const endpoint = formspreeEndpoint();

    if (!endpoint) {
      setStatus({
        kind: "error",
        message:
          "The enquiry form is not accepting messages yet. If WhatsApp is on the page, you can start there.",
      });
      setPending(false);
      return;
    }

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.fullName.replace(/[\r\n]+/g, " "),
          email: values.email,
          business: values.businessName.replace(/[\r\n]+/g, " "),
          phone: values.phone,
          websiteType: values.websiteType,
          budget: values.budget,
          message: values.message,
          _subject: `KUDO enquiry from ${values.fullName.replace(/[\r\n]+/g, " ").slice(0, 80)}`,
          _gotcha: "",
        }),
      });
      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
      } | null;

      if (!response.ok || data?.ok === false) {
        setStatus({
          kind: "error",
          message:
            data?.error ??
            "Formspree didn’t accept the enquiry. Please try again in a moment.",
        });
        return;
      }

      setStatus({
        kind: "sent",
        message: "We have your enquiry and will reply to the email you gave us.",
      });
    } catch {
      setStatus({
        kind: "error",
        message: "We couldn’t reach Formspree. Check your connection and try again.",
      });
    } finally {
      setPending(false);
    }
  }

  if (status && status.kind !== "error") {
    return (
      <div className="rounded-[1.75rem] border border-border bg-surface p-6 sm:p-8" role="status" aria-live="polite">
        <h3
          ref={statusRef}
          tabIndex={-1}
          className="font-display text-3xl tracking-[-0.04em] outline-none"
        >
          Sent.
        </h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">{status.message}</p>
        <button
          type="button"
          className={cn(buttonStyles("secondary"), "mt-6")}
          onClick={() => {
            reset();
            setStatus(null);
          }}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="relative rounded-[1.75rem] border border-border bg-surface p-6 sm:p-8"
      aria-busy={pending}
    >
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="faxNumber">Fax</label>
        <input
          id="faxNumber"
          tabIndex={-1}
          autoComplete="off"
          {...register("faxNumber")}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" error={errors.fullName?.message} id="fullName">
          <input
            id="fullName"
            autoComplete="name"
            className={fieldClass}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
        </Field>
        <Field label="Business name" error={errors.businessName?.message} id="businessName">
          <input
            id="businessName"
            autoComplete="organization"
            className={fieldClass}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={errors.businessName ? "businessName-error" : undefined}
            {...register("businessName")}
          />
        </Field>
        <Field label="Email address" error={errors.email?.message} id="email">
          <input
            id="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            className={fieldClass}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
        </Field>
        <Field label="Phone or WhatsApp" error={errors.phone?.message} id="phone">
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            className={fieldClass}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            {...register("phone")}
          />
        </Field>
        <Field label="Website type" error={errors.websiteType?.message} id="websiteType">
          <select
            id="websiteType"
            className={fieldClass}
            aria-invalid={Boolean(errors.websiteType)}
            aria-describedby={errors.websiteType ? "websiteType-error" : undefined}
            {...register("websiteType")}
          >
            <option value="">Select one</option>
            {websiteTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Budget range" error={errors.budget?.message} id="budget">
          <select
            id="budget"
            className={fieldClass}
            aria-invalid={Boolean(errors.budget)}
            aria-describedby={errors.budget ? "budget-error" : undefined}
            {...register("budget")}
          >
            <option value="">Select one</option>
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <div className="mt-5">
        <Field label="Project description" error={errors.message?.message} id="message">
          <textarea
            id="message"
            rows={5}
            className={cn(fieldClass, "h-auto py-3")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
        </Field>
      </div>

      {status?.kind === "error" ? (
        <p className="mt-4 text-sm text-danger" role="alert">
          {status.message}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className={buttonStyles("primary", "cta-attention")} disabled={pending}>
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        <WhatsAppButton>WhatsApp instead</WhatsAppButton>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        We use this only to reply about your project. We don’t add you to a mailing list.
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        <span className="text-danger" aria-hidden="true">
          {" "}
          *
        </span>
        <span className="sr-only"> required</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}
