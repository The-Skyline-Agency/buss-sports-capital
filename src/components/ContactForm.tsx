"use client";

import { useState, type FormEvent } from "react";
import { Arrow } from "./ui";
import { INQUIRY_TYPES } from "@/content/site";

/**
 * Front-end only. Form routing / recipient address still has to be supplied by the
 * client — wire `onSubmit` to the approved endpoint before launch.
 */
export default function ContactForm() {
  const [type, setType] = useState<string>(INQUIRY_TYPES[0]);
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: POST new FormData(e.currentTarget) to the approved form endpoint.
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="flex min-h-[420px] flex-col justify-between rounded-sm bg-ink p-8 text-white md:p-12">
        <span className="size-2 rounded-full bg-metal" aria-hidden />
        <p className="display text-3xl tracking-[-0.03em] md:text-5xl">
          Thank you for contacting Buss Sports Capital. <span className="text-white/40">Your inquiry has been received.</span>
        </p>
      </div>
    );
  }

  const field =
    "peer w-full border-0 border-b border-ink/20 bg-transparent px-0 pb-3 pt-7 text-[17px] text-ink outline-none transition-colors placeholder:text-transparent focus:border-ink";
  const label =
    "pointer-events-none absolute left-0 top-7 text-[15px] text-mute transition-all duration-300 ease-expo peer-focus:top-0 peer-focus:text-[11px] peer-focus:tracking-[0.16em] peer-focus:uppercase peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px] peer-[:not(:placeholder-shown)]:tracking-[0.16em] peer-[:not(:placeholder-shown)]:uppercase";

  return (
    <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-8 sm:grid-cols-2" noValidate={false}>
      <Field name="name" label="Full Name" required autoComplete="name" field={field} labelCls={label} />
      <Field name="organization" label="Organization" required autoComplete="organization" field={field} labelCls={label} />
      <Field name="title" label="Title (optional)" autoComplete="organization-title" field={field} labelCls={label} />
      <Field name="email" type="email" label="Email Address" required autoComplete="email" field={field} labelCls={label} />

      <fieldset className="sm:col-span-2">
        <legend className="eyebrow text-mute">Inquiry Type</legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {INQUIRY_TYPES.map((t) => (
            <label
              key={t}
              className={`cursor-pointer rounded-full border px-5 py-2.5 text-[13px] font-medium transition-colors duration-300 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-metal ${
                type === t ? "border-ink bg-ink text-white" : "border-ink/15 text-ink/70 hover:border-ink/40"
              }`}
            >
              <input type="radio" name="inquiryType" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
              {t}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="relative sm:col-span-2">
        <textarea id="message" name="message" required rows={5} placeholder="Message" className={`${field} resize-none`} />
        <label htmlFor="message" className={label}>
          Message
        </label>
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="group inline-flex h-12 items-center gap-4 rounded-full bg-ink pl-6 pr-1.5 text-[13px] font-semibold text-white transition-colors hover:bg-charcoal"
        >
          Submit Inquiry
          <span className="grid size-9 place-items-center rounded-full bg-white text-ink transition-transform duration-500 ease-expo group-hover:rotate-45">
            <Arrow className="size-3.5" />
          </span>
        </button>
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  type = "text",
  required,
  autoComplete,
  field,
  labelCls,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  field: string;
  labelCls: string;
}) {
  return (
    <div className="relative">
      <input id={name} name={name} type={type} required={required} autoComplete={autoComplete} placeholder={label} className={field} />
      <label htmlFor={name} className={labelCls}>
        {label}
      </label>
    </div>
  );
}
