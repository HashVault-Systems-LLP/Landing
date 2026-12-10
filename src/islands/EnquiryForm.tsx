import {
  ArrowRightIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";

// One form for every page: early-access interest, service scoping and workshop booking.
// The page passes the labels and topic list; the endpoint learns which form it was from `kind`.

export type EnquiryKind = "asm" | "services" | "workshops";

type Props = {
  kind: EnquiryKind;
  email: string;
  topicLabel: string;
  topics: readonly string[];
  orgLabel: string;
  orgPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
  successBody: string;
  /** Preselects a topic, e.g. the service whose page the form is on. */
  defaultTopic?: string;
};

type Status = "idle" | "sending" | "success" | "error";
type Field = "name" | "email" | "organisation" | "phone" | "topic" | "message";
type Values = Record<Field, string>;

const empty: Values = {
  name: "",
  email: "",
  organisation: "",
  phone: "",
  topic: "",
  message: "",
};
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Only name, email and organisation are required; the rest helps us but never blocks.
function validate(field: Field, value: string): string {
  const v = value.trim();
  if (field === "name" && !v) return "Enter your name.";
  if (field === "email" && !v) return "Enter your email address.";
  if (field === "email" && !EMAIL.test(v))
    return "Enter a valid email address, like you@company.com.";
  if (field === "organisation" && !v) return "Enter your organisation's name.";
  return "";
}

const label = "mb-1.5 block text-sm font-medium";
const input =
  "w-full rounded-sm border border-hairline bg-sink px-3.5 text-sm text-foreground transition-[border-color,box-shadow] placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/25 focus:outline-none disabled:opacity-60 aria-[invalid=true]:border-destructive/70";
const optional = (
  <span className="font-normal text-muted-foreground"> (optional)</span>
);

export default function EnquiryForm(props: Props) {
  const [values, setValues] = useState<Values>({
    ...empty,
    topic: props.defaultTopic ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const sending = status === "sending";

  type Target = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
  const onChange = (e: React.ChangeEvent<Target>) => {
    const field = e.target.name as Field;
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors(({ [field]: _, ...rest }) => rest);
  };
  const onBlur = (e: React.FocusEvent<Target>) => {
    const field = e.target.name as Field;
    const msg = validate(field, e.target.value);
    setErrors(({ [field]: _, ...rest }) =>
      msg ? { ...rest, [field]: msg } : rest,
    );
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Partial<Record<Field, string>> = {};
    for (const field of Object.keys(values) as Field[]) {
      const msg = validate(field, values[field]);
      if (msg) next[field] = msg;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    setErrorMsg("");
    // The hidden `website` field is a honeypot: people never see it, bots fill it in.
    const website =
      (new FormData(e.currentTarget).get("website") as string | null) ?? "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, kind: props.kind, website }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus("success");
      setValues(empty);
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Failed to send. Please email ${props.email} directly.`,
      );
    }
  };

  if (status === "success") {
    return (
      <div
        className="flex min-h-[24rem] flex-col items-start justify-center gap-4"
        role="status"
      >
        <span className="grid size-11 place-items-center rounded-sm bg-success/15 text-success">
          <CheckCircleIcon size={24} weight="fill" />
        </span>
        <p className="font-display text-2xl font-semibold tracking-tight">
          Thanks, we've got it.
        </p>
        <p className="max-w-sm text-pretty text-muted-foreground">
          {props.successBody}
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Send another
        </button>
      </div>
    );
  }

  const field = (
    name: Field,
    text: string,
    attrs: React.InputHTMLAttributes<HTMLInputElement> = {},
  ) => (
    <div>
      <label htmlFor={`${props.kind}-${name}`} className={label}>
        {text}
        {attrs.required ? null : optional}
      </label>
      <input
        id={`${props.kind}-${name}`}
        name={name}
        value={values[name]}
        onChange={onChange}
        onBlur={onBlur}
        disabled={sending}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={
          errors[name] ? `${props.kind}-${name}-error` : undefined
        }
        className={`${input} h-11`}
        {...attrs}
      />
      {errors[name] ? (
        <p
          id={`${props.kind}-${name}-error`}
          className="mt-1.5 text-xs text-destructive"
        >
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="relative grid gap-4 sm:grid-cols-2"
    >
      {field("name", "Name", {
        required: true,
        autoComplete: "name",
        placeholder: "Your name",
      })}
      {field("email", "Work email", {
        required: true,
        type: "email",
        autoComplete: "email",
        placeholder: "you@company.com",
      })}
      {field("organisation", props.orgLabel, {
        required: true,
        autoComplete: "organization",
        placeholder: props.orgPlaceholder,
      })}
      {field("phone", "Phone or WhatsApp", {
        type: "tel",
        autoComplete: "tel",
        placeholder: "+91",
      })}
      <div className="sm:col-span-2">
        <label htmlFor={`${props.kind}-topic`} className={label}>
          {props.topicLabel}
          {optional}
        </label>
        <select
          id={`${props.kind}-topic`}
          name="topic"
          value={values.topic}
          onChange={onChange}
          disabled={sending}
          className={`${input} h-11 appearance-none bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22%237a879a%22%3E%3Cpath%20d=%22M4%206l4%204%204-4z%22/%3E%3C/svg%3E')] bg-[length:16px] bg-[right_0.75rem_center] bg-no-repeat pr-9`}
        >
          <option value="">Not sure yet</option>
          {props.topics.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${props.kind}-message`} className={label}>
          {props.messageLabel}
          {optional}
        </label>
        <textarea
          id={`${props.kind}-message`}
          name="message"
          rows={4}
          value={values.message}
          onChange={onChange}
          disabled={sending}
          placeholder={props.messagePlaceholder}
          className={`${input} min-h-28 py-3`}
        />
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`${props.kind}-website`}>Website</label>
        <input
          id={`${props.kind}-website`}
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === "error" ? (
        <p
          className="rounded-sm border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive sm:col-span-2"
          role="alert"
        >
          {errorMsg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="group inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[var(--signal-solid)] px-6 font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22)] transition-[background-color,scale] hover:bg-[color-mix(in_oklab,var(--signal-solid)_88%,black)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
      >
        {sending ? (
          <>
            <span className="size-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Sending…
          </>
        ) : (
          <>
            {props.submitLabel}
            <ArrowRightIcon
              size={16}
              weight="bold"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </>
        )}
      </button>
    </form>
  );
}
