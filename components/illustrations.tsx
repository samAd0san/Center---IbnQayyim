/**
 * Custom SVG illustration library — flat, on-brand (green/gold), and strictly
 * FACELESS (no eyes/nose/ears/mouth) per the institute's requirement.
 * All pure SVG, so they render server-side, scale crisply, and carry no license.
 */
import { cn } from "@/lib/utils";

const C = {
  green: "#0f5f56",
  greenDark: "#0a423c",
  greenDeep: "#08332f",
  gold: "#c39a3b",
  goldLight: "#e0c25a",
  cream: "#f4ede0",
  hijab: "#123a52", // deep navy-teal, echoing the reference illustration
  ink: "#33302b",
  paper: "#fbf8f0",
};

/* ── Decorative ──────────────────────────────────────────────────────── */

export function StarMedallion({
  className,
  color = C.gold,
  opacity = 1,
}: {
  className?: string;
  color?: string;
  opacity?: number;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" style={{ opacity }} aria-hidden>
      <g stroke={color} strokeWidth="1.5">
        <rect x="30" y="30" width="60" height="60" />
        <rect x="30" y="30" width="60" height="60" transform="rotate(45 60 60)" />
        <circle cx="60" cy="60" r="42" />
        <circle cx="60" cy="60" r="30" />
      </g>
    </svg>
  );
}

/** Repeating mihrab-arch outline — great as a header/hero decorative frame. */
export function MihrabArch({ className, color = C.gold }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 160 220" className={className} fill="none" aria-hidden>
      <path
        d="M20 210 V90 Q20 20 80 8 Q140 20 140 90 V210"
        stroke={color}
        strokeWidth="2"
      />
      <path
        d="M36 210 V92 Q36 40 80 30 Q124 40 124 92 V210"
        stroke={color}
        strokeWidth="1.2"
        opacity="0.6"
      />
    </svg>
  );
}

/* ── Faceless figures ────────────────────────────────────────────────── */

export function HijabFigure({
  className,
  garment = C.green,
  hijab = C.hijab,
}: {
  className?: string;
  garment?: string;
  hijab?: string;
}) {
  return (
    <svg viewBox="0 0 120 132" className={className} aria-hidden>
      <path d="M14 132 Q14 90 60 90 Q106 90 106 132 Z" fill={garment} />
      <path
        d="M28 60 Q28 18 60 18 Q92 18 92 60 L92 98 Q76 106 60 106 Q44 106 28 98 Z"
        fill={hijab}
      />
      <ellipse cx="60" cy="60" rx="20" ry="24" fill={C.cream} />
      <path d="M38 46 Q60 30 82 46 Q82 30 60 25 Q38 30 38 46 Z" fill={hijab} />
    </svg>
  );
}

export function ThobeFigure({
  className,
  thobe = C.green,
  beard = C.ink,
}: {
  className?: string;
  thobe?: string;
  beard?: string;
}) {
  return (
    <svg viewBox="0 0 120 132" className={className} aria-hidden>
      {gutraFigure(thobe, beard)}
    </svg>
  );
}

/** Shared markup: a faceless man in a white gutra (shimagh) + agal cord. */
function gutraFigure(thobe: string, beard: string) {
  return (
    <>
      <path d="M14 132 Q14 88 60 88 Q106 88 106 132 Z" fill={thobe} />
      {/* white gutra draped over head, framing the face */}
      <path
        d="M28 60 Q28 18 60 18 Q92 18 92 60 L92 98 Q76 106 60 106 Q44 106 28 98 Z"
        fill="#fcfcfc"
        stroke="#d8d8d8"
        strokeWidth="1"
      />
      <ellipse cx="60" cy="58" rx="20" ry="24" fill={C.cream} />
      <path d="M40 60 Q41 90 60 90 Q79 90 80 60 Q80 82 60 86 Q40 82 40 60 Z" fill={beard} />
      {/* gutra front edge over the forehead */}
      <path d="M38 46 Q60 30 82 46 Q82 30 60 25 Q38 30 38 46 Z" fill="#fcfcfc" stroke="#d8d8d8" strokeWidth="1" />
      {/* agal (black cord ring) */}
      <path d="M40 30 Q60 22 80 30" fill="none" stroke="#333029" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M40 35 Q60 27 80 35" fill="none" stroke="#333029" strokeWidth="2.4" strokeLinecap="round" />
    </>
  );
}

