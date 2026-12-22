import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ladder } from '@/data/plans';
import { app } from '@/data/contact';
import './Services.css';

const includedFeatures = [
  'AI, engineering, product, design, and growth under one roof',
  'Unlimited requests and revisions on active workstreams',
  'Production-ready code, models, and design deliverables',
  'Full source code and intellectual property ownership',
  'Hanzo AI Cloud infrastructure and frontier model routing included',
];

const serviceCards = [
  {
    category: 'AI Engineering',
    title: 'AI Pipeline Development',
    description: 'End-to-end architecture from data ingestion to deployment with high-throughput, low-latency infrastructure.',
    image: '/images/carousel/ai-pipeline-development.jpeg',
  },
  {
    category: 'AI Engineering',
    title: 'LLM Fine-Tuning',
    description: 'Precision model adaptation and alignment for domain-specific intelligence with continuous evaluation.',
    image: '/images/carousel/llm-fine-tuning.jpeg',
  },
  {
    category: 'AI Engineering',
    title: 'RAG System Implementation',
    description: 'Enterprise retrieval-augmented generation across proprietary knowledge bases with verified semantic accuracy.',
    image: '/images/carousel/rag-system-implementation.png',
  },
  {
    category: 'AI Engineering',
    title: 'AI-Enhanced Creative',
    description: 'Human expertise multiplied by computational intelligence for creative velocity and precision.',
    image: '/images/carousel/ai-enhanced-creative.jpg',
  },
  {
    category: 'Creative Design',
    title: 'Ad Creative',
    description: 'Performance-tested creative systems built for measurable conversion across digital channels.',
    image: '/images/carousel/ad-creative.jpeg',
  },
  {
    category: 'Creative Design',
    title: 'Social Media Creative',
    description: 'High-signal assets engineered for engagement across Instagram, TikTok, LinkedIn, and X.',
    image: '/images/carousel/social-media-creative.jpeg',
  },
  {
    category: 'Creative Design',
    title: 'Web Design',
    description: 'Fast, responsive product and marketing surfaces built for conversion and architectural clarity.',
    image: '/images/carousel/web-design.jpeg',
  },
  {
    category: 'Creative Design',
    title: 'Branding Services',
    description: 'Complete identity systems, visual guidelines, typography, and component libraries built to scale.',
    image: '/images/carousel/branding-services.jpeg',
  },
  {
    category: 'Creative Design',
    title: 'Presentation Design',
    description: 'Executive narratives and investor decks combining sharp data visualization with clear storytelling.',
    image: '/images/carousel/presentation-design.jpg',
  },
  {
    category: 'Creative Design',
    title: 'Illustration Design',
    description: 'Custom technical diagrams, iconography, and visual storytelling engineered for brand recognition.',
    image: '/images/carousel/illustration-design.jpeg',
  },
  {
    category: 'Specialized Production',
    title: 'Video Production',
    description: 'Streamlined launch films and product demos from script and storyboard to final grade.',
    image: '/images/carousel/video-production.jpeg',
  },
  {
    category: 'Specialized Production',
    title: 'Motion Design',
    description: 'Dynamic visual systems, UI motion, and kinetic typography for digital surfaces.',
    image: '/images/carousel/motion-design.jpg',
  },
  {
    category: 'Specialized Production',
    title: '3D & AR Design',
    description: 'Interactive 3D product visuals and spatial experiences for modern hardware and software.',
    image: '/images/carousel/3d-and-ar-design.jpeg',
  },
];

const Services = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = carouselRef.current;
    setCanScrollLeft(scrollLeft > 4);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  };

  useEffect(() => {
    checkScroll();
    const carousel = carouselRef.current;
    if (!carousel) return;
    carousel.addEventListener('scroll', checkScroll);
    window.addEventListener('resize', checkScroll);
    return () => {
      carousel.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: direction * 400, behavior: 'smooth' });
  };

  return (
    <section id="services" className="section-padding bg-[#0a0a0a] border-b border-white/10">
      <div className="container-custom">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="eyebrow mb-4">SUBSCRIPTION MODEL</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight chrome-text">
            A subscription built to fuel your growth
          </h2>
        </div>

        {/* Two obsidian cards aligned with hanzo.ai DESIGN.md */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-24">
          <div className="rounded-2xl border border-white/15 bg-gradient-to-br from-neutral-900/90 to-[#0a0a0a] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 mb-6">
                <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/75">
                  Flexible Tiers
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-4 leading-tight">
                Simple pricing. Serious execution.
              </h3>
              <p className="text-base text-white/80 leading-relaxed mb-3">
                {ladder}
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                We do the work. We join your team. We bring a team. Anything larger is a conversation.
              </p>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <a href={app.login} className="btn-primary w-full py-3">
                <span>Try Hanzo</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="eyebrow mb-4">INCLUDED ON EVERY PLAN</div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-6">
                Built on Hanzo AI Cloud.
              </h3>
              <ul className="space-y-4">
                {includedFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm sm:text-base text-white/85">
                    <Check className="h-4 w-4 text-white/70 mt-1 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 pt-6 border-t border-white/10">
              <Link to="/pricing" className="btn-secondary w-full py-3">
                <span>See pricing</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Services Header + Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="eyebrow mb-3">CAPABILITIES</div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
              Our Services
            </h2>
            <p className="text-base text-neutral-400 max-w-2xl">
              Frontier AI engineering, autonomous systems, and category-defining design — built for speed and scale.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canScrollLeft}
              aria-label="Scroll services left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-white transition-colors hover:bg-white/[0.08] disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canScrollRight}
              aria-label="Scroll services right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/[0.03] text-white transition-colors hover:bg-white/[0.08] disabled:opacity-35 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <Link to="/services" className="btn-outline ml-2 px-4 py-2 text-xs font-mono uppercase tracking-wider">
              View all
            </Link>
          </div>
        </div>

        {/* Horizontal Carousel */}
        <div className="services-carousel-wrapper">
          <div
            ref={carouselRef}
            className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth pb-2"
            style={{ scrollSnapType: 'x mandatory' }}
          >
            {serviceCards.map((service) => (
              <Link
                key={service.title}
                to="/services"
                className="group flex-none w-[300px] sm:w-[360px] rounded-2xl border border-white/10 bg-[#0f0f0f] overflow-hidden transition-colors hover:border-white/25 flex flex-col"
                style={{ scrollSnapAlign: 'start' }}
              >
                <div className="h-48 w-full bg-neutral-900 overflow-hidden border-b border-white/10">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className={`w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03] group-hover:opacity-100 ${
                      service.title === 'Social Media Creative' ? 'object-[center_75%]' : ''
                    }`}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-2">
                    {service.category}
                  </span>
                  <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-white/90">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed service-description">
                    {service.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
