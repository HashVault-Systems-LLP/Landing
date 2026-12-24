import { CheckIcon, CopyIcon } from "@phosphor-icons/react/dist/ssr";
import { useMemo, useState } from "react";
import { btnPrimary } from "../lib/ui";

// Subdomain finder on /resources. Asks /api/subdomains (which queries crt.name) and lists
// what comes back, with a filter and a copy button. React escapes every name it renders.

type Subdomain = { name: string; firstSeen: string };
type Result = { apex: string; total: number; subdomains: Subdomain[] };
type Status = "idle" | "loading" | "done" | "error";

const input =
  "input !h-12 placeholder:text-muted disabled:opacity-60";
const button = `${btnPrimary} shrink-0`;

const year = (iso: string) => (iso ? iso.slice(0, 4) : "");

export default function SubdomainFinder() {
  const [domain, setDomain] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [filter, setFilter] = useState("");
  const [copied, setCopied] = useState(false);
  const loading = status === "loading";

  const shown = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const list = result?.subdomains ?? [];
    return q ? list.filter((s) => s.name.includes(q)) : list;
  }, [result, filter]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!domain.trim()) {
      setStatus("error");
      setError("Enter a domain like example.com.");
      return;
    }
    setStatus("loading");
    setError("");
    setFilter("");
    setCopied(false);
    try {
      const res = await fetch(
        `/api/subdomains?domain=${encodeURIComponent(domain.trim())}`,
      );
      const json = (await res.json().catch(() => ({}))) as Partial<Result> & {
        error?: string;
      };
      if (!res.ok || !Array.isArray(json.subdomains)) {
        throw new Error(json.error ?? "Something went wrong. Please try again.");
      }
      setResult(json as Result);
      setStatus("done");
    } catch (err) {
      setResult(null);
      setStatus("error");
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shown.map((s) => s.name).join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <div className="grid gap-6">
      <form noValidate onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="finder-domain" className="sr-only">
          Your domain
        </label>
        <input
          id="finder-domain"
          name="domain"
          inputMode="url"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="yourcompany.com"
          maxLength={253}
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          disabled={loading}
          className={input}
        />
        <button type="submit" disabled={loading} className={button}>
          {loading ? (
            <>
              <span className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
              Searching…
            </>
          ) : (
            <>
              Find subdomains
            </>
          )}
        </button>
      </form>

      {status === "error" ? (
        <p
          className="rounded-[10px] border border-coral/60 px-4 py-3 text-sm text-fg"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      {status === "done" && result ? (
        <div className="rise" role="status">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            <p className="text-sm">
              <span className="font-display text-3xl font-semibold tracking-tight">
                {result.total.toLocaleString("en-IN")}
              </span>{" "}
              <span className="text-muted">
                {result.total === 1 ? "name" : "names"} on record for{" "}
              </span>
              <b className="font-semibold">{result.apex}</b>
              {result.subdomains.length < result.total ? (
                <span className="text-muted">
                  , first {result.subdomains.length.toLocaleString("en-IN")} shown
                </span>
              ) : null}
            </p>
            {result.total > 0 ? (
              <div className="flex w-full gap-2 sm:w-auto">
                <input
                  aria-label="Filter the list"
                  placeholder="Filter…"
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="input !h-9 !w-full !px-3 !py-0 !text-sm sm:!w-40"
                />
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] border border-line px-3.5 text-sm font-semibold hover:border-fg"
                >
                  {copied ? <CheckIcon size={14} weight="bold" /> : <CopyIcon size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            ) : null}
          </div>

          {result.total === 0 ? (
            <p className="pt-5 text-sm text-muted">
              No names on record. Either no public certificate has ever been issued
              for this domain, or the index hasn't picked it up yet.
            </p>
          ) : (
            <ul className="max-h-[28rem] divide-y divide-line overflow-y-auto text-[0.9375rem]">
              {shown.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center justify-between gap-4 py-2.5 pr-3"
                >
                  <span className="break-all">{s.name}</span>
                  {s.firstSeen ? (
                    <span
                      className="shrink-0 text-xs text-muted"
                      title={`First seen ${s.firstSeen.slice(0, 10)}`}
                    >
                      since {year(s.firstSeen)}
                    </span>
                  ) : null}
                </li>
              ))}
              {shown.length === 0 ? (
                <li className="py-4 text-muted">
                  Nothing matches "{filter}".
                </li>
              ) : null}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
