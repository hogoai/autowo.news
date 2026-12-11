// Banner advertising. Empty by default: no banner is shown until an entry is added here.
// Every banner is labelled "Advertisement" (German and EU ad-labelling rules).
//
// Example:
// {
//   id: 'acme-dec-2026',
//   placement: 'home',            // 'home' (homepage, after Latest News) or 'article' (end of articles)
//   advertiser: 'Acme AI',
//   headline: 'Build AI agents in minutes',
//   text: 'Try Acme free for 14 days.',
//   url: 'https://example.com/?utm_source=aiwo',
//   cta: 'Try Acme',
//   start: '2026-12-01',
//   end: '2026-12-31',
// },

export type Ad = {
  id: string;
  placement: 'home' | 'article';
  advertiser: string;
  headline: string;
  text: string;
  url: string;
  cta: string;
  start: string; // YYYY-MM-DD
  end: string; // YYYY-MM-DD
};

export const ADS: Ad[] = [];
