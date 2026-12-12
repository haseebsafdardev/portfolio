import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  Bell,
  BellOff,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Check,
  Clock3,
  Compass,
  LocateFixed,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { PhoneFrame } from "./PhoneFrame";
import { angleDiff, nextPrayerIndex, qiblaBearing } from "@/lib/qibla";
import { cn } from "@/lib/utils";

type Tab = "quran" | "qibla" | "prayer" | "azkar";
const TABS: { id: Tab; label: string; icon: typeof BookOpen }[] = [
  { id: "quran", label: "Quran", icon: BookOpen },
  { id: "qibla", label: "Qibla", icon: Compass },
  { id: "prayer", label: "Prayer", icon: Clock3 },
  { id: "azkar", label: "Azkar", icon: Sparkles },
];

const pane = {
  initial: { opacity: 0, y: 16, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -16, filter: "blur(6px)" },
  transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const },
};

const AMIRI_HREF = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&display=swap";

/** The Arabic font is only needed here, so it loads with the demo instead of on every page. */
function useAmiriFont() {
  useEffect(() => {
    if (document.querySelector(`link[href="${AMIRI_HREF}"]`)) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = AMIRI_HREF;
    document.head.appendChild(link);
  }, []);
}

export function QuranDemo() {
  useAmiriFont();
  const [tab, setTab] = useState<Tab>("quran");
  return (
    <PhoneFrame>
      <div className="flex h-full flex-col">
        <div className="relative min-h-0 flex-1">
          <AnimatePresence mode="wait">
            <motion.div key={tab} {...pane} className="absolute inset-0">
              {tab === "quran" && <Reader />}
              {tab === "qibla" && <Qibla />}
              {tab === "prayer" && <Prayers />}
              {tab === "azkar" && <Azkar />}
            </motion.div>
          </AnimatePresence>
        </div>
        <nav className="grid grid-cols-4 border-t border-border bg-surface px-1.5 pb-3 pt-1.5">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "relative flex flex-col items-center gap-0.5 rounded-xl py-1.5 text-[10px] font-medium transition-colors",
                tab === t.id ? "text-primary" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab === t.id && (
                <motion.span layoutId="quran-tab" className="absolute inset-0 rounded-xl bg-primary/10" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <motion.span whileHover={{ y: -2, scale: 1.12 }} whileTap={{ scale: 0.9 }} className="relative">
                <t.icon className="h-4 w-4" />
              </motion.span>
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </PhoneFrame>
  );
}

/* ---------------- Reader ---------------- */
const SURAHS = [
  { n: 1, en: "Al-Fatihah", ar: "الفاتحة", ayahs: 7 },
  { n: 2, en: "Al-Baqarah", ar: "البقرة", ayahs: 286 },
  { n: 18, en: "Al-Kahf", ar: "الكهف", ayahs: 110 },
  { n: 36, en: "Ya-Sin", ar: "يس", ayahs: 83 },
  { n: 55, en: "Ar-Rahman", ar: "الرحمن", ayahs: 78 },
  { n: 67, en: "Al-Mulk", ar: "الملك", ayahs: 30 },
  { n: 112, en: "Al-Ikhlas", ar: "الإخلاص", ayahs: 4 },
];

function Reader() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<(typeof SURAHS)[number] | null>(null);
  const [marks, setMarks] = useState<number[]>([18]);
  const list = SURAHS.filter((s) => `${s.en} ${s.n}`.toLowerCase().includes(q.toLowerCase()));
  const toggle = (n: number) => setMarks((m) => (m.includes(n) ? m.filter((x) => x !== n) : [...m, n]));

  return (
    <AnimatePresence mode="wait">
      {!open ? (
        <motion.div key="list" initial={{ x: -40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -40, opacity: 0 }} className="flex h-full flex-col p-4 pt-11">
          <p className="font-display text-lg font-bold">القرآن الكريم</p>
          <p className="text-[11px] text-muted-foreground">114 Surahs · {marks.length} bookmarked</p>
          <label className="mt-3 flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2 transition-colors focus-within:border-primary">
            <Search className="h-3.5 w-3.5 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search surah"
              className="w-full bg-transparent text-xs outline-none placeholder:text-muted-foreground"
            />
          </label>
          <ul className="mt-3 flex-1 space-y-1.5 overflow-y-auto pr-1">
            {list.map((s, idx) => (
              <motion.li key={s.n} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }}>
                <motion.button
                  type="button"
                  whileHover={{ x: 4 }}
                  onClick={() => setOpen(s)}
                  className="group flex w-full items-center gap-3 rounded-xl px-2 py-2 text-left transition-colors hover:bg-secondary"
                >
                  <span className="grid h-8 w-8 shrink-0 rotate-45 place-items-center rounded-md border border-primary/40 transition-transform duration-500 group-hover:rotate-[225deg] group-hover:bg-primary/10">
                    <span className="-rotate-45 font-mono text-[10px] text-primary group-hover:rotate-[-225deg]">{s.n}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold">{s.en}</span>
                    <span className="text-[10px] text-muted-foreground">{s.ayahs} ayahs</span>
                  </span>
                  <span className="font-['Amiri'] text-base text-primary">{s.ar}</span>
                  {marks.includes(s.n) && <BookmarkCheck className="h-3.5 w-3.5 text-highlight" />}
                </motion.button>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      ) : (
        <motion.div key="read" initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} className="flex h-full flex-col p-4 pt-11">
          <div className="flex items-center justify-between">
            <button type="button" onClick={() => setOpen(null)} className="text-xs text-primary">
              ← Surahs
            </button>
            <motion.button type="button" aria-label="Bookmark" whileTap={{ scale: 0.8 }} whileHover={{ scale: 1.15 }} onClick={() => toggle(open.n)}>
              {marks.includes(open.n) ? <BookmarkCheck className="h-5 w-5 text-highlight" /> : <Bookmark className="h-5 w-5 text-muted-foreground" />}
            </motion.button>
          </div>
          <div className="mt-6 rounded-2xl bg-gradient-to-br from-primary/20 to-highlight/10 p-5 text-center">
            <p className="font-['Amiri'] text-3xl text-foreground">{open.ar}</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {open.en} · {open.ayahs} ayahs
            </p>
          </div>
          <p dir="rtl" className="mt-8 text-center font-['Amiri'] text-2xl leading-loose text-foreground">
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
          <p className="mt-3 text-center text-[11px] text-muted-foreground">In the name of Allah, the Most Gracious, the Most Merciful</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Qibla compass ---------------- */
const DEFAULT_PLACE = { name: "Khushab", lat: 32.2955, lng: 72.3489 };

function Qibla() {
  const [place, setPlace] = useState(DEFAULT_PLACE);
  const [heading, setHeading] = useState(0);
  const [locating, setLocating] = useState(false);
  const qibla = qiblaBearing(place.lat, place.lng);
  const aligned = angleDiff(heading, qibla) <= 5;

  const locate = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setPlace({ name: "Your location", lat: p.coords.latitude, lng: p.coords.longitude });
        setLocating(false);
      },
      () => setLocating(false),
      { timeout: 8000 },
    );
  };

  return (
    <div className="flex h-full flex-col items-center p-4 pt-11">
      <p className="self-start font-display text-lg font-bold">Qibla</p>
      <p className="self-start text-[11px] text-muted-foreground">
        {place.name} · Qibla at {Math.round(qibla)}°
      </p>

      <div className="relative mt-5 h-44 w-44">
        {/* fixed phone pointer */}
        <span className={cn("absolute -top-2 left-1/2 z-10 h-0 w-0 -translate-x-1/2 border-x-[7px] border-t-[12px] border-x-transparent transition-colors", aligned ? "border-t-success" : "border-t-foreground")} />
        <motion.div
          animate={{ rotate: -heading, boxShadow: aligned ? "0 0 40px -6px var(--success)" : "0 0 0 0 transparent" }}
          transition={{ type: "spring", stiffness: 90, damping: 16 }}
          className="absolute inset-0 rounded-full border-2 border-border bg-surface"
        >
          {Array.from({ length: 36 }, (_, i) => (
            <span
              key={i}
              className={cn("absolute left-1/2 top-1 w-px origin-[50%_84px]", i % 9 === 0 ? "h-3 bg-foreground" : "h-1.5 bg-muted-foreground/50")}
              style={{ transform: `translateX(-50%) rotate(${i * 10}deg)` }}
            />
          ))}
          {["N", "E", "S", "W"].map((d, i) => (
            <span
              key={d}
              className={cn("absolute inset-0 flex justify-center pt-5 font-mono text-[11px] font-semibold", d === "N" ? "text-destructive" : "text-muted-foreground")}
              style={{ transform: `rotate(${i * 90}deg)` }}
            >
              {d}
            </span>
          ))}
          {/* Kaaba marker */}
          <span className="absolute inset-0 flex justify-center" style={{ transform: `rotate(${qibla}deg)` }}>
            <span className="mt-9 flex flex-col items-center">
              <span className="grid h-6 w-6 place-items-center rounded-md bg-foreground text-[11px] text-background">🕋</span>
              <span className="mt-0.5 h-10 w-0.5 rounded-full bg-gradient-to-b from-primary to-transparent" />
            </span>
          </span>
        </motion.div>
        <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary shadow-glow" />
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={aligned ? "yes" : "no"}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className={cn("mt-5 flex items-center gap-1.5 text-xs font-semibold", aligned ? "text-success" : "text-muted-foreground")}
        >
          {aligned ? (
            <>
              <Check className="h-3.5 w-3.5" /> You're facing the Qibla
            </>
          ) : (
            <>Turn {((qibla - heading + 540) % 360) - 180 > 0 ? "right" : "left"} · heading {Math.round(heading)}°</>
          )}
        </motion.p>
      </AnimatePresence>

      <label className="mt-3 w-full">
        <span className="sr-only">Phone heading</span>
        <input type="range" min={0} max={359} value={heading} onChange={(e) => setHeading(Number(e.target.value))} className="w-full accent-[var(--primary)]" />
      </label>
      <div className="mt-2 flex w-full gap-2">
        <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} type="button" onClick={() => setHeading(Math.round(qibla))} className="flex-1 rounded-xl bg-primary py-2 text-[11px] font-semibold text-primary-foreground">
          Find Qibla
        </motion.button>
        <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }} type="button" onClick={locate} className="flex items-center gap-1 rounded-xl border border-border px-3 py-2 text-[11px]">
          <LocateFixed className={cn("h-3.5 w-3.5", locating && "animate-spin")} /> Locate
        </motion.button>
      </div>
    </div>
  );
}

