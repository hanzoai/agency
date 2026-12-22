import { Check, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { plans, priceLabel, ladder } from '@/data/plans';
import { choose, checkoutUrl } from '@/lib/commerce';

/** The plans as cards. The home page, /pricing and /services all render this one grid. */
export const PlanCards = () => (
  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
    {plans.map((plan, idx) => {
      const featured = Boolean(plan.popular);
      return (
        <div
          key={plan.id}
          data-plan={plan.slug}
          className={`rounded-2xl flex flex-col h-full p-8 transition-colors ${
            featured
              ? 'border border-white/25 bg-neutral-900/80 shadow-[0_24px_64px_rgba(0,0,0,0.6)]'
              : 'border border-white/10 bg-[#0f0f0f] hover:border-white/20'
          }`}
        >
          <div className="flex items-center justify-between gap-2 mb-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-400">
              {`0${idx + 1} · ${plan.name}`}
            </span>
            {plan.badge ? (
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-mono text-white">
                {plan.badge}
              </span>
            ) : null}
          </div>

          <h3 className="text-2xl font-bold tracking-tight text-white mb-2">
            {plan.name}
          </h3>
          <p className="text-sm text-neutral-400 leading-relaxed min-h-[2.75rem] mb-6">
            {plan.description}
          </p>

          <div className="pb-6 mb-6 border-b border-white/10">
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-bold text-white tracking-tight tabular-nums">
                {priceLabel(plan)}
              </span>
              <span className="text-sm text-neutral-500">/month</span>
            </div>
            <p className="text-xs text-neutral-500 mt-1.5 min-h-4">{plan.terms}</p>
          </div>

          <ul className="space-y-3.5 mb-8 flex-grow">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3 text-sm text-white/85">
                <Check className="h-4 w-4 text-white/70 mt-0.5 flex-shrink-0" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <a
            href={checkoutUrl(plan)}
            onClick={() => choose(plan)}
            className={
              featured
                ? 'btn-primary w-full py-3'
                : 'btn-secondary w-full py-3'
            }
          >
            <span>Choose plan</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      );
    })}
  </div>
);

/** Anything that needs exclusive people, a larger team, an SLA, or onsite work. */
export const NeedMore = () => (
  <div className="max-w-6xl mx-auto mt-10 rounded-2xl border border-white/10 bg-neutral-900/40 p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
    <div className="max-w-2xl">
      <div className="eyebrow mb-2">ENTERPRISE</div>
      <h3 className="text-2xl font-bold text-white mb-2">Need a larger engagement?</h3>
      <p className="text-sm text-neutral-400 leading-relaxed">
        Dedicated full-time personnel, multiple pods, onsite leads, enterprise SLAs, private infrastructure, or a multi-quarter transformation program.
      </p>
    </div>
    <Link to="/contact" className="btn-secondary shrink-0 px-6 py-3">
      <span>Talk to us</span>
      <ArrowUpRight className="h-4 w-4 text-white/60" />
    </Link>
  </div>
);

const Pricing = () => (
  <section id="pricing" className="section-padding bg-[#0a0a0a] border-b border-white/10">
    <div className="container-custom">
      <div className="text-center max-w-3xl mx-auto mb-14">
        <div className="eyebrow mb-4">PRICING</div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 chrome-text reveal">
          Simple pricing. Serious execution.
        </h2>
        <p className="text-base sm:text-lg text-neutral-400 reveal">
          {ladder}
        </p>
      </div>

      <div className="reveal-slide-up">
        <PlanCards />
      </div>

      <NeedMore />
    </div>
  </section>
);

export default Pricing;
