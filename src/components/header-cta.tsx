"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export type HeaderAsk = { href: string; label: string; phone: string };

/**
 * The page whose header asks for its own call. 17 Dec 2026 (blind review of the Sprint page, at Blake's word: "make the
 * other changes they suggested"): on the Sprint page the header's button was the loudest ask on every screen, and it
 * sent readers to the quiz, a different offer. There it books the call instead, in the booking box at the foot of the
 * page. Every other page keeps the quiz.
 */
export const SPRINT_PATH = "/ai-profit-sprint";

export function useHeaderAsk(site: HeaderAsk, sprint: HeaderAsk): HeaderAsk {
  return usePathname() === SPRINT_PATH ? sprint : site;
}

/**
 * The header's button. Native: a plain <a>, so an address with a #part scrolls every time (a next/link to an address
 * the page is already on does nothing on a second click). 1 Dec 2026: the full name is too long for a phone's header,
 * so phones get the short one. 14 Dec 2026: the same between the desktop menu's arrival (lg) and xl, where the menus
 * leave no room for it. 17 Dec 2026: it never wraps (it went onto two lines on phones), so each short name is short
 * enough to fit on one.
 */
export function HeaderCta({ site, sprint }: { site: HeaderAsk; sprint: HeaderAsk }) {
  const ask = useHeaderAsk(site, sprint);
  return (
    <Button href={ask.href} native size="sm" className="shrink-0 whitespace-nowrap max-[367px]:!hidden lg:h-12 lg:px-6 lg:text-base">
      <span className="sm:max-lg:hidden xl:hidden">{ask.phone}</span>
      <span className="max-sm:hidden lg:max-xl:hidden">{ask.label}</span>
    </Button>
  );
}
