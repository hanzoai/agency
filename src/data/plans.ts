// One table for what Hanzo Agency sells.
//
// Every surface that shows a plan or a price reads it from here: /pricing, the
// home page, /services, /faq, /payment, the checkout return page and /white-label.
//
// Each plan names the live commerce plan the checkout charges (`slug`, a row of
// GET api.hanzo.ai/v1/billing/plans). The price and features match that row so
// the card a buyer clicks and hanzo.ai/pay/confirm/card agree:
//
//   agency-starter -> agency-starter   $995 / month
//   agency-build   -> agency-build   $1,495 / month
//   agency         -> advisory       $4,999 / month
//   forward        -> dedicated      $9,999 / month
//   pod            -> pod           $24,999 / month
//   white-label    -> white-label      $999 / month

export interface Plan {
  /** This site's id, carried in /payment?plan=<id> and /pricing links. */
  id: string;
  /** The commerce plan slug, carried in hanzo.ai/pay/confirm/card?plan=<slug>. */
  slug: string;
  name: string;
  description: string;
  /** Whole US dollars per month. */
  priceMonthly: number;
  terms: string;
  badge?: string;
  popular?: boolean;
  features: string[];
}

export const whiteLabel: Plan = {
  id: 'white-label',
  slug: 'white-label',
  name: 'White-label',
  description: 'Your own AI agency, under your brand, on your domain.',
  priceMonthly: 999,
  terms: 'Monthly, paid up front by card',
  features: [
    'Your own agency site on your domain',
    'Your name, logo, colors and theme',
    'Resell to your own clients at your own prices',
    'Your clients see your brand, only yours',
    'Set up for you by the Hanzo team',
  ],
};

export const plans: Plan[] = [
  {
    id: 'agency-starter',
    slug: 'agency-starter',
    name: 'Agency Starter',
    description: 'One managed AI workflow or automation, built and maintained by Hanzo.',
    priceMonthly: 995,
    terms: 'Monthly',
    features: [
      '1 managed AI workflow or automation',
      'Bounded scope with production deployment',
      'Work directly in your existing tools and repositories',
      'Full source code and IP ownership',
      'Ongoing monitoring and maintenance',
      'Hanzo AI Cloud included',
    ],
  },
  {
    id: 'agency-build',
    slug: 'agency-build',
    name: 'Have Hanzo Build It',
    description: 'Active build priority and ongoing delivery for your AI product, site, or workflow.',
    priceMonthly: 1495,
    terms: 'Monthly',
    badge: 'Popular',
    popular: true,
    features: [
      'Have Hanzo build your AI product, site, or workflow',
      'Active build priority and ongoing delivery',
      'Weekly shipping milestones in your repositories',
      'Full source code and IP ownership',
      'Production deployment and monitoring',
      'Hanzo AI Cloud included',
    ],
  },
  {
    id: 'agency',
    slug: 'advisory',
    name: 'Agency Pro',
    description: 'Send us the work. We ship it.',
    priceMonthly: 4999,
    terms: 'Monthly',
    features: [
      'Access to Hanzo’s full agency',
      'AI, engineering, product, design and growth',
      'One active workstream at a time',
      'Unlimited requests and revisions',
      'Work directly in your existing tools and repositories',
      'Production-ready deliverables',
      'Full source code and IP ownership',
      'Hanzo AI Cloud included',
    ],
  },
  {
    id: 'forward',
    slug: 'dedicated',
    name: 'Forward Deployed',
    description: 'We join your team.',
    priceMonthly: 9999,
    terms: 'Monthly',
    features: [
      'Everything in Agency Pro, plus:',
      'Named forward-deployed lead',
      'Embedded in Slack, GitHub, Linear, Jira and your existing workflow',
      'Multiple active priorities',
      'Weekly planning and working sessions',
      'Architecture and technical leadership',
      'Production implementation and deployment',
      'Priority execution',
      'White-label delivery',
      'Hanzo specialists pulled in as required',
    ],
  },
  {
    id: 'pod',
    slug: 'pod',
    name: 'Embedded Pod',
    description: 'We bring the team.',
    priceMonthly: 24999,
    terms: 'Monthly',
    features: [
      'Everything in Forward Deployed, plus:',
      'Named cross-functional pod',
      'Reserved engineering, AI, product and creative capacity',
      'Multiple concurrent workstreams',
      'Senior technical leadership',
      'Product and roadmap ownership',
      'Client-facing and fully white-label operation',
      'Faster turnaround and priority capacity',
      'Production support & custom AI systems',
    ],
  },
  whiteLabel,
];

/** The line under the homepage and pricing headlines. */
export const ladder =
  'Agency Starter from $995/mo. Have Hanzo Build It from $1,495/mo. Agency Pro $4,999. Forward Deployed $9,999. Embedded Pod $24,999.';

const aliases: Record<string, string> = {
  starter: 'agency-starter',
  build: 'agency-build',
  pro: 'advisory',
};

/**
 * A plan by this site's id, commerce slug, or alias, or undefined.
 */
export const planById = (id: string | null | undefined): Plan | undefined => {
  if (!id) return undefined;
  const key = aliases[id] ?? id;
  return plans.find((p) => p.id === key || p.slug === key);
};

/** "$995". USD only. */
export const priceLabel = (p: Plan): string => `$${p.priceMonthly.toLocaleString('en-US')}`;
