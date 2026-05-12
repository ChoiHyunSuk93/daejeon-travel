import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  CalendarCheck,
  Camera,
  Clock,
  Coffee,
  Footprints,
  MapPin,
  Moon,
  Navigation,
  Phone,
  ShoppingBag,
  Star,
  Sun,
  Tag,
  Train,
  Utensils,
  Wallet,
  X,
} from "lucide-react";
import { DAYS, TRIP } from "./travelPlan";
import type { Activity, Day } from "./travelPlan";

const TYPE_META: Record<Activity["type"], { label: string; Icon: typeof MapPin }> = {
  move: { label: "MOVE", Icon: Train },
  food: { label: "EAT", Icon: Utensils },
  see: { label: "SEE", Icon: Camera },
  stay: { label: "STAY", Icon: Moon },
  cafe: { label: "CAFE", Icon: Coffee },
  shop: { label: "SHOP", Icon: ShoppingBag },
};

const primaryActivities = DAYS.flatMap((day) => day.acts.filter((act) => !act.optional));
const optionalActivities = DAYS.flatMap((day) => day.acts.filter((act) => act.optional));
const formatStat = (value: number) => String(value).padStart(2, "0");

function Marquee({ text }: { text: string }) {
  return (
    <div className="overflow-hidden border-y border-black/80 bg-[#f4ede2]">
      <motion.div
        className="flex whitespace-nowrap py-3"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span
            key={i}
            className="px-8 tracking-[0.3em] uppercase"
            style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12 }}
          >
            {text} ✺
          </span>
        ))}
      </motion.div>
    </div>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen overflow-hidden bg-[#0e0e0c] text-[#f4ede2]">
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #f4ede2 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative z-10 px-6 md:px-12 pt-8 pb-6 flex justify-between items-start border-b border-[#f4ede2]/20">
        <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] tracking-[0.25em] uppercase">
          <div>Itinerary No. 014</div>
          <div className="opacity-60 mt-1">Field Notes / Spring 2026</div>
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace" }} className="text-[11px] tracking-[0.25em] uppercase text-right">
          <div>{TRIP.dates}</div>
          <div className="opacity-60 mt-1">{TRIP.travelers}</div>
        </div>
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 px-6 md:px-12 pt-16 md:pt-24">
        <div
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 300,
            fontStyle: "italic",
            fontSize: "clamp(28px, 4vw, 48px)",
          }}
          className="mb-6 opacity-80"
        >
          a slow drift through —
        </div>
        <h1
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 800,
            fontSize: "clamp(72px, 16vw, 240px)",
            lineHeight: 0.85,
            letterSpacing: "-0.04em",
          }}
          className="mb-8"
        >
          {TRIP.title}
        </h1>
        <div className="flex flex-wrap gap-4 md:gap-12 items-end justify-between border-t border-[#f4ede2]/20 pt-8">
          <p
            style={{ fontFamily: "'Noto Serif KR', serif", fontSize: "clamp(18px, 2vw, 26px)" }}
            className="max-w-xl opacity-90"
          >
            {TRIP.subtitle}
          </p>
        </div>
      </motion.div>

      <div className="absolute bottom-8 left-6 md:left-12 right-6 md:right-12 z-10 flex justify-between items-end">
        <div
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-[10px] tracking-[0.3em] uppercase opacity-50"
        >
          ↓ scroll · {DAYS.length} days · 1 city · {primaryActivities.length} stops
        </div>
        <div className="text-right" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          <div className="text-[10px] tracking-[0.3em] uppercase opacity-50">N 36.3504°</div>
          <div className="text-[10px] tracking-[0.3em] uppercase opacity-50">E 127.3845°</div>
        </div>
      </div>
    </section>
  );
}

