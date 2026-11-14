import {
  ArrowRightIcon,
  ClockIcon,
  UsersThreeIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useRef, useState } from "react";

// Workshop tracks as tabs: a list on the left (a scrolling row on phones) and the selected
// track's detail beside it. Arrow keys move between tabs, as the ARIA tabs pattern expects.

type Track = {
  id: string;
  name: string;
  level: string;
  duration: string;
  batch?: string;
  coverage: string;
};

const levelClass: Record<string, string> = {
  Core: "border-info/40 bg-info/10 text-info",
  Applied: "border-primary/40 bg-primary/10 text-primary",
  Advanced: "border-warning/40 bg-warning/10 text-warning",
  Tailored: "border-hairline text-muted-foreground",
};

// Prerequisites stated in the FAQ; tracks without one are left blank rather than guessed.
const prereq: Record<string, string> = {
  "HV-101": "No prior security knowledge needed",
  "HV-210": "No prior security knowledge needed",
  "HV-212": "Some prior technical exposure recommended",
};

export default function TrackExplorer({
  tracks,
}: {
  tracks: readonly Track[];
}) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = tracks[active]!;

  const onKey = (e: React.KeyboardEvent) => {
    const step =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? 1
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? -1
          : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tracks.length) % tracks.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label="Workshop tracks"
        onKeyDown={onKey}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        {tracks.map((tr, i) => (
          <button
            key={tr.id}
            ref={(node) => {
              tabs.current[i] = node;
            }}
            role="tab"
            id={`tab-${tr.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${tr.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="group flex shrink-0 items-center gap-4 rounded-lg border border-hairline px-4 py-3.5 text-left transition-colors hover:bg-foreground/[0.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary aria-selected:border-primary/40 aria-selected:bg-primary/[0.08]"
          >
            <span className="font-mono text-xs text-muted-foreground group-aria-selected:text-primary">
              {tr.id}
            </span>
            <span className="font-medium whitespace-nowrap lg:whitespace-normal">
              {tr.name}
            </span>
            <ArrowRightIcon
              size={14}
              className="ml-auto hidden text-primary opacity-0 transition-opacity group-aria-selected:opacity-100 lg:block"
            />
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${t.id}`}
        aria-labelledby={`tab-${t.id}`}
        key={t.id}
        className="panel ticks relative flex min-h-[22rem] flex-col overflow-hidden p-6 sm:p-8"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 -bottom-10 font-display text-[9rem] leading-none font-bold text-foreground/[0.035] select-none"
        >
          {t.id.replace("HV-", "")}
        </span>
        <div className="line-in flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm text-primary">{t.id}</span>
          <span
            className={`rounded border px-2 py-0.5 text-xs font-medium ${levelClass[t.level] ?? ""}`}
          >
            {t.level}
          </span>
        </div>
        <h3 className="line-in mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
          {t.name}
        </h3>
        <p className="line-in mt-4 max-w-xl text-lg text-pretty text-muted-foreground">
          {t.coverage}
        </p>

        <dl className="mt-auto grid gap-4 border-t border-hairline pt-6 sm:grid-cols-3">
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ClockIcon size={13} /> Duration
            </dt>
            <dd className="mt-1 font-medium">{t.duration}</dd>
          </div>
          <div>
            <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <UsersThreeIcon size={13} /> Batch size
            </dt>
            <dd className="mt-1 font-medium tabular-nums">
              {t.batch ?? "As scoped"}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground">Format</dt>
            <dd className="mt-1 font-medium">70% hands-on labs</dd>
          </div>
        </dl>
        {prereq[t.id] ? (
          <p className="mt-4 text-sm text-muted-foreground">{prereq[t.id]}.</p>
        ) : null}
        <a
          href="#book"
          className="mt-6 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Book {t.id === "HV-300" ? "a custom package" : "this track"}{" "}
          <ArrowRightIcon size={14} weight="bold" />
        </a>
      </div>
    </div>
  );
}
