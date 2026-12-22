import { Link } from 'react-router-dom';
import { Code, ArrowRight, ArrowUpRight, BarChart3, Layers, Zap } from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Strategic Discovery',
    description:
      'We begin with a focused audit of your objectives, architecture, and market position to define clear shipping milestones.',
  },
  {
    number: '02',
    title: 'AI-Driven Development',
    description:
      'Senior engineers and designers pair with Hanzo AI Cloud workflows to iterate daily and ship production increments fast.',
  },
  {
    number: '03',
    title: 'Seamless Deployment',
    description:
      'We deliver complete production systems with documentation, observability, and full source code and IP ownership.',
  },
];

const platforms = [
  { name: 'Enterprise Systems', detail: 'Core platforms & APIs', icon: Code },
  { name: 'Cloud Platforms', detail: 'Inference, edge & scale', icon: Zap },
  { name: 'Data Analytics', detail: 'Pipelines & telemetry', icon: BarChart3 },
  { name: 'Web & Mobile', detail: 'Native & web surfaces', icon: Layers },
];

const highlights = [
  {
    icon: Code,
    title: 'Custom Enterprise Applications',
    description: 'Tailored full-stack software built for reliability and security.',
  },
  {
    icon: Zap,
    title: 'AI Integration Services',
    description: 'Agents, RAG, and model orchestration that scale with your business.',
  },
  {
    icon: Layers,
    title: 'Digital Product Innovation',
    description: 'From concept and design system to market-ready launch.',
  },
];

const Process = () => {
  return (
    <section id="process" className="section-padding bg-[#0a0a0a] border-b border-white/10">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="eyebrow mb-4">HOW WE WORK</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 chrome-text">
            Our Partnership Approach
          </h2>
          <p className="text-base sm:text-lg text-neutral-400">
            Senior engineering judgment paired with AI-native velocity from day one.
          </p>
        </div>

        {/* 3 Steps */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="rounded-xl border border-white/10 bg-[#0f0f0f] p-7 transition-colors hover:border-white/20 reveal-slide-up"
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/[0.05] text-xs font-mono font-semibold text-white mb-5">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-white mb-2.5">{step.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Ecosystem */}
        <div className="rounded-2xl border border-white/10 bg-neutral-900/40 p-8 md:p-10 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="eyebrow mb-2">TECHNOLOGY STACK</div>
              <h3 className="text-2xl font-bold text-white">Enterprise-Grade Technology Ecosystem</h3>
            </div>
            <Link
              to="/capabilities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white transition-colors"
            >
              <span>View our technology stack</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {platforms.map(({ name, detail, icon: Icon }) => (
              <div
                key={name}
                className="rounded-xl border border-white/[0.08] bg-[#0a0a0a]/70 p-5 flex items-start gap-3.5"
              >
                <div className="h-9 w-9 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-white/80 shrink-0">
                  <Icon className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{name}</h4>
                  <p className="text-xs text-neutral-500 mt-0.5">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Acceleration Callout */}
        <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-neutral-900/80 to-[#0a0a0a] p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <div className="eyebrow mb-3">AI ACCELERATION</div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Unlock Unlimited AI Acceleration
              </h3>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-7">
                Augment your team with AI-powered engineering and design workflows that multiply throughput without sacrificing craft.
              </p>
              <Link to="/solutions" className="btn-primary px-6 py-3">
                <span>Explore solutions</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {highlights.map(({ icon: Icon, title, description }) => (
                <div
                  key={title}
                  className="flex items-start gap-3.5 rounded-xl border border-white/[0.08] bg-[#0a0a0a]/70 p-4"
                >
                  <div className="h-9 w-9 rounded-lg border border-white/10 bg-white/[0.05] text-white/85 flex items-center justify-center shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{title}</h4>
                    <p className="text-xs text-neutral-400 mt-0.5 leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
