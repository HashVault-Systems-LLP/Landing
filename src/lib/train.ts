// The train on the home page (components/v4/train): its timetable and its measures. The drawing and
// the script that flies the AI agents both read them here, so the two can never drift apart.

// ---------- The timetable, in seconds ----------
export const LOOP = 34;
/** Between these two it rolls slowly past; before and after, it is arriving or leaving. */
export const IN = 4.2;
export const OUT = 29.8;
/** First the agents try five things, one after another. Then the carriages take turns. */
export const CHECK = 1.9;
const CARS = IN + 5 * CHECK;
const EACH = (OUT - CARS) / 5;
/** When carriage i has its turn (0 is the engine, 6 is the end). */
export const turn = (i: number) => (i ? CARS + (i - 1) * EACH : IN);

/** One problem runs through the whole picture: found, proven, fixed, and tried again. */
export const FOUND = IN + 2 * CHECK + 1.3;
export const PROVEN = turn(1) + 2.1;
export const FIXED = turn(2) + 1.5;
export const AGAIN = turn(3) + 0.9;
/** When each line of `train.says` (content/home.ts) shows in the engine's window. */
export const SAYS = [0, IN, IN + CHECK, IN + 2 * CHECK, FOUND, IN + 3 * CHECK, IN + 4 * CHECK, turn(1), turn(2), FIXED, AGAIN] as const;

// ---------- Measures, in the units of the drawing ----------
const ENGINE = { from: 192, to: 490 };
const CAR = 238;
export const left = (i: number) => (i ? ENGINE.to + 6 + (i - 1) * (CAR + 6) : ENGINE.from);
export const right = (i: number) => (i ? left(i) + CAR : ENGINE.to);
export const END = right(5);
/** The middle line of the windows. */
export const MID = 101;
/** One arch of the bridge, and how high the things under it hang. */
export const BAY = 292;
export const HANG = 318;
/** Narrower than this, the picture is drawn large and the train shows one carriage at a time. */
export const NARROW = "(max-width: 68.74rem)";

// ---------- Movement ----------
type Step = readonly [at: number, style: string];
const round = (n: number) => +n.toFixed(3);

export const keyframes = (name: string, steps: readonly Step[]) =>
  `@keyframes tr-${name}{${steps.map(([at, style]) => `${round((at / LOOP) * 100)}%{${style}}`).join("")}}`;

/** Something that changes along the timetable. Gives the class `tr-<name>`. */
export const moves = (name: string, steps: readonly Step[]) => `${keyframes(name, steps)}.tr-${name}{animation:tr-${name} ${LOOP}s linear infinite}`;

/** Something that is done while it waits, is undone just ahead of turn `a`, and gets done again at `at`. */
export const redone = (name: string, a: number, at: number, before: string, done: string, takes = 0.3) =>
  moves(name, [[0, done], [a - 0.35, done], [a - 0.1, before], [at, before], [at + takes, done], [LOOP, done]]);

// The ride. `--far` is how far outside the picture the train waits (TrainScene.astro).
const SLOW = "cubic-bezier(.2,.5,.35,.99)";
const FAST = "cubic-bezier(.65,.01,.8,.5)";
const DRIFT = "cubic-bezier(.35,.08,.7,.88)";
const NEXT = "cubic-bezier(.45,.02,.3,.98)";
const ENTER = 30;
const LEAVE = END - 1410;
type Ride = readonly [at: number, value: string, easing?: string];
const ride = (name: string, steps: readonly Ride[]) =>
  keyframes(name, steps.map(([at, value, easing]) => [at, `transform:${value}${easing ? `;animation-timing-function:${easing}` : ""}`] as const));
/** How far a wheel has turned after so many units of track. */
const rolled = (units: number) => `rotate(${round((-units / 10) * (180 / Math.PI))}deg)`;

// On a small screen it stops in front of you carriage by carriage, never quite standing still.
const middle = (i: number) => (i ? left(i) + CAR / 2 : 338);
const stops = [0, 1, 2, 3, 4, 5].map((i) => ({
  from: i ? turn(i) + 0.15 : IN,
  to: i < 5 ? turn(i + 1) - 0.95 : OUT,
  slack: i ? 8 : 12,
  at: middle(i),
  track: 470 + (i ? left(i) - 219 : 0),
  next: i < 5 ? NEXT : FAST,
}));

export const rides = [
  ride("drive", [
    [0, "translateX(var(--far))", SLOW],
    [IN, `translateX(${ENTER}px)`, "linear"],
    [CARS, "translateX(-10px)", DRIFT],
    [OUT, `translateX(${-LEAVE}px)`, FAST],
    [LOOP, "translateX(calc(-1*var(--far)))"],
  ]),
  ride("roll", [
    [0, "rotate(0)", SLOW],
    [IN, rolled(1760 - ENTER), "linear"],
    [CARS, rolled(1770), DRIFT],
    [OUT, rolled(1760 + LEAVE), FAST],
    [LOOP, rolled(3520)],
  ]),
  ride("drive-narrow", [
    [0, "translateX(calc(80vw + 300px))", SLOW],
    ...stops.flatMap(({ from, to, slack, at, next }): Ride[] => [
      [from, `translateX(calc(40vw - ${at - slack}px))`, "linear"],
      [to, `translateX(calc(40vw - ${at + slack}px))`, next],
    ]),
    [LOOP, `translateX(${-END - 20}px)`],
  ]),
  ride("roll-narrow", [
    [0, "rotate(0)", SLOW],
    ...stops.flatMap(({ from, to, slack, track, next }): Ride[] => [
      [from, rolled(track - slack), "linear"],
      [to, rolled(track + slack), next],
    ]),
    [LOOP, rolled(470 + END)],
  ]),
  ride("sheen", [
    [0, "translateX(-840px)", SLOW],
    [IN, "translateX(-90px)", "linear"],
    [OUT, "translateX(90px)", FAST],
    [LOOP, "translateX(840px)"],
  ]),
].join("");
