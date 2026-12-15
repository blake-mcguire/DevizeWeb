import type { ComponentProps } from "react";
import Link from "next/link";
import { AuditForm } from "@/components/audit-form";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import gate from "@/lib/launch-gate.json";
import { EMAIL, OFFER } from "@/lib/offer-copy";

/**
 * Whether the site offers its contact form. It follows the launch gate:
 * while nothing tells a person about a stored request, the form would promise
 * something that doesn't happen, so people get an email link instead. Setting
 * leadFormReachesPerson to true in launch-gate.json brings the form back.
 */
export const LEAD_FORM_LIVE: boolean = gate.leadFormReachesPerson === true;

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(OFFER.name)}&body=${encodeURIComponent(
  "Business name:\nWhat you do:\nYour biggest recurring costs (software, outside services, manual work):\n"
)}`;

/**
 * The contact box: the form once it reaches a person, an email link until then. Blake,
 * 5 Nov 2026: the audit isn't a product, so nothing here asks for it by name. The heading,
 * the button and the email's subject are all about getting in touch.
 * TODO(Blake): the privacy line still says "to send your audit", to match the Privacy
 * page ("to prepare and send your audit, to contact you about it"). Change both together
 * or neither.
 * 15 Dec 2026 (DRAFT, for Blake): the heading is his Sprint copy's button ("Book your fit call"),
 * and the email asks about recurring costs, where the Sprint starts, instead of where work gets stuck.
 */
export function AuditRequest(props: ComponentProps<typeof AuditForm>) {
  if (LEAD_FORM_LIVE) return <AuditForm {...props} />;

  const { slotId, footer, className } = props;
  return (
    <div id={slotId} className={cn("scroll-mt-24", className)}>
      <div className="bg-white p-7 text-left md:p-10">
        <h3 className="font-[family-name:var(--font-display)] text-2xl text-[var(--color-ink)] font-medium tracking-tight">
          Book your fit call
        </h3>
        <p className="mt-3 text-[var(--color-ink-soft)] leading-relaxed">
          Tell us your business name and what you do at{" "}
          <a
            href={`mailto:${EMAIL}`}
            className="text-[var(--color-ink)] underline underline-offset-4 decoration-[var(--color-ink)]/30 hover:decoration-[var(--color-ink)]"
          >
            {EMAIL}
          </a>
          , and we&apos;ll set up your 15-minute fit call.
        </p>
        <div className="mt-6">
          <Button href={MAILTO} native size="lg" className="w-full sm:w-auto">
            Email us
          </Button>
        </div>
        <p className="mt-5 text-sm text-[var(--color-ink-soft)] leading-relaxed">
          We use your details only to send your audit and talk to you about it.{" "}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--color-ink)]">
            Privacy Policy
          </Link>
        </p>
        {footer && <div className="mt-5 border-t border-[var(--color-border)] pt-5">{footer}</div>}
      </div>
    </div>
  );
}