/* ── Objects ─────────────────────────────────────────────────────────── */

function OpenQuranRehal({ x = 0, y = 0, scale = 1 }: { x?: number; y?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* rehal (X-stand) */}
      <path d="M20 96 L64 40 M64 96 L20 40" stroke={C.greenDark} strokeWidth="6" strokeLinecap="round" />
      {/* book */}
      <path d="M6 44 Q42 30 42 30 Q42 30 78 44 L78 62 Q42 50 6 62 Z" fill={C.gold} />
      <path d="M8 46 Q42 34 42 34 L42 58 Q10 48 8 60 Z" fill={C.paper} />
      <path d="M76 46 Q42 34 42 34 L42 58 Q74 48 76 60 Z" fill={C.paper} />
      <g stroke={C.green} strokeWidth="1.4" opacity="0.55">
        <path d="M14 46 H36 M14 50 H34 M14 54 H36" />
        <path d="M48 46 H70 M50 50 H70 M48 54 H70" />
      </g>
    </g>
  );
}

export function BookStack({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 90" className={className} aria-hidden>
      <rect x="18" y="62" width="84" height="16" rx="3" fill={C.green} />
      <rect x="24" y="46" width="72" height="16" rx="3" fill={C.gold} />
      <rect x="30" y="30" width="60" height="16" rx="3" fill={C.greenDark} />
      <rect x="18" y="62" width="6" height="16" fill={C.goldLight} opacity="0.8" />
      <rect x="24" y="46" width="6" height="16" fill={C.paper} opacity="0.9" />
      <rect x="30" y="30" width="6" height="16" fill={C.goldLight} opacity="0.8" />
    </svg>
  );
}

export function Lantern({ className, color = C.gold }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 60 100" className={className} aria-hidden>
      <path d="M30 6 V16" stroke={color} strokeWidth="2" />
      <path d="M18 20 H42 L38 30 H22 Z" fill={color} />
      <path d="M16 30 Q30 22 44 30 L44 74 Q30 84 16 74 Z" fill={color} opacity="0.9" />
      <rect x="24" y="40" width="12" height="26" rx="2" fill={C.goldLight} opacity="0.7" />
      <path d="M20 78 H40 L36 88 H24 Z" fill={color} />
    </svg>
  );
}

/* ── Course scenes (soft rounded card art, 240×200) ──────────────────── */

function Scene({ children, bg = C.green + "14" }: { children: React.ReactNode; bg?: string }) {
  return (
    <svg viewBox="0 0 240 200" className="h-full w-full" aria-hidden>
      <defs>
        <clipPath id="scene-clip">
          <rect width="240" height="200" rx="20" />
        </clipPath>
      </defs>
      <g clipPath="url(#scene-clip)">
        <rect width="240" height="200" fill={bg} />
        <StarMedallionRaw x={150} y={-30} size={140} color={C.gold} opacity={0.12} />
        {children}
      </g>
    </svg>
  );
}

function StarMedallionRaw({ x, y, size, color, opacity }: { x: number; y: number; size: number; color: string; opacity: number }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity} fill="none" stroke={color} strokeWidth="2">
      <rect width={size} height={size} />
      <rect width={size} height={size} transform={`rotate(45 ${size / 2} ${size / 2})`} />
    </g>
  );
}

