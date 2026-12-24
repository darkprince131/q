import Image from "next/image";

/* Inner-page opening: text left, photo in the Q silhouette with the two rings around it. */
export function PageHero({ title, children, photo, pos = "50% 50%" }: { title: string; children?: React.ReactNode; photo: string; pos?: string }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-[116px] md:pb-24 lg:pt-[132px]">
      <div className="wrap grid items-center gap-14 lg:grid-cols-[1.12fr_1fr] lg:gap-20">
        <div className="min-w-0">
          <h1 className="t-page"><span className="line"><span>{title}</span></span></h1>
          <div className="fade-up" style={{ ["--d" as string]: ".25s" }}>{children}</div>
        </div>
        <div className="fade-up relative mx-auto aspect-square w-full max-w-[560px]" style={{ ["--d" as string]: ".15s" }}>
          <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full" fill="none" aria-hidden>
            <defs><linearGradient id="ph-g" x1="0" x2="1"><stop stopColor="#0aa596" /><stop offset="1" stopColor="#0a78b8" /></linearGradient></defs>
            <g className="turn" style={{ ["--t" as string]: "80s" }}><circle cx="250" cy="250" r="238" stroke="url(#ph-g)" strokeWidth="13" pathLength="100" strokeDasharray="78 22" /></g>
            <g className="turn" style={{ ["--t" as string]: "55s", animationDirection: "reverse" }}><circle cx="250" cy="250" r="209" stroke="url(#ph-g)" strokeWidth="13" pathLength="100" strokeDasharray="66 34" /></g>
          </svg>
          <div className="q-shape absolute inset-[13%]"><Image src={photo} alt="" fill priority sizes="(max-width:1024px) 80vw, 420px" className="object-cover" style={{ objectPosition: pos }} /></div>
        </div>
      </div>
    </section>
  );
}
