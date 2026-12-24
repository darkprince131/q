"use client";
import { useState } from "react";
import { Handshake, PuzzlePiece, UserPlus } from "@phosphor-icons/react";

const P = [
  { Icon: PuzzlePiece, t: "Technology Partner Program", d: "For companies with innovative hardware or software solutions that complement QudraGen's service portfolio. This program focuses on co-development and integration to create powerful, end-to-end offerings." },
  { Icon: Handshake, t: "Solution Partner Program", d: "Designed for resellers, systems integrators, and consultants who wish to incorporate QudraGen's services into their own solutions. We provide the expertise and support needed to deliver comprehensive projects to your clients." },
  { Icon: UserPlus, t: "Referral Partner Program", d: "Ideal for businesses and individuals who want to refer clients to QudraGen. You can generate new revenue streams simply by connecting us with clients who need our expert services." },
];

/* One program open at a time; the open one takes the room. */
export function Programs() {
  const [i, setI] = useState(0);
  return (
    <div className="flex flex-col gap-4 lg:h-[440px] lg:flex-row">
      {P.map(({ Icon, t, d }, k) => {
        const on = k === i;
        return (
          <button key={t} type="button" aria-expanded={on} onClick={() => setI(k)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setI(k); }}
            className={`panel flex cursor-pointer flex-col justify-between gap-8 p-8 text-left transition-[flex-grow,background-color,color] duration-700 ease-out lg:basis-0 lg:p-10 ${on ? "bg-accent text-surface lg:grow-[2.3]" : "bg-surface text-ink lg:grow"}`}>
            <Icon size={46} weight="light" className={on ? "" : "text-accent"} />
            <span className="block">
              <span className="block text-[1.65rem] font-[550] leading-tight tracking-[-0.018em]">{t}</span>
              <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><span className="overflow-hidden"><span className="block max-w-[54ch] pt-4 text-[1.08rem] leading-relaxed lg:min-w-[380px]">{d}</span></span></span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