function StatStrip() {
  const items = [
    [formatStat(DAYS.length), "DAYS"],
    ["02", "NIGHTS"],
    [formatStat(primaryActivities.length), "STOPS"],
    [formatStat(optionalActivities.length), "ALT"],
    ["18:30", "RETURN"],
  ];

  return (
    <section className="bg-[#f4ede2] text-black border-b border-black/80">
      <div className="grid grid-cols-2 md:grid-cols-5">
        {items.map(([n, l], i) => (
          <div
            key={i}
            className={`px-6 py-10 ${i < items.length - 1 ? "md:border-r" : ""} border-b md:border-b-0 ${
              i % 2 === 0 ? "border-r md:border-r" : ""
            } border-black/20`}
          >
            <div
              style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontSize: n.length > 3 ? 48 : 64, lineHeight: 1 }}
            >
              {n}
            </div>
            <div
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="mt-2 text-[10px] tracking-[0.3em] uppercase opacity-60"
            >
              {l}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function DaySection({ day, idx, onOpen }: { day: Day; idx: number; onOpen: (a: Activity) => void }) {
  const dark = idx % 2 === 1;
  const bg = dark ? "bg-[#0e0e0c] text-[#f4ede2]" : "bg-[#f4ede2] text-black";
  const accent = dark ? "#e85a3c" : "#c43c1d";
  const line = dark ? "border-[#f4ede2]/15" : "border-black/15";

  return (
    <section id={`day-${day.n}`} className={`${bg} relative`}>
      <div className={`sticky top-0 z-20 ${bg} border-b ${line} backdrop-blur`}>
        <div className="px-6 md:px-12 py-4 flex justify-between items-center">
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[11px] tracking-[0.25em] uppercase opacity-70"
          >
            DAY 0{day.n} / {day.weekday} {day.date}
          </div>
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[11px] tracking-[0.25em] uppercase opacity-70 flex items-center gap-2"
          >
            <Sun className="w-3 h-3" /> {day.weather} · {day.temp}
          </div>
        </div>
      </div>

      <div className="px-6 md:px-12 pt-16 md:pt-24 pb-8 grid md:grid-cols-12 gap-6">
        <div className="md:col-span-5">
          <div
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 800,
              fontSize: "clamp(96px, 18vw, 280px)",
              lineHeight: 0.8,
              letterSpacing: "-0.05em",
              color: accent,
            }}
          >
            0{day.n}
          </div>
        </div>
        <div className="md:col-span-7 flex flex-col justify-end">
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[11px] tracking-[0.3em] uppercase mb-4 opacity-60"
          >
            {day.city}
          </div>
          <h2
            style={{
              fontFamily: "'Noto Serif KR', serif",
              fontWeight: 800,
              fontSize: "clamp(32px, 5vw, 64px)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            {day.theme}
          </h2>
        </div>
      </div>

      <div className="px-6 md:px-12 pb-24">
        <div className="grid md:grid-cols-12 gap-x-6">
          <div className="md:col-span-1 hidden md:block" />
          <div className="md:col-span-11">
            <div className={`border-t ${line}`}>
              {day.acts.map((a, i) => (
                <ActivityRow
                  key={`${a.time}-${a.title}`}
                  act={a}
                  accent={accent}
                  line={line}
                  last={i === day.acts.length - 1}
                  onOpen={onOpen}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <RouteMap day={day} dark={dark} accent={accent} />
    </section>
  );
}

function ActivityRow({
  act,
  accent,
  line,
  last,
  onOpen,
}: {
  act: Activity;
  accent: string;
  line: string;
  last: boolean;
  onOpen: (a: Activity) => void;
}) {
  const { Icon, label } = TYPE_META[act.type];
  const [hover, setHover] = useState(false);

  return (
    <motion.div
      onHoverStart={() => setHover(true)}
      onHoverEnd={() => setHover(false)}
      onClick={() => onOpen(act)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(act);
        }
      }}
      className={`grid grid-cols-12 gap-2 md:gap-6 py-6 md:py-8 ${
        last ? "" : `border-b ${line}`
      } relative cursor-pointer overflow-hidden focus:outline-none`}
    >
      <motion.div
        className="absolute inset-0 z-0"
        style={{ background: accent, originY: 1 }}
        initial={{ scaleY: 0 }}
        animate={{ scaleY: hover ? 1 : 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className={`col-span-3 md:col-span-2 relative z-10 ${hover ? "text-[#f4ede2]" : ""}`}>
        <div
          className="break-words leading-tight"
          style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: act.time.length > 8 ? 14 : 22 }}
        >
          {act.time}
        </div>
        {act.duration && (
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[10px] tracking-[0.2em] uppercase opacity-60 mt-1 flex items-center gap-1"
          >
            <Clock className="w-3 h-3" /> {act.duration}
          </div>
        )}
      </div>
      <div className={`col-span-7 md:col-span-7 relative z-10 ${hover ? "text-[#f4ede2]" : ""}`}>
        <div
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-[10px] tracking-[0.3em] uppercase opacity-60 mb-2 flex items-center gap-2"
        >
          <Icon className="w-3 h-3" />
          {label}
          {act.optional && <span className="text-[#f4ede2] bg-[#c43c1d] px-2 py-0.5">ALT</span>}
        </div>
        <h3
          style={{
            fontFamily: "'Noto Serif KR', serif",
            fontWeight: 800,
            fontSize: "clamp(24px, 3.2vw, 42px)",
            lineHeight: 1.08,
            letterSpacing: "-0.02em",
          }}
        >
          {act.title}
        </h3>
        <p style={{ fontFamily: "'Noto Serif KR', serif" }} className="mt-2 text-sm md:text-base opacity-70">
          {act.place}
        </p>
        {act.tags && act.tags.length > 0 && (
          <div className="mt-4 hidden md:flex flex-wrap gap-2">
            {act.tags.slice(0, 4).map((tag) => (
              <span
                key={tag}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className={`text-[9px] tracking-[0.2em] uppercase border px-2.5 py-1 rounded-full ${
                  hover ? "border-[#f4ede2]/40" : "border-current/25"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
      <div className={`col-span-2 md:col-span-3 relative z-10 flex flex-col items-end justify-between ${hover ? "text-[#f4ede2]" : ""}`}>
        <div className="text-right">
          {act.cost && (
            <div
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="hidden md:block text-[10px] tracking-[0.2em] uppercase opacity-60"
            >
              {act.cost}
            </div>
          )}
          {act.rating !== undefined && (
            <div
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="mt-2 text-[10px] tracking-[0.2em] uppercase opacity-60 hidden md:flex items-center justify-end gap-1"
            >
              <Star className="w-3 h-3" /> {act.rating}
            </div>
          )}
        </div>
        <motion.div animate={{ x: hover ? 4 : 0, y: hover ? -4 : 0, rotate: hover ? 45 : 0 }}>
          <ArrowUpRight className="w-5 h-5 md:w-7 md:h-7" />
        </motion.div>
      </div>
    </motion.div>
  );
}

function RouteMap({ day, dark, accent }: { day: Day; dark: boolean; accent: string }) {
  const stops = day.acts.filter((a) => !a.optional);
  const w = 900;
  const h = 220;
  const points = stops.map((_, i) => {
    const x = 60 + (i * (w - 120)) / Math.max(stops.length - 1, 1);
    const y = 110 + Math.sin(i * 1.3 + day.n) * 50;
    return [x, y] as const;
  });
  const path = points
    .map(([x, y], i) => {
      if (i === 0) return `M ${x} ${y}`;
      const [px, py] = points[i - 1];
      const cx = (px + x) / 2;
      return `Q ${cx} ${py} ${x} ${y}`;
    })
    .join(" ");
  const stroke = dark ? "#f4ede2" : "#0e0e0c";

  return (
    <div className={`px-6 md:px-12 pb-24 border-t ${dark ? "border-[#f4ede2]/15" : "border-black/15"}`}>
      <div
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
        className="text-[10px] tracking-[0.3em] uppercase opacity-60 py-4 flex items-center gap-2"
      >
        <Footprints className="w-3 h-3" /> ROUTE / DAY 0{day.n}
      </div>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full overflow-visible" role="img" aria-label={`Day ${day.n} route`}>
        <path d={path} fill="none" stroke={stroke} strokeOpacity="0.3" strokeWidth="1" strokeDasharray="3 4" />
        {points.map(([x, y], i) => (
          <g key={`${day.n}-${i}`}>
            <circle
              cx={x}
              cy={y}
              r={i === 0 || i === points.length - 1 ? 8 : 5}
              fill={i === 0 || i === points.length - 1 ? accent : stroke}
            />
            <text
              x={x}
              y={y - 16}
              textAnchor="middle"
              fill={stroke}
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, letterSpacing: 1 }}
            >
              {String(i + 1).padStart(2, "0")}
            </text>
            <text
              x={x}
              y={y + 24}
              textAnchor="middle"
              fill={stroke}
              opacity={0.6}
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9 }}
            >
              {stops[i].time}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

function DetailPanel({ act, onClose }: { act: Activity | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {act && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 240 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[480px] bg-[#f4ede2] text-black overflow-y-auto"
          >
            <DetailContent act={act} onClose={onClose} />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function DetailContent({ act, onClose }: { act: Activity; onClose: () => void }) {
  const { Icon, label } = TYPE_META[act.type];
  const mapUrl = buildNaverSearchUrl(act);

  return (
    <div className="min-h-full flex flex-col">
      <div className="px-6 md:px-8 pt-6 pb-4 flex justify-between items-center border-b border-black/15 sticky top-0 bg-[#f4ede2] z-10">
        <div
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-[10px] tracking-[0.3em] uppercase opacity-60 flex items-center gap-2"
        >
          <Icon className="w-3 h-3" /> {label} · {act.time}
        </div>
        <button
          onClick={onClose}
          className="w-9 h-9 rounded-full bg-black text-[#f4ede2] flex items-center justify-center hover:bg-[#c43c1d] transition-colors"
          aria-label="close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {act.photo && (
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-black/5">
          <img src={act.photo} alt={act.title} className="w-full h-full object-cover" loading="lazy" />
          {act.optional && (
            <div
              className="absolute top-3 left-3 bg-[#c43c1d] text-[#f4ede2] px-3 py-1.5"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span className="text-[10px] tracking-[0.3em] uppercase">ALT · OPTIONAL</span>
            </div>
          )}
        </div>
      )}

      <div className="px-6 md:px-8 py-8 flex-1">
        <div
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-[10px] tracking-[0.3em] uppercase opacity-60 mb-2"
        >
          {act.place}
        </div>
        <h3
          style={{
            fontFamily: "'Noto Serif KR', serif",
            fontWeight: 800,
            fontSize: "clamp(32px, 5vw, 48px)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          {act.title}
        </h3>

        {act.note && (
          <p
            style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: 18, lineHeight: 1.6 }}
            className="mt-4 opacity-80"
          >
            “{act.note}”
          </p>
        )}

        {act.tags && act.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2">
            {act.tags.map((t) => (
              <span
                key={t}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-[10px] tracking-[0.2em] uppercase border border-black/30 px-3 py-1.5 rounded-full"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        <div className="mt-10 grid grid-cols-2 gap-px bg-black/15 border border-black/15">
          {act.duration && <Cell icon={Clock} label="DURATION" value={act.duration} />}
          {act.cost && <Cell icon={Wallet} label="COST" value={act.cost} />}
          {act.rating !== undefined && <Cell icon={Star} label="RATING" value={`${act.rating} / 5`} />}
          {act.phone && <Cell icon={Phone} label="PHONE" value={act.phone} />}
          {act.address && <Cell icon={MapPin} label="ADDRESS" value={act.address} wide />}
        </div>

        {act.tip && (
          <div className="mt-8 border-l-2 border-[#c43c1d] pl-4 py-2">
            <div
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-[10px] tracking-[0.3em] uppercase opacity-60 mb-1 flex items-center gap-2"
            >
              <Tag className="w-3 h-3" /> TIP
            </div>
            <p style={{ fontFamily: "'Noto Serif KR', serif" }} className="text-base">
              {act.tip}
            </p>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-3">
          {act.bookingUrl && (
            <a
              href={act.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between bg-[#c43c1d] text-[#f4ede2] px-5 py-4 hover:bg-[#e85a3c] transition-colors"
            >
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-[11px] tracking-[0.3em] uppercase flex items-center gap-2"
              >
                <CalendarCheck className="w-4 h-4" /> BOOKING
              </span>
              <motion.span className="block" whileHover={{ rotate: 45 }}>
                <ArrowUpRight className="w-5 h-5" />
              </motion.span>
            </a>
          )}
          <a
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between bg-[#0e0e0c] text-[#f4ede2] px-5 py-4 hover:bg-[#c43c1d] transition-colors"
          >
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className="text-[11px] tracking-[0.3em] uppercase flex items-center gap-2"
            >
              <Navigation className="w-4 h-4" /> OPEN IN NAVER MAP
            </span>
            <motion.span className="block" whileHover={{ rotate: 45 }}>
              <ArrowUpRight className="w-5 h-5" />
            </motion.span>
          </a>
          <button
            onClick={onClose}
            className="border border-black/30 px-5 py-4 hover:bg-black hover:text-[#f4ede2] transition-colors"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="text-[11px] tracking-[0.3em] uppercase">CLOSE DETAIL</span>
          </button>
        </div>
      </div>

      <div className="px-6 md:px-8 py-4 border-t border-black/15">
        <div
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-[9px] tracking-[0.3em] uppercase opacity-50"
        >
          Field Notes / detail panel
        </div>
      </div>
    </div>
  );
}

function Cell({
  icon: Icon,
  label,
  value,
  wide,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  wide?: boolean;
}) {
  return (
    <div className={`bg-[#f4ede2] p-4 ${wide ? "col-span-2" : ""}`}>
      <div
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
        className="text-[9px] tracking-[0.3em] uppercase opacity-60 flex items-center gap-2 mb-2"
      >
        <Icon className="w-3 h-3" /> {label}
      </div>
      <div style={{ fontFamily: "'Inter', sans-serif" }} className="text-sm">
        {value}
      </div>
    </div>
  );
}

function DayNav({ active, onJump }: { active: number; onJump: (id: string) => void }) {
  return (
    <nav className="fixed left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 hidden sm:block mix-blend-difference text-white">
      <div className="flex flex-col gap-3">
        {DAYS.map((d) => (
          <button key={d.n} onClick={() => onJump(`day-${d.n}`)} className="group flex items-center gap-3">
            <span
              className={`block h-px transition-all duration-500 ${
                active === d.n ? "w-12 bg-current" : "w-4 bg-current/40 group-hover:w-8"
              }`}
            />
            <span
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
              className={`text-[10px] tracking-[0.2em] transition-opacity ${
                active === d.n ? "opacity-100" : "opacity-40 group-hover:opacity-80"
              }`}
            >
              0{d.n}
            </span>
          </button>
        ))}
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer id="footer" className="bg-[#0e0e0c] text-[#f4ede2] px-6 md:px-12 py-16">
      <div className="grid md:grid-cols-3 gap-12 border-t border-[#f4ede2]/20 pt-12">
        <div>
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-4"
          >
            Packing
          </div>
          <ul style={{ fontFamily: "'Noto Serif KR', serif" }} className="space-y-2 text-base opacity-90">
            <li>— 가벼운 외투 1 (야간 도착)</li>
            <li>— 워킹화 (중앙로 도보)</li>
            <li>— 에코백 / 보냉백 (베이커리·소품)</li>
            <li>— 보조배터리</li>
          </ul>
        </div>
        <div>
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-4"
          >
            Reservations
          </div>
          <ul style={{ fontFamily: "'Noto Serif KR', serif" }} className="space-y-2 text-base opacity-90">
            <li>05.29 / 롯데시티호텔 대전 2박 연박</li>
            <li>05.30 / 콜드 버터 베이크 샵 본점 필수</li>
            <li>05.30 / 광천식당 좌석 가능 시 점심</li>
            <li>05.31 / 곳간집 예약 성공 시 별첨 반영</li>
            <li>05.31 / 18:30까지 서대전역 도착</li>
          </ul>
        </div>
        <div>
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[10px] tracking-[0.3em] uppercase opacity-50 mb-4"
          >
            Notes
          </div>
          <p
            style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", fontSize: 18, lineHeight: 1.5 }}
            className="opacity-80"
          >
            “빵집의 유리문, 오래된 상가의 불빛, 한빛탑 아래 오후. 사흘은 서두르지 않을 만큼만 채운다.”
          </p>
        </div>
      </div>
      <div className="mt-16 pt-6 border-t border-[#f4ede2]/20 flex justify-between items-center">
        <div
          style={{ fontFamily: "'JetBrains Mono', monospace" }}
          className="text-[10px] tracking-[0.3em] uppercase opacity-50"
        >
          © 2026 — Field Notes
        </div>
        <div style={{ fontFamily: "'Fraunces', serif", fontWeight: 800, fontStyle: "italic", fontSize: 28 }}>end.</div>
      </div>
    </footer>
  );
}

function searchTerm(a: Activity) {
  return a.search || a.title.replace(/^\[ALT\]\s*/, "");
}

function mapQuery(a: Activity) {
  return a.mapQuery || searchTerm(a);
}

function buildGoogleDirUrl(stops: Activity[]) {
  if (stops.length < 2) return null;
  const params = new URLSearchParams({
    api: "1",
    origin: mapQuery(stops[0]),
    destination: mapQuery(stops[stops.length - 1]),
    travelmode: "transit",
  });
  const waypoints = stops.slice(1, -1).map(mapQuery).join("|");
  if (waypoints) params.set("waypoints", waypoints);
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function buildGoogleStepDirUrl(origin: Activity, destination: Activity) {
  const params = new URLSearchParams({
    api: "1",
    origin: mapQuery(origin),
    destination: mapQuery(destination),
    travelmode: "transit",
  });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

function buildGoogleEmbedUrl(stops: Activity[]) {
  const params = new URLSearchParams({
    q: stops.map(mapQuery).join(" to "),
    hl: "ko",
    z: "12",
    output: "embed",
  });
  return `https://www.google.com/maps?${params.toString()}`;
}

function buildKakaoSearchUrl(a: Activity) {
  return `https://map.kakao.com/?q=${encodeURIComponent(mapQuery(a))}`;
}

function buildNaverSearchUrl(a: Activity) {
  return `https://map.naver.com/p/search/${encodeURIComponent(mapQuery(a))}`;
}

function OverviewMap({ onOpen }: { onOpen: (a: Activity) => void }) {
  const [filter, setFilter] = useState(DAYS[0].n);
  const day = DAYS.find((d) => d.n === filter)!;
  const stops = day.acts.filter((a) => !a.optional);
  const dirUrl = buildGoogleDirUrl(stops);

  return (
    <section className="bg-[#0e0e0c] text-[#f4ede2] border-y border-[#f4ede2]/15">
      <div className="px-6 md:px-12 pt-16 pb-6 flex flex-wrap justify-between items-end gap-6">
        <div>
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[10px] tracking-[0.3em] uppercase opacity-60 mb-2 flex items-center gap-2"
          >
            <Footprints className="w-3 h-3" /> OVERVIEW · 길찾기
          </div>
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 800,
              fontSize: "clamp(40px, 6vw, 88px)",
              lineHeight: 0.9,
              letterSpacing: "-0.03em",
            }}
          >
            tap to <em style={{ fontWeight: 400 }}>navigate.</em>
          </h2>
        </div>
        <div className="flex gap-2" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
          {DAYS.map((d) => (
            <button
              key={d.n}
              onClick={() => setFilter(d.n)}
              className={`px-4 py-2 text-[10px] tracking-[0.3em] uppercase border transition-colors ${
                filter === d.n ? "bg-[#f4ede2] text-black border-[#f4ede2]" : "border-[#f4ede2]/40 hover:border-[#f4ede2]"
              }`}
            >
              DAY 0{d.n}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 md:px-12 pb-16 grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 relative bg-[#161613] border border-[#f4ede2]/15 overflow-hidden aspect-[4/3] lg:aspect-auto lg:min-h-[560px]">
          <iframe
            key={`map-${filter}`}
            title={`Daejeon Day ${filter} map`}
            src={buildGoogleEmbedUrl(stops)}
            className="w-full h-full"
            style={{
              border: 0,
              filter: "grayscale(0.7) contrast(1.05) brightness(0.85)",
            }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div
            className="absolute inset-0 pointer-events-none mix-blend-multiply"
            style={{ background: "linear-gradient(180deg, rgba(14,14,12,0.0) 60%, rgba(14,14,12,0.4))" }}
          />
          <div
            className="absolute top-3 left-3 bg-[#0e0e0c]/80 backdrop-blur px-3 py-1.5 border border-[#f4ede2]/20"
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
          >
            <span className="text-[10px] tracking-[0.3em] uppercase">
              DAY 0{filter} · {day.weekday} {day.date} · {stops.length} STOPS
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col">
          {dirUrl && (
            <a
              href={dirUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between bg-[#c43c1d] text-[#f4ede2] px-5 py-5 hover:bg-[#e85a3c] transition-colors mb-3"
            >
              <span
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
                className="text-[11px] tracking-[0.3em] uppercase flex items-center gap-3"
              >
                <Navigation className="w-4 h-4" />
                DAY 0{filter} 전체동선 길찾기 열기
              </span>
              <motion.span whileHover={{ rotate: 45 }}>
                <ArrowUpRight className="w-5 h-5" />
              </motion.span>
            </a>
          )}

          <div className="border border-[#f4ede2]/15 divide-y divide-[#f4ede2]/10 max-h-[520px] overflow-y-auto">
            {stops.map((a, i) => {
              const { Icon } = TYPE_META[a.type];
              const next = stops[i + 1];
              const stepUrl = next ? buildGoogleStepDirUrl(a, next) : null;
              return (
                <div key={`${a.time}-${a.title}`} className="p-4 flex items-start gap-4">
                  <div
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                    className="text-[10px] tracking-[0.2em] opacity-60 pt-1 w-12 flex-shrink-0"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <button onClick={() => onOpen(a)} className="text-left w-full group">
                      <div
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        className="text-[10px] tracking-[0.2em] opacity-60 mb-1 flex items-center gap-2"
                      >
                        <Icon className="w-3 h-3" /> {a.time}
                      </div>
                      <div
                        style={{ fontFamily: "'Noto Serif KR', serif", fontWeight: 600 }}
                        className="text-base group-hover:text-[#e85a3c] transition-colors leading-tight"
                      >
                        {a.title}
                      </div>
                      <div className="text-[11px] opacity-60 mt-0.5 truncate">{a.place}</div>
                    </button>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <a
                        href={buildKakaoSearchUrl(a)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[9px] tracking-[0.2em] uppercase border border-[#f4ede2]/30 px-2 py-1 hover:bg-[#f4ede2] hover:text-black transition-colors"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        KAKAO
                      </a>
                      <a
                        href={buildNaverSearchUrl(a)}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[9px] tracking-[0.2em] uppercase border border-[#f4ede2]/30 px-2 py-1 hover:bg-[#f4ede2] hover:text-black transition-colors"
                        style={{ fontFamily: "'JetBrains Mono', monospace" }}
                      >
                        NAVER
                      </a>
                      {stepUrl && (
                        <a
                          href={stepUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[9px] tracking-[0.2em] uppercase border border-[#c43c1d] text-[#e85a3c] px-2 py-1 hover:bg-[#c43c1d] hover:text-[#f4ede2] transition-colors flex items-center gap-1"
                          style={{ fontFamily: "'JetBrains Mono', monospace" }}
                        >
                          → 다음 {next.time}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div
            style={{ fontFamily: "'JetBrains Mono', monospace" }}
            className="text-[9px] tracking-[0.3em] uppercase opacity-50 mt-3"
          >
            지도 핀 / 카카오 / 네이버 / 다음 구간 — 모두 새 탭에서 길찾기 열림
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [active, setActive] = useState(1);
  const [detail, setDetail] = useState<Activity | null>(null);

  const jump = (id: string) => {
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (detail) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDetail(null);
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = prev;
        window.removeEventListener("keydown", onKey);
      };
    }
  }, [detail]);

  useEffect(() => {
    const handler = () => {
      for (const d of DAYS) {
        const el = document.getElementById(`day-${d.n}`);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= window.innerHeight / 2 && r.bottom >= window.innerHeight / 2) {
          setActive(d.n);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    handler();
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <div id="top" className="relative min-h-screen bg-[#f4ede2]" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Hero />
      <Marquee text={`DAEJEON · ${TRIP.duration} · SPRING 2026 · 중앙로 · 엑스포권 · FIELD NOTES · 014`} />
      <StatStrip />
      <OverviewMap onOpen={setDetail} />
      <DayNav active={active} onJump={jump} />
      {DAYS.map((d, i) => (
        <DaySection key={d.n} day={d} idx={i} onOpen={setDetail} />
      ))}
      <Marquee text="THE END · 잘 다녀왔습니다 · 大田 · 다시 만나요" />
      <Footer />
      <DetailPanel act={detail} onClose={() => setDetail(null)} />
    </div>
  );
}