/* ---------------- Prayer times ---------------- */
const PRAYERS = [
  { name: "Fajr", ar: "الفجر", time: "05:12" },
  { name: "Dhuhr", ar: "الظهر", time: "11:58" },
  { name: "Asr", ar: "العصر", time: "14:52" },
  { name: "Maghrib", ar: "المغرب", time: "17:17" },
  { name: "Isha", ar: "العشاء", time: "18:40" },
];
const toMinutes = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};
const fmt12 = (t: string) => {
  const [h = 0, m = 0] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};

function Prayers() {
  const [now, setNow] = useState<Date | null>(null);
  const [alerts, setAlerts] = useState<Record<string, boolean>>({ Fajr: true, Maghrib: true });

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const nowSec = now ? now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds() : 0;
  const next = nextPrayerIndex(PRAYERS.map((p) => toMinutes(p.time)), Math.floor(nowSec / 60));
  const nextP = PRAYERS[next]!;
  let left = toMinutes(nextP.time) * 60 - nowSec;
  if (left <= 0) left += 24 * 3600;
  const hh = Math.floor(left / 3600);
  const mm = Math.floor((left % 3600) / 60);
  const ss = left % 60;

  return (
    <div className="flex h-full flex-col p-4 pt-11">
      <p className="font-display text-lg font-bold">Prayer times</p>
      <p className="text-[11px] text-muted-foreground">Khushab · sample timings</p>

      <motion.div layout className="relative mt-3 overflow-hidden rounded-2xl bg-gradient-to-br from-primary/25 to-highlight/15 p-4">
        <motion.span aria-hidden animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }} className="absolute -right-6 -top-6 h-20 w-20 rounded-full border border-dashed border-primary/40" />
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Next prayer</p>
        <p className="mt-0.5 flex items-baseline gap-2 font-display text-xl font-bold">
          {nextP.name} <span className="font-['Amiri'] text-base font-normal text-primary">{nextP.ar}</span>
        </p>
        <p className="mt-1 font-mono text-lg tabular-nums text-foreground" suppressHydrationWarning>
          {now ? `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}` : "--:--:--"}
        </p>
      </motion.div>

      <ul className="mt-3 flex-1 space-y-1.5 overflow-y-auto pr-1">
        {PRAYERS.map((p, i) => {
          const active = i === next;
          const on = !!alerts[p.name];
          return (
            <motion.li
              key={p.name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors",
                active ? "border-primary bg-primary/10" : "border-transparent hover:bg-secondary",
              )}
            >
              <span className="flex min-w-0 flex-1 items-baseline gap-1.5">
                <span className={cn("text-xs font-semibold", active && "text-primary")}>{p.name}</span>
                <span className="font-['Amiri'] text-xs text-muted-foreground">{p.ar}</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums">{fmt12(p.time)}</span>
              <motion.button
                type="button"
                aria-label={`${on ? "Mute" : "Enable"} ${p.name} alert`}
                whileTap={{ scale: 0.8, rotate: -15 }}
                onClick={() => setAlerts((a) => ({ ...a, [p.name]: !on }))}
                className={on ? "text-highlight" : "text-muted-foreground"}
              >
                {on ? <Bell className="h-3.5 w-3.5" /> : <BellOff className="h-3.5 w-3.5" />}
              </motion.button>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}

/* ---------------- Azkar ---------------- */
const AZKAR = [
  { ar: "سُبْحَانَ ٱللَّٰهِ", en: "SubhanAllah", meaning: "Glory be to Allah", target: 33 },
  { ar: "ٱلْحَمْدُ لِلَّٰهِ", en: "Alhamdulillah", meaning: "All praise is for Allah", target: 33 },
  { ar: "ٱللَّٰهُ أَكْبَرُ", en: "Allahu Akbar", meaning: "Allah is the Greatest", target: 34 },
];

function Azkar() {
  const [idx, setIdx] = useState(0);
  const [counts, setCounts] = useState<number[]>(AZKAR.map(() => 0));
  const z = AZKAR[idx]!;
  const count = counts[idx] ?? 0;
  const done = count >= z.target;
  const R = 54;
  const C = 2 * Math.PI * R;

  const tap = () => {
    if (done) return;
    const nextCount = count + 1;
    setCounts((c) => c.map((v, i) => (i === idx ? nextCount : v)));
    if (nextCount >= z.target && idx < AZKAR.length - 1) setTimeout(() => setIdx((i) => i + 1), 700);
  };

  return (
    <div className="flex h-full flex-col items-center p-4 pt-11">
      <div className="flex w-full items-center justify-between">
        <p className="font-display text-lg font-bold">Azkar</p>
        <motion.button
          type="button"
          aria-label="Reset counters"
          whileHover={{ rotate: -90 }}
          whileTap={{ scale: 0.85 }}
          onClick={() => {
            setCounts(AZKAR.map(() => 0));
            setIdx(0);
          }}
          className="text-muted-foreground"
        >
          <RotateCcw className="h-4 w-4" />
        </motion.button>
      </div>
      <div className="mt-2 flex w-full gap-1.5">
        {AZKAR.map((a, i) => (
          <button
            key={a.en}
            type="button"
            onClick={() => setIdx(i)}
            className={cn(
              "flex-1 truncate rounded-full border px-2 py-1 text-[10px] font-medium transition-all hover:-translate-y-0.5",
              i === idx ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground",
            )}
          >
            {(counts[i] ?? 0) >= a.target ? "✓ " : ""}
            {a.en}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mt-4 text-center">
          <p dir="rtl" className="font-['Amiri'] text-2xl text-foreground">{z.ar}</p>
          <p className="text-[11px] text-muted-foreground">{z.meaning}</p>
        </motion.div>
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={tap}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        aria-label={`Count ${z.en}`}
        className="relative mt-4 grid h-36 w-36 place-items-center rounded-full"
      >
        <svg viewBox="0 0 120 120" className="absolute inset-0 -rotate-90">
          <circle cx="60" cy="60" r={R} fill="none" stroke="var(--border)" strokeWidth="6" />
          <motion.circle
            cx="60"
            cy="60"
            r={R}
            fill="none"
            stroke={done ? "var(--success)" : "var(--primary)"}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={C}
            animate={{ strokeDashoffset: C * (1 - Math.min(count / z.target, 1)) }}
            transition={{ type: "spring", stiffness: 120, damping: 20 }}
          />
        </svg>
        <span className="relative text-center">
          <motion.span key={count} initial={{ scale: 1.4, opacity: 0.4 }} animate={{ scale: 1, opacity: 1 }} className="block font-display text-4xl font-extrabold tabular-nums">
            {count}
          </motion.span>
          <span className="text-[10px] text-muted-foreground">{done ? "Completed" : `of ${z.target} · tap`}</span>
        </span>
      </motion.button>
    </div>
  );
}
