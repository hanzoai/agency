import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { app } from '@/data/contact';
import './Hero.css';

const clientLogos = [
  'Triller',
  'Damon',
  'Bellabeat',
  'Unikrn',
  'Cover',
  'Casper',
  'Myle',
  'Drumpants',
  'Cove',
  'Aura',
  'KANOA',
  'SKULLY',
];

const heroMetrics = [
  { value: '$1B+', label: 'Client revenue generated' },
  { value: '100M+', label: 'Users acquired' },
  { value: '12+', label: 'Years of AI engineering' },
  { value: '100+', label: 'Venture-funded startups' },
];

const Hero = () => {
  return (
    <section className="relative overflow-x-clip bg-[#0a0a0a] text-[#fafafa] pt-[60px]">
      {/* Subtle monochrome top illumination — DESIGN.md §4.4 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_70%_55%_at_50%_0%,rgba(255,255,255,0.09),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_80%_55%_at_50%_15%,#000_35%,transparent_100%)]"
      />

      <div className="container-custom relative z-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left: Editorial headline & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <div className="eyebrow-pill mb-7">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>Hanzo Agency · Forward-Deployed AI Studio</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-6 chrome-text">
              Give your team AI superpowers.
            </h1>

            <p className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed">
              Engineering, product, design, and growth working directly beside your team on Hanzo AI Cloud.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <a
                href="#pricing"
                className="btn-primary w-full sm:w-auto px-6 py-3"
              >
                <span>See pricing</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/contact"
                className="btn-secondary w-full sm:w-auto px-6 py-3"
              >
                <span>Talk to us</span>
                <ArrowUpRight className="h-4 w-4 text-white/60" />
              </Link>
              <a
                href={app.home}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-sm text-neutral-400 hover:text-white transition-colors"
              >
                <span>Explore Hanzo AI</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right: Obsidian architectural studio card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#0f0f0f]/90 backdrop-blur-xl p-6 sm:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-6">
                <span className="eyebrow">THE STUDIO ENGINE</span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] font-mono text-white/70">
                  Hanzo AI Cloud
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-white mb-6 leading-snug">
                $1B+ in client revenue and 100M+ users acquired across our partner portfolio.
              </h2>

              <div className="grid grid-cols-2 gap-3">
                {heroMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4"
                  >
                    <div className="text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs text-neutral-400">{metric.label}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-neutral-400">
                <span>Full IP & source code ownership</span>
                <Link
                  to="/our-work"
                  className="inline-flex items-center gap-1 text-white/80 hover:text-white transition-colors font-medium"
                >
                  <span>Case studies</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Monochrome Trusted-By Bar */}
      <div className="border-y border-white/10 bg-[#0a0a0a]/90 py-6">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row items-center gap-6">
            <div className="shrink-0 text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500 text-center lg:text-left">
              Trusted by category leaders
            </div>
            <div className="hidden lg:block h-4 w-px bg-white/10 shrink-0" />
            <div className="overflow-hidden relative w-full [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="flex animate-marquee whitespace-nowrap items-center">
                {[...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos].map((client, index) => (
                  <span
                    key={index}
                    className="mx-7 text-base sm:text-lg font-semibold tracking-tight text-white/45 hover:text-white transition-colors"
                  >
                    {client}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
