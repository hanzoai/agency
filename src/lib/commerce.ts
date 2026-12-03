import { EVENTS } from '@hanzo/event';
import type { Plan } from '@/data/plans';
import { app } from '@/data/contact';
import { analytics } from '@/analytics';

/**
 * Where money changes hands: direct 1-click checkout on hanzo.ai/pay/confirm/card.
 *
 * Every tier CTA links directly to:
 *   https://hanzo.ai/pay/confirm/card?plan=<slug>&returnUrl=https%3A%2F%2Fhanzo.agency%2F
 * using only live verified /v1/billing/plans slugs.
 */
const PAY_CONFIRM_CARD = '/pay/confirm/card';
const RETURN_URL = 'https://hanzo.agency/';

function confirmPath(plan: Plan): string {
  return `${PAY_CONFIRM_CARD}?plan=${encodeURIComponent(plan.slug)}&returnUrl=${encodeURIComponent(RETURN_URL)}`;
}

/** Direct 1-click checkout address for a plan. */
export function checkoutUrl(plan: Plan): string {
  return app.home + confirmPath(plan);
}

/** Sign-in then checkout address (kept for callers that want explicit login-first). */
export function loginUrl(plan: Plan): string {
  return `${app.login}?next=${encodeURIComponent(confirmPath(plan))}`;
}

/** Record checkout departure via beacon while the page is still open. */
export function depart(plan: Plan): void {
  const stream = analytics();
  stream.capture(EVENTS.CHECKOUT_STARTED, { plan: plan.slug });
  stream.flush(true);
}

/** A plan button was pressed: record selection and checkout departure. */
export function choose(plan: Plan): void {
  analytics().capture(EVENTS.PLAN_CLICKED, { plan: plan.slug });
  depart(plan);
}
