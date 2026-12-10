import {
  ArrowRightIcon,
  DownloadSimpleIcon,
  FilePdfIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useEffect, useState } from "react";

// Sample report gate: name, work email and company go to /api/contact (kind "report") so the
// team hears about the download, then the PDF link appears. Once someone has filled it in,
// other reports in the same tab download straight away. The PDF itself is a public file.

type Props = {
  title: string;
  file: string;
  pages: number;
  email: string;
};

type Field = "name" | "email" | "organisation";
type Values = Record<Field, string>;
type Status = "idle" | "sending" | "unlocked" | "error";

const UNLOCKED_KEY = "hv-report-unlocked";
const empty: Values = { name: "", email: "", organisation: "" };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(field: Field, value: string): string {
  const v = value.trim();
  if (field === "name" && !v) return "Enter your name.";
  if (field === "email" && !v) return "Enter your work email.";
  if (field === "email" && !EMAIL.test(v))
    return "Enter a valid email address, like you@company.com.";
  if (field === "organisation" && !v) return "Enter your company's name.";
  return "";
}

const label = "mb-1.5 block text-sm font-medium";
const input =
  "h-11 w-full rounded-sm border border-hairline bg-sink px-3.5 text-sm text-foreground transition-[border-color,box-shadow] placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/25 focus:outline-none disabled:opacity-60 aria-[invalid=true]:border-destructive/70";
const button =
  "group inline-flex h-12 items-center justify-center gap-2 rounded-sm bg-[var(--signal-solid)] px-6 font-medium whitespace-nowrap text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22)] transition-[background-color,scale] hover:bg-[color-mix(in_oklab,var(--signal-solid)_88%,black)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

export default function ReportRequest(props: Props) {
  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const sending = status === "sending";

  // Read after hydration so the server and client render the same form first.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(UNLOCKED_KEY)) setStatus("unlocked");
    } catch {}
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as Field;
    setValues((v) => ({ ...v, [field]: e.target.value }));
    if (errors[field]) setErrors(({ [field]: _, ...rest }) => rest);
  };
  const onBlur = (e: React.FocusEvent<HTMLInputElement>) => {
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
        body: JSON.stringify({
          ...values,
          phone: "",
          message: "",
          topic: props.title,
          kind: "report",
          website,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      try {
        sessionStorage.setItem(UNLOCKED_KEY, "1");
      } catch {}
      setStatus("unlocked");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : `Failed to send. Please email ${props.email} directly.`,
      );
    }
  };

  if (status === "unlocked") {
    return (
      <div className="flex flex-col items-start gap-4" role="status">
        <span className="grid size-11 place-items-center rounded-sm bg-primary/12 text-primary">
          <FilePdfIcon size={24} weight="duotone" />
        </span>
        <p className="font-display text-2xl font-semibold tracking-tight">
          Your report is ready
        </p>
        <p className="text-pretty text-muted-foreground">
          {props.title} · PDF · {props.pages} pages
        </p>
        <a href={props.file} download className={button}>
          <DownloadSimpleIcon size={18} weight="bold" />
          Download the sample report
        </a>
      </div>
    );
  }

  const field = (
    name: Field,
    text: string,
    attrs: React.InputHTMLAttributes<HTMLInputElement>,
  ) => (
    <div>
      <label htmlFor={`report-${name}`} className={label}>
        {text}
      </label>
      <input
        id={`report-${name}`}
        name={name}
        required
        value={values[name]}
        onChange={onChange}
        onBlur={onBlur}
        disabled={sending}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `report-${name}-error` : undefined}
        className={input}
        {...attrs}
      />
      {errors[name] ? (
        <p
          id={`report-${name}-error`}
          className="mt-1.5 text-xs text-destructive"
        >
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form noValidate onSubmit={onSubmit} className="relative grid gap-4">
      {field("name", "Name", {
        autoComplete: "name",
        placeholder: "Your name",
      })}
      {field("email", "Work email", {
        type: "email",
        autoComplete: "email",
        placeholder: "you@company.com",
      })}
      {field("organisation", "Company", {
        autoComplete: "organization",
        placeholder: "Company name",
      })}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="report-website">Website</label>
        <input
          id="report-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {status === "error" ? (
        <p
          className="rounded-sm border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          role="alert"
        >
          {errorMsg}
        </p>
      ) : null}

      <button type="submit" disabled={sending} className={button}>
        {sending ? (
          <>
            <span className="size-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            Sending…
          </>
        ) : (
          <>
            Get the sample report
            <ArrowRightIcon
              size={16}
              weight="bold"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </>
        )}
      </button>
      <p className="text-xs text-pretty text-muted-foreground">
        Your details go to the HashVault team, and you'll get one confirmation
        email. See our{" "}
        <a
          href="/privacy"
          className="underline underline-offset-2 hover:text-foreground"
        >
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
