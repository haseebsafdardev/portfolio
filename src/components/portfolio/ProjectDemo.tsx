import { AnimatePresence, motion } from "motion/react";
import { lazy, Suspense, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  CheckCircle2,
  Heart,
  Minus,
  Pause,
  PictureInPicture2,
  Play,
  Plus,
  ShoppingBag,
  SkipBack,
  SkipForward,
  Video,
} from "lucide-react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { PhoneFrame } from "./PhoneFrame";
// The Quran demo is the largest, so it downloads only when that project is shown.
const QuranDemo = lazy(() => import("./QuranDemo").then((m) => ({ default: m.QuranDemo })));

export { PhoneFrame };

function BrowserFrame({ children, url }: { children: ReactNode; url: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-glow">
      <div className="flex items-center gap-2 border-b border-border bg-surface px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-highlight/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-3 truncate rounded-full bg-muted px-3 py-0.5 font-mono text-[11px] text-muted-foreground">{url}</span>
      </div>
      <div className="min-h-[360px]">{children}</div>
    </div>
  );
}

/* ---------------- VibePlayer ---------------- */
const TRACKS = [
  { title: "Midnight Drive", artist: "Lo-fi Nights", len: 184 },
  { title: "Monsoon Rain", artist: "Ambient Lab", len: 212 },
  { title: "City Lights", artist: "Synthwave FM", len: 167 },
];

function PlayerDemo() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [pos, setPos] = useState(24);
  const [liked, setLiked] = useState<Record<number, boolean>>({});
  const [pip, setPip] = useState(false);
  const track = TRACKS[i] ?? TRACKS[0]!;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPos((p) => (p + 1 >= track.len ? 0 : p + 1)), 1000);
    return () => clearInterval(t);
  }, [playing, track.len]);

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  const go = (d: number) => {
    setI((x) => (x + d + TRACKS.length) % TRACKS.length);
    setPos(0);
  };

  return (
    <PhoneFrame>
      <div className="flex h-full flex-col p-5 pt-12">
        <p className="text-center font-mono text-[10px] uppercase tracking-widest text-muted-foreground">Now playing</p>
        <motion.div
          key={i}
          initial={{ scale: 0.8, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          className="relative mx-auto mt-4 grid h-40 w-40 place-items-center rounded-3xl bg-gradient-to-br from-primary via-primary-glow to-highlight"
        >
          <motion.div
            animate={{ rotate: playing ? 360 : 0 }}
            transition={{ duration: 6, repeat: playing ? Infinity : 0, ease: "linear" }}
            className="grid h-24 w-24 place-items-center rounded-full border-4 border-background/40 bg-background/20"
          >
            <span className="h-4 w-4 rounded-full bg-background" />
          </motion.div>
          <AnimatePresence>
            {pip && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="absolute -bottom-3 -right-3 grid h-14 w-20 place-items-center rounded-lg border border-border bg-card text-[9px] text-muted-foreground shadow-lg"
              >
                <Video className="h-3.5 w-3.5 text-primary" /> PiP
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
        <div className="mt-6 flex items-start justify-between">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-bold">{track.title}</p>
            <p className="text-xs text-muted-foreground">{track.artist}</p>
          </div>
          <button type="button" aria-label="Like" onClick={() => setLiked((l) => ({ ...l, [i]: !l[i] }))}>
            <motion.span whileTap={{ scale: 1.4 }} className="block">
              <Heart className={cn("h-5 w-5", liked[i] ? "fill-highlight text-highlight" : "text-muted-foreground")} />
            </motion.span>
          </button>
        </div>
        <input
          type="range"
          aria-label="Seek"
          min={0}
          max={track.len}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="mt-4 w-full accent-[var(--primary)]"
        />
        <div className="flex justify-between font-mono text-[10px] text-muted-foreground">
          <span>{fmt(pos)}</span>
          <span>{fmt(track.len)}</span>
        </div>
        <div className="mt-4 flex items-center justify-center gap-5">
          <button type="button" aria-label="Previous" onClick={() => go(-1)} className="text-muted-foreground hover:text-foreground">
            <SkipBack className="h-5 w-5" />
          </button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            aria-label={playing ? "Pause" : "Play"}
            onClick={() => setPlaying((p) => !p)}
            className="grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow"
          >
            {playing ? <Pause className="h-6 w-6" /> : <Play className="ml-0.5 h-6 w-6" />}
          </motion.button>
          <button type="button" aria-label="Next" onClick={() => go(1)} className="text-muted-foreground hover:text-foreground">
            <SkipForward className="h-5 w-5" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => setPip((p) => !p)}
          className={cn(
            "mx-auto mt-auto flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px]",
            pip ? "border-primary text-primary" : "border-border text-muted-foreground",
          )}
        >
          <PictureInPicture2 className="h-3.5 w-3.5" /> Picture-in-Picture
        </button>
      </div>
    </PhoneFrame>
  );
}

/* ---------------- Quran Tutor booking ---------------- */
const ROLES = ["Student", "Parent", "Tutor"] as const;
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const TIMES = ["4 PM", "5 PM", "6 PM", "7 PM"];

function BookingDemo() {
  const [role, setRole] = useState<(typeof ROLES)[number]>("Student");
  const [booked, setBooked] = useState<string[]>(["Tue-5 PM"]);
  const [taken] = useState<string[]>(["Mon-6 PM", "Wed-4 PM", "Thu-7 PM"]);
  const [flash, setFlash] = useState<string | null>(null);

  const book = (k: string) => {
    if (role !== "Student" || taken.includes(k)) return;
    setBooked((b) => (b.includes(k) ? b.filter((x) => x !== k) : [...b, k]));
    setFlash(k);
    setTimeout(() => setFlash(null), 1200);
  };

  return (
    <BrowserFrame url="quran-tutor.app/schedule">
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-display text-base font-bold">Weekly sessions</p>
          <div className="flex rounded-full border border-border p-0.5">
            {ROLES.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={cn("relative rounded-full px-3 py-1 text-xs", role === r ? "text-primary-foreground" : "text-muted-foreground")}
              >
                {role === r && <motion.span layoutId="role-pill" className="absolute inset-0 rounded-full bg-primary" />}
                <span className="relative">{r}</span>
              </button>
            ))}
          </div>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {role === "Student" && "Tap a free slot to book a live WebRTC class."}
          {role === "Parent" && "Monitor your child's booked sessions and attendance."}
          {role === "Tutor" && "Your teaching schedule across all students."}
        </p>
        <div className="mt-4 grid grid-cols-[auto_repeat(5,minmax(0,1fr))] gap-1.5 text-center text-[11px]">
          <span />
          {DAYS.map((d) => (
            <span key={d} className="font-mono text-muted-foreground">
              {d}
            </span>
          ))}
          {TIMES.map((t) => (
            <FragmentRow key={t} time={t}>
              {DAYS.map((d) => {
                const k = `${d}-${t}`;
                const isTaken = taken.includes(k);
                const isMine = booked.includes(k);
                return (
                  <motion.button
                    key={k}
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => book(k)}
                    animate={flash === k ? { scale: [1, 1.12, 1] } : {}}
                    className={cn(
                      "h-9 rounded-lg border text-[10px] font-medium transition-colors",
                      isMine && "border-primary bg-primary text-primary-foreground",
                      isTaken && !isMine && "border-border bg-muted text-muted-foreground line-through",
                      !isMine && !isTaken && "border-dashed border-border hover:border-primary hover:text-primary",
                    )}
                  >
                    {isMine ? (role === "Tutor" ? "Ali" : "Booked") : isTaken ? (role === "Tutor" ? "Sara" : "Full") : "Free"}
                  </motion.button>
                );
              })}
            </FragmentRow>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px]">
          <span className="rounded-full bg-primary/15 px-2.5 py-1 text-primary">{booked.length} booked</span>
          {role === "Parent" && <span className="rounded-full bg-success/15 px-2.5 py-1 text-success">Attendance 100%</span>}
          <span className="rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">Role: {role}</span>
        </div>
      </div>
    </BrowserFrame>
  );
}

