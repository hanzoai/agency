import { ArrowUpRight } from 'lucide-react';
import { checkoutUrl, choose } from '@/lib/commerce';
import { planById, ladder } from '@/data/plans';

const features = [
  {
    title: "Agency Starter",
    description: "$995 a month. One managed AI workflow or automation, built and maintained by Hanzo."
  },
  {
    title: "Have Hanzo Build It",
    description: "$1,495 a month. Active build priority and ongoing delivery in your repositories."
  },
  {
    title: "Pro, Forward Deployed & Pod",
    description: "Scale from $4,999 Agency Pro to $9,999 Forward Deployed or a $24,999 Embedded Pod."
  },
];

const starter = planById('agency-starter')!;

const WhyHanzo = () => {
  return (
    <section id="why-hanzo" className="section-padding bg-beige-100 relative overflow-hidden">
      <div className="absolute -bottom-16 -right-16 w-96 h-96 rounded-full bg-beige-200/50 -z-10"></div>

      <div className="container-custom">
        <div className="text-center max-w-3xl mb-16 mx-auto">
          <h2 className="text-3xl md:text-6xl font-black tracking-tighter mb-8 reveal">
            Your forward-deployed AI team.
          </h2>
          <p className="text-lg text-primary/80 reveal">
            Twelve years of AI work. A hundred venture-funded startups. {ladder}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <div
              key={index}
              className="border-t border-white pt-6 reveal-slide-up text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-primary/80">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 text-center reveal flex flex-wrap gap-4 justify-center">
          <a href={checkoutUrl(starter)} onClick={() => choose(starter)} className="lets-talk-btn px-12">
            Start at $995/mo
            <ArrowUpRight size={16} className="ml-1" />
          </a>
          <a
            href="/contact"
            className="lets-talk-btn bg-black hover:bg-black/0 text-white hover:text-black transition-all duration-300 px-12 border border-white"
          >
            Contact us
            <ArrowUpRight size={16} className="ml-2" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default WhyHanzo;
