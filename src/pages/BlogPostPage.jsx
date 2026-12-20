import { useParams, Link } from "react-router-dom";
import { ArrowRight, Clock } from "lucide-react";
import posts from "../data/posts.json";
import CTA from "../components/CTA";
import TestCreditsBanner from "../components/TestCreditsBanner";
import NotFoundPage from "./NotFoundPage";
import { Breadcrumbs } from "../components/ui";
import "../styles/pages/Subpages.css";
import "../styles/pages/Article.css";

const slugify = (s) =>
  s.replace(/<[^>]+>/g, "").replace(/&amp;/g, "and").replace(/&[a-z]+;/g, "")
    .toLowerCase().replace(/^\d+\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Give every <h2> a stable id and collect a table of contents (deterministic, so SSR == client).
function withAnchors(html) {
  const toc = [];
  const seen = new Set();
  const out = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (m, inner) => {
    let id = slugify(inner) || `section-${toc.length + 1}`;
    while (seen.has(id)) id += "-2";
    seen.add(id);
    toc.push({ id, label: inner.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/^\d+\.\s*/, "") });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  return { html: out, toc };
}

const readingTime = (html) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 220));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

// Optional per-guide FAQ (posts.json "faqs"); the same data feeds the FAQPage schema in prerender.
const faqHtml = (faqs) =>
  faqs?.length
    ? "<h2>Frequently asked questions</h2>" + faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join("")
    : "";

// Early call to action, placed before the first section of every guide so
// readers arriving from search see an offer without scrolling to the end.
const contact = (topic) => `/contact?topic=${encodeURIComponent(topic)}#contact`;
const GUIDE_CTA = {
  "Carrier Hubbing": ["Looking for a wholesale SMS partner?", "NAMX Telecom exchanges A2P and P2P traffic with operators, aggregators and hubs, and sells termination to 60+ countries.", [contact("Become a Partner / Supplier"), "Discuss interconnection"], [contact("Wholesale SMS Rates"), "Get a rate card"]],
  "OTP & Authentication": ["Need reliable OTP routes?", "NAMX Telecom delivers OTP and 2FA SMS to 60+ countries over SMPP or REST API. Test the routes on your own handsets first.", [contact("OTP SMS / 2FA Verification"), "Request OTP test credits"], ["/rates", "See SMS rates"]],
  "Fraud Prevention": ["Want routes you can verify?", "Test NAMX Telecom routes on your own handsets before you send volume, with a delivery report for every message.", [contact("Free Test Credits"), "Get free test credits"], ["/rates", "See SMS rates"]],
  "Regulatory Compliance": ["Sending to a regulated country?", "NAMX Telecom helps with sender ID registration where a country requires it, and sells A2P and OTP termination to 60+ countries.", [contact("Wholesale SMS Rates"), "Get a rate card"], [contact("Free Test Credits"), "Get free test credits"]],
};
const SMPP_CTA = ["Need an SMPP connection?", "NAMX Telecom provides SMPP v3.4 and v5.0 binds for wholesale A2P and OTP SMS to 60+ countries, with a free test bind.", [contact("Carrier SMPP Bind"), "Request an SMPP test bind"], ["/rates", "See SMS rates"]];
const DEFAULT_CTA = ["Buying wholesale SMS routes?", "NAMX Telecom sells A2P and OTP termination to 60+ countries over SMPP or REST API, with free test credits.", [contact("Wholesale SMS Rates"), "Get a rate card"], [contact("Free Test Credits"), "Get free test credits"]];
function guideCtaHtml(category) {
  const smpp = /Protocol|Engineering|SMPP|Diagnostics/i.test(category || "");
  const [title, text, [href1, label1], [href2, label2]] = GUIDE_CTA[category] || (smpp ? SMPP_CTA : DEFAULT_CTA);
  return `<aside class="guide-cta" aria-label="${esc(title)}"><p class="guide-cta-title">${esc(title)}</p><p class="guide-cta-text">${esc(text)}</p><p class="guide-cta-actions"><a class="btn btn--primary btn--md" href="${href1}">${esc(label1)}</a><a class="btn btn--secondary btn--md" href="${href2}">${esc(label2)}</a></p></aside>`;
}
const withGuideCta = (html, category) => {
  const i = html.indexOf("<h2");
  if (i < 0) return html;
  // skip guides whose intro already carries its own sales link
  if (/href="\/(contact|rates)/.test(html.slice(0, i))) return html;
  return html.slice(0, i) + guideCtaHtml(category) + html.slice(i);
};

export const BlogPostPage = ({ onOpenInquiriesModal }) => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return <NotFoundPage />;

  const anchored = withAnchors(post.content + faqHtml(post.faqs));
  const toc = anchored.toc;
  const html = withGuideCta(anchored.html, post.category);
  const related = posts
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const sameA = a.category === post.category ? 1 : 0;
      const sameB = b.category === post.category ? 1 : 0;
      if (sameA !== sameB) return sameB - sameA;
      return a.date < b.date ? 1 : -1;
    })
    .slice(0, 3);

  return (
    <div className="page-article">
      <header className="page-header article-header">
        <div className="ui-wrap">
          <Breadcrumbs path={`/insights/${post.slug}`} current={post.title} />
          <p className="stats-eyebrow">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="page-header-intro">{post.excerpt}</p>
          <p className="article-meta">
            <span>{post.author}</span>
            <span aria-hidden="true">·</span>
            <span>Published <time dateTime={post.date}>{post.date}</time></span>
            {post.updated && post.updated !== post.date && (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated <time dateTime={post.updated}>{post.updated}</time></span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="article-meta-time"><Clock size={14} aria-hidden="true" /> {readingTime(post.content)} min read</span>
          </p>
        </div>
      </header>

      <div className="article-layout ui-wrap">
        {toc.length > 2 && (
          <aside className="article-toc" aria-label="On this page">
            <p className="article-toc-title">On this page</p>
            <ol>
              {toc.map((t) => (
                <li key={t.id}><a href={`#${t.id}`}>{t.label}</a></li>
              ))}
            </ol>
          </aside>
        )}
        <article className="blog-content" dangerouslySetInnerHTML={{ __html: html }} />
      </div>

      <TestCreditsBanner source="guide" />

      {related.length > 0 && (
        <section className="ui-section ui-section--alt" aria-labelledby="related-posts">
          <div className="ui-wrap">
            <div className="ui-heading">
              <p className="stats-eyebrow">Keep reading</p>
              <h2 id="related-posts">Related telecom guides</h2>
            </div>
            <div className="info-grid-3">
              {related.map((p) => (
                <Link key={p.slug} to={`/insights/${p.slug}`} className="info-card article-card">
                  <p className="article-card-cat">{p.category}</p>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="article-card-link">Read guide <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA onOpenInquiriesModal={onOpenInquiriesModal} />
    </div>
  );
};

export default BlogPostPage;