function FragmentRow({ time, children }: { time: string; children: ReactNode }) {
  return (
    <>
      <span className="self-center pr-1 text-left font-mono text-muted-foreground">{time}</span>
      {children}
    </>
  );
}

/* ---------------- E-commerce cart ---------------- */
const PRODUCTS = [
  { id: "p1", name: "Wireless Earbuds", price: 4999 },
  { id: "p2", name: "Smart Watch", price: 8999 },
  { id: "p3", name: "Laptop Stand", price: 2499 },
];

function CartDemo() {
  const [cart, setCart] = useState<Record<string, number>>({ p2: 1 });
  const [ordered, setOrdered] = useState(false);
  const total = useMemo(() => PRODUCTS.reduce((s, p) => s + (cart[p.id] ?? 0) * p.price, 0), [cart]);
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const set = (id: string, d: number) =>
    setCart((c) => {
      const n = Math.max(0, (c[id] ?? 0) + d);
      const next = { ...c, [id]: n };
      if (!n) delete next[id];
      return next;
    });

  return (
    <BrowserFrame url="shop.dev/cart">
      <div className="grid gap-4 p-4 sm:grid-cols-[1fr_200px] sm:p-5">
        <ul className="space-y-2">
          {PRODUCTS.map((p) => (
            <li key={p.id} className="flex items-center gap-3 rounded-xl border border-border p-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-primary/30 to-highlight/30">
                <ShoppingBag className="h-4 w-4 text-primary" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{p.name}</span>
                <span className="font-mono text-xs text-muted-foreground">Rs {p.price.toLocaleString()}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <button type="button" aria-label="Decrease" onClick={() => set(p.id, -1)} className="grid h-7 w-7 place-items-center rounded-full border border-border">
                  <Minus className="h-3 w-3" />
                </button>
                <motion.span key={cart[p.id] ?? 0} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="w-5 text-center font-mono text-sm">
                  {cart[p.id] ?? 0}
                </motion.span>
                <button type="button" aria-label="Increase" onClick={() => set(p.id, 1)} className="grid h-7 w-7 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Plus className="h-3 w-3" />
                </button>
              </span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col rounded-xl bg-surface p-4">
          <p className="text-xs text-muted-foreground">{count} items</p>
          <motion.p key={total} initial={{ scale: 1.15 }} animate={{ scale: 1 }} className="mt-1 font-display text-2xl font-bold">
            Rs {total.toLocaleString()}
          </motion.p>
          <button
            type="button"
            disabled={!count}
            onClick={() => {
              setOrdered(true);
              setTimeout(() => {
                setOrdered(false);
                setCart({});
              }, 1800);
            }}
            className="mt-auto rounded-full bg-primary py-2 text-sm font-semibold text-primary-foreground disabled:opacity-40"
          >
            {ordered ? "Placing…" : "Checkout"}
          </button>
          <AnimatePresence>
            {ordered && (
              <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 flex items-center gap-1 text-xs text-success">
                <CheckCircle2 className="h-3.5 w-3.5" /> Order confirmed
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </BrowserFrame>
  );
}

/* ---------------- Data cleaning ---------------- */
const RAW = [
  { age: "54", chol: "239", bp: "", target: "1" },
  { age: "", chol: "564", bp: "130", target: "0" },
  { age: "61", chol: "", bp: "148", target: "1" },
  { age: "54", chol: "239", bp: "", target: "1" },
  { age: "47", chol: "204", bp: "120", target: "0" },
];
const CLEAN = [
  { age: "54", chol: "239", bp: "130", target: "1" },
  { age: "54", chol: "371*", bp: "130", target: "0" },
  { age: "61", chol: "239", bp: "148", target: "1" },
  { age: "47", chol: "204", bp: "120", target: "0" },
];

function DataDemo() {
  const [clean, setClean] = useState(false);
  const rows = clean ? CLEAN : RAW;
  return (
    <BrowserFrame url="notebook · heart.ipynb">
      <div className="p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-muted-foreground">
            df.shape → <span className="text-foreground">({rows.length}, 4)</span> · nulls →{" "}
            <span className={clean ? "text-success" : "text-destructive"}>{clean ? 0 : 4}</span>
          </p>
          <button type="button" onClick={() => setClean((c) => !c)} className="rounded-full bg-primary px-4 py-1.5 text-xs font-semibold text-primary-foreground">
            {clean ? "↺ Show raw" : "▶ Run clean pipeline"}
          </button>
        </div>
        <div className="mt-4 overflow-hidden rounded-xl border border-border">
          <table className="w-full font-mono text-xs">
            <thead className="bg-surface text-muted-foreground">
              <tr>
                {["age", "chol", "bp", "target"].map((h) => (
                  <th key={h} className="px-3 py-2 text-left font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {rows.map((r, i) => (
                  <motion.tr key={`${clean}-${i}`} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }} className="border-t border-border">
                    {(["age", "chol", "bp", "target"] as const).map((k) => (
                      <td key={k} className={cn("px-3 py-2", !r[k] && "bg-destructive/15 text-destructive")}>
                        {r[k] || "NaN"}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-muted-foreground">
          {clean ? "Duplicates dropped · median imputation · outliers clipped (*) with IQR" : "Raw data: duplicates, missing values and an outlier cholesterol reading"}
        </p>
      </div>
    </BrowserFrame>
  );
}

function IframeDemo({ url }: { url: string }) {
  return (
    <BrowserFrame url={url.replace(/^https?:\/\//, "")}>
      <iframe src={url} title="Live preview" className="h-[460px] w-full bg-background" loading="lazy" />
    </BrowserFrame>
  );
}

export function ProjectDemo({ project }: { project: Project }) {
  if (project.demo === "iframe" && project.liveUrl) return <IframeDemo url={project.liveUrl} />;
  switch (project.demo) {
    case "player":
      return <PlayerDemo />;
    case "quran":
      return (
        <Suspense fallback={<div className="grid h-72 place-items-center text-sm text-muted-foreground">Loading preview…</div>}>
          <QuranDemo />
        </Suspense>
      );
    case "booking":
      return <BookingDemo />;
    case "cart":
      return <CartDemo />;
    case "data":
      return <DataDemo />;
    default:
      return project.liveUrl ? <IframeDemo url={project.liveUrl} /> : null;
  }
}

export { hasDemo } from "./demo-utils";
