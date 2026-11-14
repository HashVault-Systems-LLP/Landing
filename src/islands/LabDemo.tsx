import {
  CheckCircleIcon,
  CircleDashedIcon,
  CircleIcon,
  FlagIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";

// A scripted lab run: recon, discovery, a leaked credential and the flag. The facilitator
// stops the room at the leak, as in a real session. Hosts and secrets are fictional.

type Tone = "out" | "hit" | "warn" | "flag";
type Step = {
  objective: string;
  cmd: string;
  out: readonly { text: string; tone?: Tone }[];
  checkpoint?: string;
};

const STEPS: readonly Step[] = [
  {
    objective: "Enumerate services",
    cmd: "nmap -sV 10.10.14.7",
    out: [
      { text: "PORT    STATE  SERVICE  VERSION" },
      { text: "22/tcp  open   ssh      OpenSSH 8.9p1" },
      { text: "80/tcp  open   http     Apache 2.4.52" },
    ],
  },
  {
    objective: "Find hidden paths",
    cmd: "ffuf -u http://10.10.14.7/FUZZ -w common.txt -mc 200",
    out: [
      { text: "backup             [Status: 200, Size: 1043]", tone: "hit" },
    ],
  },
  {
    objective: "Recover credentials",
    cmd: "curl -s http://10.10.14.7/backup/config.php.bak | grep pass",
    out: [{ text: "$db_pass = 'Spring2026!';", tone: "warn" }],
    checkpoint: "Why was a backup file reachable at all?",
  },
  {
    objective: "Capture the flag",
    cmd: "ssh webadmin@10.10.14.7 cat flag.txt",
    out: [
      { text: "webadmin@10.10.14.7's password: ********" },
      { text: "HV{r3c0n_l34ds_t0_cr3ds}", tone: "flag" },
    ],
  },
];

const toneClass: Record<Tone, string> = {
  out: "text-muted-foreground",
  hit: "text-info",
  warn: "text-warning",
  flag: "font-semibold text-success",
};

type Toast = "checkpoint" | "flag" | null;

export default function LabDemo() {
  const root = useRef<HTMLElement>(null);
  // Server render and reduced motion show the finished run.
  const [step, setStep] = useState(STEPS.length);
  const [typed, setTyped] = useState(0);
  const [lines, setLines] = useState(0);
  const [toast, setToast] = useState<Toast>("flag");

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let running = false;
    const later = (ms: number, fn: () => void) => {
      timer = window.setTimeout(() => {
        if (running) fn();
      }, ms);
    };

    const start = (i: number) => {
      if (i === STEPS.length) return finish();
      setStep(i);
      setTyped(0);
      setLines(0);
      setToast(null);
      later(500, () => type(i, 1));
    };
    const type = (i: number, n: number) => {
      const cmd = STEPS[i]!.cmd;
      setTyped(n);
      if (n < cmd.length) later(26, () => type(i, Math.min(n + 2, cmd.length)));
      else later(380, () => print(i, 1));
    };
    const print = (i: number, k: number) => {
      const s = STEPS[i]!;
      setLines(k);
      if (k < s.out.length) return later(220, () => print(i, k + 1));
      if (!s.checkpoint) return later(800, () => start(i + 1));
      later(500, () => {
        setToast("checkpoint");
        later(3000, () => {
          setToast(null);
          later(400, () => start(i + 1));
        });
      });
    };
    const finish = () => {
      setStep(STEPS.length);
      setToast("flag");
      later(4500, () => start(0));
    };

    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry?.isIntersecting ?? false;
      if (visible && !running) {
        running = true;
        start(0);
      } else if (!visible && running) {
        running = false;
        window.clearTimeout(timer);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      running = false;
      window.clearTimeout(timer);
    };
  }, []);

  const checkpoint = STEPS.find((s) => s.checkpoint)?.checkpoint;

  return (
    <figure
      ref={root}
      className="grid h-[28rem] overflow-hidden rounded-xl bg-card border border-hairline shadow-[0_30px_60px_-20px_var(--shade)] sm:grid-cols-[12rem_1fr]"
      aria-label="A learner working through a lab: scanning a host, finding a leaked credential and capturing the flag"
    >
      <aside className="hidden flex-col gap-1 border-r border-border/70 bg-[color-mix(in_oklab,var(--background)_45%,var(--card))] p-3 text-[13px] sm:flex">
        <span className="px-2 pt-1 pb-2 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Objectives
        </span>
        {STEPS.map((s, i) => {
          const done = i < step || (i === step && lines === s.out.length);
          const current = i === step && !done;
          return (
            <span
              key={s.objective}
              className={`flex items-center gap-2 rounded-lg px-2 py-1.5 transition-colors ${current ? "bg-foreground/[0.06] font-medium text-foreground" : done ? "text-foreground" : "text-muted-foreground"}`}
            >
              {done ? (
                <CheckCircleIcon
                  size={15}
                  weight="fill"
                  className="shrink-0 text-success"
                />
              ) : current ? (
                <CircleDashedIcon
                  size={15}
                  weight="bold"
                  className="shrink-0 text-primary"
                />
              ) : (
                <CircleIcon size={15} className="shrink-0 opacity-50" />
              )}
              {s.objective}
            </span>
          );
        })}
        <span className="mt-auto rounded-lg bg-primary/10 px-2.5 py-2 text-[12px] leading-snug text-muted-foreground ring-1 ring-primary/20">
          <span className="block font-medium text-foreground">
            Lab 07 · Web foothold
          </span>
          Ethical Hacking Bootcamp
        </span>
      </aside>

      <div className="relative flex min-w-0 flex-col bg-[color-mix(in_oklab,var(--background)_70%,var(--card))]">
        <div className="flex items-center gap-1.5 border-b border-border/60 px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-destructive/70" />
          <span className="size-2.5 rounded-full bg-warning/70" />
          <span className="size-2.5 rounded-full bg-success/70" />
          <span className="ml-3 font-mono text-[12px] text-muted-foreground">
            student@lab-07: ~
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-end gap-1 overflow-hidden px-4 pt-3 pb-16 font-mono text-[12.5px] leading-relaxed">
          {STEPS.map((s, i) => {
            if (i > step) return null;
            const isCurrent = i === step;
            const cmd = isCurrent ? s.cmd.slice(0, typed) : s.cmd;
            const shown = isCurrent ? lines : s.out.length;
            return (
              <div key={s.cmd} className="flex flex-col gap-0.5">
                <p className="break-all text-foreground">
                  <span className="text-primary">$ </span>
                  {cmd}
                  {isCurrent && typed < s.cmd.length ? (
                    <span className="ml-px inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-foreground/80" />
                  ) : null}
                </p>
                {s.out.slice(0, shown).map((l) => (
                  <p
                    key={l.text}
                    className={`line-in break-all ${toneClass[l.tone ?? "out"]}`}
                  >
                    {l.text}
                  </p>
                ))}
              </div>
            );
          })}
          {step === STEPS.length ? (
            <p className="text-foreground">
              <span className="text-primary">$ </span>
              <span className="inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse bg-foreground/80" />
            </p>
          ) : null}
        </div>

        <div
          className="absolute right-3 bottom-3 left-3 flex items-center gap-2.5 rounded-xl bg-card px-3 py-2.5 text-xs border border-hairline shadow-[0_30px_60px_-20px_var(--shade)] ring-1 ring-border/60 transition-[opacity,translate] duration-300 sm:left-auto sm:max-w-[22rem]"
          style={{ opacity: toast ? 1 : 0, translate: toast ? "0 0" : "0 6px" }}
          aria-live="polite"
        >
          {toast === "flag" ? (
            <>
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-success/15 text-success">
                <FlagIcon size={15} weight="fill" />
              </span>
              <span>
                <span className="font-medium">Flag captured</span>
                <span className="text-muted-foreground">
                  {" "}
                  · +300 pts · 4 of 4 objectives
                </span>
              </span>
            </>
          ) : (
            <>
              <img
                src="/logo-256.png"
                alt=""
                width="28"
                height="28"
                className="size-7 shrink-0 object-contain"
              />
              <span>
                <span className="block font-medium">
                  Facilitator checkpoint
                </span>
                <span className="text-muted-foreground">{checkpoint}</span>
              </span>
            </>
          )}
        </div>
      </div>
    </figure>
  );
}
