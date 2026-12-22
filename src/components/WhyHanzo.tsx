import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { checkoutUrl, choose } from '@/lib/commerce';
import { planById, ladder } from '@/data/plans';

const features = [
  {
    step: '01',
    title: 'Agency Starter',
    price: '$995 / mo',
    description: 'One managed AI workflow or automation, built and maintained by Hanzo.',
  },
  {
    step: '02',
    title: 'Have Hanzo Build It',
    price: '$1,495 / mo',
    description: 'Active build priority and ongoing delivery directly in your repositories.',
  },
  {
    step: '03',
    title: 'Pro, Forward Deployed & Pod',
    price: 'From $4,999 / mo',
    description: 'Scale from $4,999 Agency Pro to $9,999 Forward Deployed or a $24,999 Embedded Pod.',
  },
];

const starter = planById('agency-starter')!;

const WhyHanzo = () => {
  return (
    <section id="why-hanzo" className="section-padding bg-[#0a0a0a] border-b border-white/10">
      <div className="container-custom">
        <div className="text-center max-w-3xl mb-14 mx-auto">
          <div className="eyebrow mb-4">ENGAGEMENT MODELS</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-5 chrome-text reveal">
            Your forward-deployed AI team.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 reveal leading-relaxed">
            Twelve years of AI work across a hundred venture-funded startups. {ladder}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="rounded-xl border border-white/10 bg-neutral-900/50 p-7 transition-colors hover:border-white/20 reveal-slide-up flex flex-col justify-between"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-mono text-neutral-500">{feature.step}</span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-xs font-mono text-white/80">
                    {feature.price}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2.5">{feature.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center reveal flex flex-wrap gap-3 justify-center">
          <a
            href={checkoutUrl(starter)}
            onClick={() => choose(starter)}
            className="btn-primary px-7 py-3"
          >
            <span>Start from $995/mo</span>
            <ArrowRight className="h-4 w-4" />
          </a>
          <Link to="/contact" className="btn-secondary px-7 py-3">
            <span>Contact us</span>
            <ArrowUpRight className="h-4 w-4 text-white/60" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyHanzo;
