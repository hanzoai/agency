import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import caseStudies from '@/data/caseStudies';

const CaseStudy = () => {
  const featuredIds = ['trillerfest', 'damon-motorcycles', 'unikoin-gold'];

  const featuredStudies = featuredIds
    .map((id) => caseStudies[id])
    .filter((study) => Boolean(study));

  const getDisplayImage = (studyId: string): string => {
    if (studyId === 'trillerfest') {
      return '/images/triller/Migos-poster.jpg';
    }

    const study = caseStudies[studyId];
    if (study?.images && study.images.length > 0) {
      return study.images[0];
    }

    const fallbackImages: Record<string, string> = {
      trillerfest: '/images/triller/thumbnail.jpg',
      'damon-motorcycles': '/images/damon/damon-1.jpg',
      'unikoin-gold': '/images/unikrn/unikrn-1.jpg',
      'casper-blockchain': '/images/casper/casper-1.jpg',
      bellabeat: '/images/bellabeat/bella-1.jpg',
      'cover-build': '/images/cover/cover-1.png',
      'myle-tap': '/images/myle/myle-1.jpg',
    };

    return fallbackImages[studyId] || '/placeholder.svg';
  };

  return (
    <section id="case-studies" className="section-padding bg-[#0a0a0a] border-b border-white/10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="eyebrow mb-3">SELECTED WORK</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 chrome-text">
              Growth-driven innovation
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl">
              Production engineering, product launches, and AI-powered growth programs for high-velocity partners.
            </p>
          </div>
          <Link to="/our-work" className="btn-outline shrink-0 self-start md:self-auto px-5 py-2.5 text-xs font-mono uppercase tracking-wider">
            <span>View all work</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredStudies.map((study) => (
            <Link
              key={study.id}
              to={`/case-study/${study.id}`}
              className="group rounded-2xl border border-white/10 bg-[#0f0f0f] overflow-hidden transition-colors hover:border-white/25 flex flex-col"
            >
              <div className="relative h-56 bg-neutral-900 overflow-hidden border-b border-white/10">
                <img
                  src={getDisplayImage(study.id)}
                  alt={study.title}
                  loading="lazy"
                  className="w-full h-full object-cover opacity-90 transition-transform duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
                />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {study.title}
                  </h3>
                  <p className="text-xs font-mono text-neutral-500 mb-3">
                    {study.subtitle}
                  </p>
                  <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
                    {study.overview[0]}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.08] inline-flex items-center gap-1.5 text-sm font-medium text-white/85 group-hover:text-white transition-colors">
                  <span>Explore case study</span>
                  <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudy;
