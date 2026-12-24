/* One drawn scene per service. No photography: a consultancy that sells
   racks, perimeters and pipelines should show racks, perimeters and
   pipelines, not a stock photo of someone pointing at a monitor.

   These are pure CSS animation over SVG, so they stay Server Components
   and cost nothing in JavaScript. Every keyframe used here is defined
   in globals.css under SVG MOTION SYSTEM and is switched off under
   prefers-reduced-motion. */

const A = "var(--color-accent)";
const SURF = "var(--color-surface)";

type Props = { slug: string; className?: string; tall?: boolean };

export function ServiceScene({ slug, className = "", tall = false }: Props) {
  const Scene = SCENES[slug] ?? RackScene;
  return (
    <div className={`relative w-full overflow-hidden ${className}`} aria-hidden>
      <Grain />
      <Scene tall={tall} />
    </div>
  );
}

/* A soft accent wash behind every scene so the bento never reads as six
   white boxes. */
function Grain() {
  return (
    <div
      className="absolute inset-0"
      style={{
        background:
          "radial-gradient(120% 95% at 18% 8%, color-mix(in srgb, var(--color-accent) 19%, transparent), transparent 64%), linear-gradient(160deg, color-mix(in srgb, var(--color-accent) 6%, var(--color-surface-2)), var(--color-surface))",
      }}
    />
  );
}

function Frame({ children, tall }: { children: React.ReactNode; tall?: boolean }) {
  return (
    <svg
      viewBox={tall ? "0 0 400 420" : "0 0 400 260"}
      fill="none"
      className="relative block w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      {children}
    </svg>
  );
}

/* ---------- 1. IT infrastructure: a rack being read ---------- */
function RackScene({ tall }: { tall?: boolean }) {
  const top = tall ? 90 : 26;
  const h = tall ? 250 : 206;
  return (
    <Frame tall={tall}>
      {[58, 162, 266].map((x, c) => (
        <g key={x}>
          <rect
            x={x}
            y={top}
            width="76"
            height={h}
            rx="14"
            fill={SURF}
            stroke={A}
            strokeOpacity="0.3"
          />
          {Array.from({ length: 7 }).map((_, u) => {
            const y = top + 16 + u * ((h - 30) / 7);
            return (
              <g key={u}>
                <rect x={x + 10} y={y} width="56" height={(h - 30) / 7 - 7} rx="5" fill={A} fillOpacity="0.1" />
                <rect x={x + 16} y={y + 5} width="22" height="3" rx="1.5" fill={A} fillOpacity="0.3" />
                <circle
                  cx={x + 58}
                  cy={y + 6.5}
                  r="2.6"
                  fill={A}
                  className="qg-led"
                  style={{ ["--led" as string]: `${2.2 + c * 0.4}s`, ["--delay" as string]: `${u * 0.18 + c * 0.5}s` }}
                />
              </g>
            );
          })}
          {/* The read head. One estate, continuously inventoried. */}
          <rect
            x={x + 6}
            y={top + 10}
            width="64"
            height="3"
            rx="1.5"
            fill={A}
            className="qg-sweep"
            style={{ ["--sweep" as string]: `${4.6 + c * 0.7}s`, ["--sweep-to" as string]: `${h - 28}px`, ["--delay" as string]: `${c * 1.1}s` }}
          />
        </g>
      ))}
    </Frame>
  );
}

/* ---------- 2. Cloud: an estate in the middle of moving ---------- */
const ARCS = [
  "M124 100 C 178 72 236 78 288 110",
  "M124 132 C 180 122 232 122 284 130",
  "M124 164 C 178 192 236 186 288 150",
];
function CloudScene({ tall }: { tall?: boolean }) {
  const dy = tall ? 80 : 0;
  return (
    <Frame tall={tall}>
      <g transform={`translate(0 ${dy})`}>
        {/* On premise, still running. */}
        {[0, 1, 2].map((r) =>
          [0, 1, 2].map((c) => (
            <rect
              key={`${r}-${c}`}
              x={40 + c * 28}
              y={86 + r * 28}
              width="22"
              height="22"
              rx="6"
              fill={A}
              className="qg-breathe"
              style={{ ["--breathe" as string]: `${3.4 + ((r + c) % 3) * 0.8}s`, ["--delay" as string]: `${(r * 3 + c) * 0.2}s`, ["--lo" as string]: 0.14, ["--hi" as string]: 0.5 }}
            />
          )),
        )}

        {ARCS.map((d, i) => (
          <g key={d}>
            <path d={d} stroke={A} strokeOpacity="0.3" strokeWidth="1.5" />
            <path
              d={d}
              stroke={A}
              strokeOpacity="0.55"
              strokeWidth="1.5"
              className="qg-flow"
              style={{ ["--dash" as string]: "3 11", ["--flow" as string]: `${1.7 + i * 0.3}s`, ["--dash-end" as string]: "-28px" }}
            />
            <circle
              r="4"
              fill={A}
              className="qg-packet"
              style={{ offsetPath: `path("${d}")`, ["--travel" as string]: `${3 + i * 0.55}s`, ["--delay" as string]: `${i * 0.7}s` }}
            />
          </g>
        ))}

        {/* Destination. Bobs, because it is not a box on a floor. */}
        <g className="qg-bob" style={{ ["--bob" as string]: "6s", ["--bob-to" as string]: "-9px" }}>
          <path
            d="M296 158h62a20 20 0 0 0 3-39.8 27 27 0 0 0-51-10A22 22 0 0 0 296 158Z"
            fill={SURF}
            stroke={A}
            strokeOpacity="0.58"
            strokeWidth="1.6"
          />
          <circle cx="330" cy="130" r="22" fill={A} fillOpacity="0.1" className="qg-ring" style={{ ["--ring" as string]: "4s" }} />
        </g>
      </g>
    </Frame>
  );
}

