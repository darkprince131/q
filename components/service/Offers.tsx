import Image from "next/image";
import { ServiceScene } from "@/components/svg/ServiceScene";
import { Reveal } from "@/components/motion/Reveal";
import { Spot } from "@/components/motion/Spot";
import { iconFor } from "@/lib/icons";
import type { Item } from "@/lib/content";

/* Exact-fit bento: one visual tile (2 wide) plus N offers on 3 columns.
   Wide tiles are chosen so the last row always closes. */
export function Offers({ items, slug, photo }: { items: Item[]; slug: string; photo?: string }) {
  const n = items.length;
  const pad = (3 - ((n + 2) % 3)) % 3;
  const wide = new Set(pad === 1 ? [n - 1] : pad === 2 ? [n - 4, n - 1] : []);
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <li className="panel relative min-h-[260px] bg-surface md:col-span-2 lg:min-h-[320px]">
        {photo ? <Image src={photo} alt="" fill sizes="(max-width:1024px) 100vw, 66vw" className="object-cover" /> : <ServiceScene slug={slug} className="!absolute inset-0 grid place-items-center" />}
      </li>
      {items.map((it, i) => {
        const Icon = iconFor(it.title);
        const w = wide.has(i);
        return (
          <li key={it.title} className={`${w ? "lg:col-span-2" : ""} ${n % 2 && i === n - 1 ? "md:max-lg:col-span-2" : ""}`}>
            <Reveal delay={(i % 3) * 0.07} className="h-full">
              <Spot className={`panel flex h-full min-h-[250px] flex-col justify-between gap-10 p-7 md:p-8 ${w ? "bg-surface-2" : "bg-surface"}`}>
                <Icon size={38} weight="light" className="text-accent" />
                <div><h3 className="text-[1.4rem]">{it.title}</h3><p className="dim mt-2.5 max-w-[52ch]">{it.text}</p></div>
              </Spot>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
