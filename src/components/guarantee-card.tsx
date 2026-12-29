import { Eyebrow, H2 } from "@/components/page-parts";
import { KeptCovers } from "@/components/sprint-reports";
import { KEEP_COVERS_CAPTION, NOTHING_TO_FIX } from "@/lib/offer-copy";

/**
 * The Keep-the-Savings Guarantee as an offer card, for the navy band on the Sprint page and the home
 * page (design plan, 16 Dec 2026, asset map item 4). Showing the offer as an object with its terms on
 * it is what the best productized services do (Designjoy shows its offer as a card); this one is ours,
 * in Devize's colours, and is not a badge or seal of any kind. Blake's words print unchanged, and the
 * covers beside them show the reports the guarantee says you keep even when there's nothing to bill.
 *
 * Words on the left, not centred: the body runs five lines and more, and long centred text is hard to
 * read. The label is sentence case, the site's one label style. Goes inside an on-navy section.
 */
export function GuaranteeCard() {
  return (
    <div className="grid grid-cols-1 items-center gap-12 rounded-2xl border-[3px] border-dz-go-field bg-dz-node px-6 py-10 md:px-12 md:py-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
      <div className="min-w-0">
        <Eyebrow>{NOTHING_TO_FIX.eyebrow}</Eyebrow>
        <H2 className="mt-3">{NOTHING_TO_FIX.head}</H2>
        <p className="mt-5 leading-relaxed text-white/90 md:text-xl">{NOTHING_TO_FIX.body}</p>
        <p className="mt-5 font-bold leading-relaxed text-white md:text-xl">{NOTHING_TO_FIX.close}</p>
      </div>
      <KeptCovers caption={KEEP_COVERS_CAPTION} />
    </div>
  );
}
