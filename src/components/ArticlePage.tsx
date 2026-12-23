import Link from "next/link";
import type { ReactNode } from "react";
import { FactsTable } from "@/components/FactsTable";
import { FaqList } from "@/components/FaqList";
import JsonLd from "@/components/JsonLd";
import { LeadForm } from "@/components/LeadForm";
import { OfficeVisit } from "@/components/OfficeVisit";
import { TrackedCall } from "@/components/TrackedCall";
import type { Article } from "@/content/types";
import { crumbsFor } from "@/lib/breadcrumbs";
import { articleUpdated, formatDay } from "@/lib/dates";
import { pageGraphs } from "@/lib/schema";
import { AGENT_NAME, BOOK_CALL_URL, SITE_PHONE } from "@/lib/site";

const sharedLinks = [
  { href: "/", label: "The Paseos in Summerlin" },
  { href: "/market-report", label: "The Paseos market report" },
  { href: "/homes-for-sale", label: "Homes for sale in The Paseos" },
];

export function ArticlePage({
  article,
  insert,
  children,
}: {
  article: Article;
  insert?: ReactNode;
  children?: ReactNode;
}) {
  const crumbs = crumbsFor(article);
  const related = [...sharedLinks, ...(article.related ?? [])].filter(
    (link) => link.href !== article.path,
  );
  const showOffice = article.path === "/" || article.path === "/about" || article.path === "/contact";
  return (
    <main id="main">
      {pageGraphs(article).map((graph) => (
        <JsonLd key={String(graph["@id"])} data={graph} />
      ))}
      <article>
        <header className="section pb-8">
          <div className="shell">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm">
              <ol className="flex flex-wrap gap-2">
                {crumbs.map((crumb, index) => (
                  <li key={crumb.path} className="flex gap-2">
                    {index > 0 ? <span aria-hidden="true">/</span> : null}
                    {index === crumbs.length - 1 ? (
                      <span>{crumb.name}</span>
                    ) : (
                      <Link href={crumb.path}>{crumb.name}</Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <p className="eyebrow">{article.eyebrow}</p>
            <h1 className="mt-4 max-w-5xl">{article.h1}</h1>
            <p id="direct-answer" className="answer mt-6">
              {article.answer}
            </p>
            <p className="mt-6 text-sm">
              Last updated <time dateTime={articleUpdated(article)}>{formatDay(articleUpdated(article))}</time>. By{" "}
              <Link href="/about">{AGENT_NAME}</Link>.
            </p>
          </div>
        </header>
        <section className="section pt-0" data-reveal>
          <div className="shell">
            <FactsTable ids={article.factIds} />
          </div>
        </section>
        {insert ? <div className="shell pb-16">{insert}</div> : null}
        {article.sections.map((section) => (
          <section key={section.id} id={section.id} className="section" data-reveal>
            <div className="shell max-w-3xl">
              <h2>{section.heading}</h2>
              <p className="mt-5 font-medium">{section.answer}</p>
              {section.paragraphs.map((paragraph, index) => (
                <p key={`${section.id}-${index}`}>{paragraph}</p>
              ))}
            </div>
          </section>
        ))}
        {children}
        <FaqList faqs={article.faqs} />
        <section className="section" data-reveal>
          <div className="shell">
            <hr className="rule mb-10" />
            {article.cta === "form" ? (
              <>
                <h2>Ask Dr. Jan about The Paseos</h2>
                <div className="mt-6">
                  <LeadForm
                    page={article.path}
                    intent={article.path === "/sell" ? "sell" : article.path === "/buy" ? "buy" : "question"}
                  />
                </div>
              </>
            ) : null}
            {article.cta === "call" && !showOffice ? (
              <>
                <h2>Talk with Dr. Jan</h2>
                {SITE_PHONE ? (
                  <>
                    <p className="mt-4 max-w-xl">One next step: call the tracking line for this site.</p>
                    <TrackedCall className="btn mt-4">Call {SITE_PHONE}</TrackedCall>
                  </>
                ) : (
                  <>
                    <p className="mt-4 max-w-xl">One next step: book a call.</p>
                    <a className="btn mt-4" href={BOOK_CALL_URL} target="_blank" rel="noopener">
                      Book a call
                    </a>
                  </>
                )}
              </>
            ) : null}
            {article.cta === "search" && article.path !== "/homes-for-sale" ? (
              <>
                <h2>Search homes in The Paseos</h2>
                <p className="mt-4 max-w-xl">
                  <Link href="/homes-for-sale">Open homes for sale in The Paseos, Summerlin</Link>.
                </p>
              </>
            ) : null}
            <nav aria-label="Related reading" className="mt-10 flex flex-col gap-2">
              {related.map((link) => (
                <Link key={link.href + link.label} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </section>
        {showOffice ? <OfficeVisit /> : null}
      </article>
    </main>
  );
}