/* ---------- 3. Cybersecurity: a perimeter holding ---------- */
const PROBES = [
  "M14 36 C 78 64 132 84 176 106",
  "M386 36 C 322 64 270 84 226 106",
  "M14 232 C 78 206 132 182 176 158",
  "M386 232 C 322 206 268 182 226 158",
];
function ShieldScene({ tall }: { tall?: boolean }) {
  const dy = tall ? 80 : 0;
  return (
    <Frame tall={tall}>
      <g transform={`translate(0 ${dy})`}>
        {[92, 70].map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="132"
            r={r}
            stroke={A}
            strokeOpacity="0.24"
            strokeWidth="1.2"
            className="qg-ring"
            style={{ ["--ring" as string]: `${4 + i}s`, ["--delay" as string]: `${i * 1.2}s`, transformOrigin: "200px 132px" }}
          />
        ))}

        {/* Inbound probes. They reach the boundary and stop. */}
        {PROBES.map((d, i) => (
          <g key={d}>
            <path d={d} stroke={A} strokeOpacity="0.2" strokeWidth="1.2" strokeDasharray="2 7" />
            <circle
              r="3.6"
              fill={A}
              fillOpacity="0.85"
              className="qg-probe"
              style={{ offsetPath: `path("${d}")`, ["--travel" as string]: `${2.8 + i * 0.5}s`, ["--delay" as string]: `${i * 0.75}s` }}
            />
          </g>
        ))}

        <path
          d="M200 56 L254 78 V134 C254 172 230 196 200 210 C170 196 146 172 146 134 V78 Z"
          fill={SURF}
          stroke={A}
          strokeOpacity="0.62"
          strokeWidth="1.8"
        />
        <path
          d="M200 56 L254 78 V134 C254 172 230 196 200 210 C170 196 146 172 146 134 V78 Z"
          fill={A}
          fillOpacity="0.13"
        />
        <path
          d="M178 132 l16 17 30 -36"
          stroke={A}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="qg-breathe"
          style={{ ["--breathe" as string]: "3.2s", ["--lo" as string]: 0.5, ["--hi" as string]: 1 }}
        />
      </g>
    </Frame>
  );
}

/* ---------- 4. Software: a pipeline with work moving through it ---------- */
const PIPE = "M78 132 H322";
function PipelineScene({ tall }: { tall?: boolean }) {
  const dy = tall ? 80 : 0;
  const stages = [56, 137, 218, 299];
  return (
    <Frame tall={tall}>
      <g transform={`translate(0 ${dy})`}>
        <path d={PIPE} stroke={A} strokeOpacity="0.26" strokeWidth="2" />
        <path
          d={PIPE}
          stroke={A}
          strokeOpacity="0.62"
          strokeWidth="2"
          className="qg-flow"
          style={{ ["--dash" as string]: "4 12", ["--flow" as string]: "1.5s", ["--dash-end" as string]: "-32px" }}
        />

        {stages.map((x, i) => (
          <g key={x}>
            <rect
              x={x}
              y={108}
              width="48"
              height="48"
              rx="14"
              fill={SURF}
              stroke={A}
              strokeOpacity="0.52"
              strokeWidth="1.6"
            />
            <rect
              x={x + 12}
              y={122}
              width="24"
              height="4"
              rx="2"
              fill={A}
              className="qg-breathe"
              style={{ ["--breathe" as string]: "2.6s", ["--delay" as string]: `${i * 0.4}s`, ["--lo" as string]: 0.2, ["--hi" as string]: 0.85 }}
            />
            <rect x={x + 12} y={134} width="15" height="4" rx="2" fill={A} fillOpacity="0.25" />
            <circle
              cx={x + 24}
              cy={132}
              r="31"
              fill={A}
              fillOpacity="0.1"
              className="qg-ring"
              style={{ ["--ring" as string]: `${3.8 + i * 0.4}s`, ["--delay" as string]: `${i * 0.95}s` }}
            />
          </g>
        ))}

        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x="-6"
            y="-6"
            width="12"
            height="12"
            rx="3.5"
            fill={A}
            className="qg-packet"
            style={{ offsetPath: `path("${PIPE}")`, ["--travel" as string]: "5.2s", ["--delay" as string]: `${i * 1.73}s` }}
          />
        ))}

        {/* Build output, stacking up at the end. */}
        {[0, 1, 2].map((i) => (
          <rect
            key={`o-${i}`}
            x="357"
            y={150 - i * 16}
            width="38"
            height="11"
            rx="4"
            fill={A}
            className="qg-breathe"
            style={{ ["--breathe" as string]: "4.4s", ["--delay" as string]: `${i * 0.5}s`, ["--lo" as string]: 0.15, ["--hi" as string]: 0.6 }}
          />
        ))}
      </g>
    </Frame>
  );
}

