import Footer from '@/components/Footer';
import { PlanCards, NeedMore } from '@/components/Pricing';
import { ladder } from '@/data/plans';
import { Link } from 'react-router-dom';

export default function Pricing() {
  return (
    <>
      <main className="pt-32 pb-20 bg-[#0a0a0a] text-white">
        <div className="container-custom">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="eyebrow mb-4">PRICING</div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-5 chrome-text">
              Simple pricing. Serious execution.
            </h1>
            <p className="text-lg text-neutral-400">
              {ladder}
            </p>
          </div>

          <PlanCards />
          <NeedMore />

          <p className="text-xs text-center text-neutral-500 mt-8 font-mono">Billed monthly by card.</p>
        </div>

        <div className="container-custom mt-24 pt-16 border-t border-white/10">
          <h2 className="text-2xl font-bold mb-4 text-center">More questions?</h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-neutral-400 mb-6 text-sm sm:text-base">
              Visit our FAQ page for answers on plans, workstreams, ownership, and billing.
            </p>
            <Link to="/faq" className="btn-secondary px-6 py-2.5">
              View FAQ
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