export function NaziraArt({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[20px]", className)}>
      <Scene>
        <g transform="translate(78 66) scale(1.05)">
          <svg viewBox="0 0 120 132" width="80" height="88">
            <path d="M14 132 Q14 90 60 90 Q106 90 106 132 Z" fill={C.green} />
            <path d="M28 60 Q28 18 60 18 Q92 18 92 60 L92 98 Q76 106 60 106 Q44 106 28 98 Z" fill={C.hijab} />
            <ellipse cx="60" cy="60" rx="20" ry="24" fill={C.cream} />
            <path d="M38 46 Q60 30 82 46 Q82 30 60 25 Q38 30 38 46 Z" fill={C.hijab} />
          </svg>
        </g>
        <OpenQuranRehal x={16} y={96} scale={1.1} />
      </Scene>
    </div>
  );
}

export function HifzArt({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[20px]", className)}>
      <Scene bg={C.greenDark + "12"}>
        {/* rays */}
        <g stroke={C.gold} strokeWidth="2" opacity="0.5">
          {[...Array(9)].map((_, i) => {
            const a = (i / 9) * Math.PI - Math.PI / 2;
            return <line key={i} x1={120} y1={70} x2={120 + Math.cos(a) * 60} y2={70 + Math.sin(a) * 60} />;
          })}
        </g>
        <OpenQuranRehal x={78} y={46} scale={1.25} />
        <g transform="translate(24 108) scale(0.62)">
          <ThobeFigureRaw />
        </g>
        <g transform="translate(150 108) scale(0.62)">
          <HijabFigureRaw />
        </g>
      </Scene>
    </div>
  );
}

export function AlimiyatArt({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[20px]", className)}>
      <Scene bg={C.gold + "14"}>
        <g transform="translate(72 40) scale(1.15)">
          <HijabFigureRaw />
        </g>
        <g transform="translate(150 118) scale(0.9)">
          <svg viewBox="0 0 120 90" width="90" height="68">
            <rect x="18" y="62" width="84" height="16" rx="3" fill={C.green} />
            <rect x="24" y="46" width="72" height="16" rx="3" fill={C.gold} />
            <rect x="30" y="30" width="60" height="16" rx="3" fill={C.greenDark} />
          </svg>
        </g>
      </Scene>
    </div>
  );
}

export function DeeniyatArt({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-[20px]", className)}>
      <Scene bg={C.green + "12"}>
        <OpenQuranRehal x={82} y={70} scale={1.15} />
        <g transform="translate(20 96) scale(0.55)">
          <ThobeFigureRaw />
        </g>
        <g transform="translate(96 96) scale(0.55)">
          <HijabFigureRaw />
        </g>
        <g transform="translate(172 96) scale(0.55)">
          <ThobeFigureRaw thobe={C.green} />
        </g>
      </Scene>
    </div>
  );
}

/* Raw (unwrapped) figures for composition inside scenes */
function HijabFigureRaw({ garment = C.green, hijab = C.hijab }: { garment?: string; hijab?: string }) {
  return (
    <svg viewBox="0 0 120 132" width="120" height="132">
      <path d="M14 132 Q14 90 60 90 Q106 90 106 132 Z" fill={garment} />
      <path d="M28 60 Q28 18 60 18 Q92 18 92 60 L92 98 Q76 106 60 106 Q44 106 28 98 Z" fill={hijab} />
      <ellipse cx="60" cy="60" rx="20" ry="24" fill={C.cream} />
      <path d="M38 46 Q60 30 82 46 Q82 30 60 25 Q38 30 38 46 Z" fill={hijab} />
    </svg>
  );
}
function ThobeFigureRaw({ thobe = C.green, beard = C.ink }: { thobe?: string; beard?: string }) {
  return (
    <svg viewBox="0 0 120 132" width="120" height="132">
      {gutraFigure(thobe, beard)}
    </svg>
  );
}

export const courseArt = {
  nazira: NaziraArt,
  hifz: HifzArt,
  alimiyat: AlimiyatArt,
  deeniyat: DeeniyatArt,
} as const;
