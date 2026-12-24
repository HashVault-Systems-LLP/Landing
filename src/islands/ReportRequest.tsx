import { useEffect, useState } from "react";
import { btnPrimary } from "../lib/ui";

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

const label = "mb-1.5 block text-sm font-semibold";
const input = "input aria-[invalid=true]:border-destructive";
const button = `${btnPrimary} w-full`;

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
        <p className="h3">Your report is ready</p>
        <p className="body">
          {props.title}, PDF, {props.pages} pages
        </p>
        <a href={props.file} download className={btnPrimary}>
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
          className="mt-1.5 text-sm text-destructive"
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
          className="rounded-[10px] border border-destructive px-4 py-3 text-sm text-destructive"
          role="alert"
        >
          {errorMsg}
        </p>
      ) : null}

      <button type="submit" disabled={sending} className={button}>
        {sending ? "Sending…" : "Get the sample report"}
      </button>
      <p className="fine">
        Your details go to the HashVault team, and you'll get one confirmation
        email. See our{" "}
        <a
          href="/privacy"
          className="underline underline-offset-2"
        >
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
