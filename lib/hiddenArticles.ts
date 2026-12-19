// Articles hidden from the website (kept in Sanity, not deleted). Remove a slug here to show it again.
export const HIDDEN_ARTICLE_SLUGS = [
  "nmbi-registration-decision-letter",
  "job-offer-and-work-permit",
  "stamp-4-and-part-time-work",
  "first-month-in-ireland-checklist",
];

// GROQ condition used in every article query
export const NOT_HIDDEN = `!(slug.current in ${JSON.stringify(HIDDEN_ARTICLE_SLUGS)})`;
