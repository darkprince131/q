/* The QG mark, rebuilt as vector geometry from the 491px original in the
   company whitepapers. Overlap with the source pixels: 96% IoU. */
export const MARK_PATHS = [
  "M475.5 173.5A242 242 0 1 0 342 463.3L317 437.4A208.5 208.5 0 1 1 440.3 173.5Z",
  "M403.6 173.5A174.3 174.3 0 1 0 291 410L263 379.7A138.8 138.8 0 1 1 364 173.5Z",
  "M262 242L297 279L448.7 279A208.5 208.5 0 0 1 410 367.8L434.5 390.9A242 242 0 0 0 485.5 242Z",
  "M232 314L394.5 484.5L491 484.5L373.5 360L402.5 314L362 314L347.5 334L329.5 314L298 314L437.5 462L406.5 462L266 314Z",
];

export function Mark({ className = "", mono = false, id = "qg" }: { className?: string; mono?: boolean; id?: string }) {
  return (
    <svg viewBox="0 0 493 487" className={className} aria-hidden>
      {!mono && (
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="20" y1="200" x2="470" y2="290">
            <stop stopColor="#0aa596" /><stop offset="1" stopColor="#0a70b4" />
          </linearGradient>
        </defs>
      )}
      <g fill={mono ? "currentColor" : `url(#${id})`}>{MARK_PATHS.map((d) => <path key={d} d={d} />)}</g>
    </svg>
  );
}

export function Logo({ mono = false, id }: { mono?: boolean; id?: string }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark className="h-[42px] w-auto" mono={mono} id={id} />
      <span className="flex flex-col items-center leading-none">
        <span className="text-[22px] font-semibold tracking-[0.035em]" style={{ color: mono ? "inherit" : "#1a55a5" }}>QUDRAGEN</span>
        <span className="mt-1 text-[8.6px] font-semibold tracking-[0.09em]" style={{ color: mono ? "inherit" : "#087f74" }}>CONSULTANCY PVT. LTD.</span>
      </span>
    </span>
  );
}