/* ---------- 5. AMC and support: something being watched ---------- */
const WAVE =
  "M24 140 H86 l13-40 17 80 15-54 13 25 h40 l12-29 15 56 13-37 h114";
function MonitorScene({ tall }: { tall?: boolean }) {
  const dy = tall ? 80 : 0;
  return (
    <Frame tall={tall}>
      <g transform={`translate(0 ${dy})`}>
        <path d={WAVE} stroke={A} strokeOpacity="0.14" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d={WAVE}
          stroke={A}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="qg-trace"
          style={{ ["--len" as string]: 560, ["--trace" as string]: "5.4s" }}
        />
        <circle
          r="4.5"
          fill={A}
          className="qg-packet"
          style={{ offsetPath: `path("${WAVE}")`, ["--travel" as string]: "5.4s" }}
        />

        {/* An uptime strip. Deliberately unlabelled: these are not real
            numbers and are not presented as any. */}
        {Array.from({ length: 17 }).map((_, i) => (
          <rect
            key={i}
            x={26 + i * 21}
            y={192}
            width="12"
            height={14 + ((i * 7) % 5) * 5}
            rx="4"
            fill={A}
            className="qg-breathe"
            style={{ ["--breathe" as string]: `${3 + (i % 4) * 0.6}s`, ["--delay" as string]: `${i * 0.12}s`, ["--lo" as string]: 0.12, ["--hi" as string]: 0.52 }}
          />
        ))}
      </g>
    </Frame>
  );
}

/* ---------- 6. Manpower: people, not headcount ---------- */
const PEOPLE = [
  { x: 92, y: 86 },
  { x: 200, y: 58 },
  { x: 310, y: 92 },
  { x: 134, y: 186 },
  { x: 266, y: 186 },
  { x: 200, y: 132 },
];
const TIES = [
  "M92 86 C 130 70 164 60 200 58",
  "M200 58 C 240 66 280 78 310 92",
  "M92 86 C 100 126 114 160 134 186",
  "M310 92 C 300 130 286 160 266 186",
  "M134 186 C 166 192 202 192 266 186",
  "M200 132 C 160 124 122 106 92 86",
  "M200 132 C 240 122 282 108 310 92",
];
function TeamScene({ tall }: { tall?: boolean }) {
  const dy = tall ? 80 : 0;
  return (
    <Frame tall={tall}>
      <g transform={`translate(0 ${dy})`}>
        {TIES.map((d, i) => (
          <g key={d}>
            <path d={d} stroke={A} strokeOpacity="0.26" strokeWidth="1.3" />
            <circle
              r="2.8"
              fill={A}
              fillOpacity="0.7"
              className="qg-packet"
              style={{ offsetPath: `path("${d}")`, ["--travel" as string]: `${4 + (i % 4) * 0.8}s`, ["--delay" as string]: `${i * 0.6}s` }}
            />
          </g>
        ))}

        {PEOPLE.map((p, i) => {
          const lead = i === 5;
          const s = lead ? 1.22 : 1;
          return (
            <g key={`${p.x}-${p.y}`} transform={`translate(${p.x} ${p.y}) scale(${s})`}>
              <circle
                r="30"
                fill={A}
                fillOpacity="0.1"
                className="qg-ring"
                style={{ ["--ring" as string]: `${3.6 + (i % 3) * 0.8}s`, ["--delay" as string]: `${i * 0.55}s` }}
              />
              <circle r="23" fill={SURF} stroke={A} strokeOpacity={lead ? 0.6 : 0.33} strokeWidth="1.6" />
              <circle cy="-6" r="7" fill={A} fillOpacity={lead ? 0.95 : 0.55} />
              <path
                d="M-11 13a11 11 0 0 1 22 0"
                fill={A}
                fillOpacity={lead ? 0.95 : 0.55}
              />
            </g>
          );
        })}
      </g>
    </Frame>
  );
}

const SCENES: Record<string, (p: { tall?: boolean }) => React.JSX.Element> = {
  "it-infrastructure": RackScene,
  "cloud-solutions": CloudScene,
  "cybersecurity-services": ShieldScene,
  "software-solutions": PipelineScene,
  "amc-24-7-support-services": MonitorScene,
  "manpower-outsourcing": TeamScene,
};
