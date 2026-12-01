import {
  CheckIcon,
  CopyIcon,
  MagnifyingGlassIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useMemo, useState } from "react";

// Subdomain finder on /resources. Asks /api/subdomains (which queries crt.name) and lists
// what comes back, with a filter and a copy button. React escapes every name it renders.

type Subdomain = { name: string; firstSeen: string };
type Result = { apex: string; total: number; subdomains: Subdomain[] };
type Status = "idle" | "loading" | "done" | "error";

const input =
  "h-12 w-full rounded-lg border border-hairline bg-sink px-4 font-mono text-sm text-foreground transition-[border-color,box-shadow] placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/25 focus:outline-none disabled:opacity-60";
const button =
  "group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-6 font-medium whitespace-nowrap text-primary-foreground transition-[background-color,scale] hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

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
              <span className="size-3.5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Searching…
            </>
          ) : (
            <>
              <MagnifyingGlassIcon size={18} weight="bold" />
              Find subdomains
            </>
          )}
        </button>
      </form>

      {status === "error" ? (
        <p
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      {status === "done" && result ? (
        <div className="panel overflow-hidden" role="status">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline px-5 py-4">
            <p className="text-sm">
              <span className="font-display text-2xl font-semibold tracking-tight">
                {result.total.toLocaleString("en-IN")}
              </span>{" "}
              <span className="text-muted-foreground">
                {result.total === 1 ? "name" : "names"} on record for{" "}
              </span>
              <span className="font-mono">{result.apex}</span>
              {result.subdomains.length < result.total ? (
                <span className="text-muted-foreground">
                  {" "}
                  · first {result.subdomains.length.toLocaleString("en-IN")} shown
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
                  className="h-9 w-full rounded-lg border border-hairline bg-sink px-3 font-mono text-xs focus:border-primary/60 focus:outline-none sm:w-44"
                />
                <button
                  type="button"
                  onClick={copy}
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-hairline px-3 text-xs font-medium hover:bg-foreground/[0.05]"
                >
                  {copied ? <CheckIcon size={14} weight="bold" /> : <CopyIcon size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            ) : null}
          </div>

          {result.total === 0 ? (
            <p className="px-5 py-6 text-sm text-muted-foreground">
              No names on record. Either no public certificate has ever been issued
              for this domain, or the index hasn't picked it up yet.
            </p>
          ) : (
            <ul className="max-h-[28rem] divide-y divide-hairline overflow-y-auto font-mono text-sm">
              {shown.map((s) => (
                <li
                  key={s.name}
                  className="flex items-center justify-between gap-4 px-5 py-2"
                >
                  <span className="break-all">{s.name}</span>
                  {s.firstSeen ? (
                    <span
                      className="shrink-0 text-xs text-muted-foreground"
                      title={`First seen ${s.firstSeen.slice(0, 10)}`}
                    >
                      since {year(s.firstSeen)}
                    </span>
                  ) : null}
                </li>
              ))}
              {shown.length === 0 ? (
                <li className="px-5 py-4 text-muted-foreground">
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
