// FAQPage schema builder for content pages.
// Extracts question/answer pairs from each page's own FAQ block(s) and returns
// a valid schema.org FAQPage object (or null when the page has no FAQ).
// This improves eligibility for Google People-Also-Ask and AI answers without
// introducing any new/copied content — it mirrors the page's existing FAQ text.

function cleanText(node) {
  let s = String(node || "");
  // Drop decorative icon spans (e.g. the "+" toggler) inside the question.
  s = s.replace(/<span class="ccp-faq-icon"[^>]*>[\s\S]*?<\/span>/gi, " ");
  s = s
    .replace(/<[^>]+>/g, " ")
    .replace(/&rsquo;/g, "\u2019")
    .replace(/&lsquo;/g, "\u2018")
    .replace(/&ldquo;/g, "\u201C")
    .replace(/&rdquo;/g, "\u201D")
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&mdash;/g, "\u2014")
    .replace(/&ndash;/g, "\u2013")
    .replace(/&hellip;/g, "\u2026")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ")
    .trim();
  return s;
}

// Parse all <details>...</details> blocks; extract summary (question) and the
// inner content after the summary (answer).
function parseFaqs(html) {
  const out = [];
  const detailsRe = /<details\b[^>]*>([\s\S]*?)<\/details>/gi;
  let dm;
  while ((dm = detailsRe.exec(html)) !== null) {
    const block = dm[1];
    const sum = block.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    if (!sum) continue;
    const question = cleanText(sum[1]);
    const answer = cleanText(block.slice(sum.index + sum[0].length));
    if (question.length < 4 || answer.length < 2) continue;
    out.push({ q: question, a: answer });
  }
  return out;
}

export function faqPageSchema(html) {
  const faqs = parseFaqs(html);
  if (faqs.length < 3) return null; // not enough to be a meaningful FAQPage
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.slice(0, 10).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export { parseFaqs };
