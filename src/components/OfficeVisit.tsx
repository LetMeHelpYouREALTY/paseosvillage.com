import { TrackedCall } from "@/components/TrackedCall";
import {
  BOOK_CALL_URL,
  BROKER_LICENSE_LINE,
  GBP_SEARCH_URL,
  GBP_URL,
  SITE_PHONE,
} from "@/lib/site";

export function OfficeVisit() {
  const reviews = GBP_URL ?? GBP_SEARCH_URL;
  return (
    <section className="section" data-reveal>
      <div className="shell grid gap-8">
        <div>
          <p className="eyebrow">Brokerage</p>
          <h2 className="mt-3">Call or book a call</h2>
          <p className="mt-4">{BROKER_LICENSE_LINE}</p>
          <p>Hours: TODO-VERIFY against the Google Business Profile before launch.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <TrackedCall className="btn">Call {SITE_PHONE}</TrackedCall>
            <a className="btn btn-ghost" href={BOOK_CALL_URL} target="_blank" rel="noopener">
              Book a call
            </a>
            <a className="btn btn-ghost" href={reviews}>
              View Google Reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
