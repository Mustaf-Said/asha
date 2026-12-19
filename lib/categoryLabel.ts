// Maps Sanity category slugs to interface translation keys, so category names show in the visitor's language.
const CATEGORY_KEYS = {
  "path-to-ireland": "topicPath",
  "english-tests": "topicEnglish",
  "jobs-and-interviews": "topicJobs",
  "life-in-ireland": "topicLife",
  "leadership-wellbeing": "topicLeadership",
} as const;

export function categoryKey(slug?: string) {
  return slug && slug in CATEGORY_KEYS ? CATEGORY_KEYS[slug as keyof typeof CATEGORY_KEYS] : undefined;
}
