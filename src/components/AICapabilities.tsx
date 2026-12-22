import { useState, useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const LogoImage = ({
  src,
  alt,
  label,
  index,
}: {
  src: string;
  alt: string;
  label: string;
  index?: number;
}) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  useEffect(() => {
    const delay = (index || 0) * 35;
    const timer = setTimeout(() => {
      const img = new Image();
      img.src = src;
      img.onload = () => setImageLoading(false);
      img.onerror = () => {
        setImageError(true);
        setImageLoading(false);
      };
    }, delay);

    return () => clearTimeout(timer);
  }, [src, index]);

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-white/20 hover:bg-white/[0.04]">
      <div className="h-8 w-full flex items-center justify-center">
        {imageError ? (
          <span className="text-xs font-mono text-neutral-400">{label}</span>
        ) : imageLoading ? (
          <div className="h-6 w-16 bg-white/5 rounded animate-pulse" />
        ) : (
          <img
            src={src}
            alt={alt}
            className="h-7 w-auto max-w-[100px] opacity-70 hover:opacity-100 transition-opacity"
          />
        )}
      </div>
      <span className="text-[11px] font-mono text-neutral-500 mt-2.5 text-center">
        {label}
      </span>
    </div>
  );
};

const features = [
  {
    index: '01',
    imageSrc: '/images/graphics/ai-nodes.svg',
    imageAlt: 'Neural network visualization',
    title: 'Intelligent Systems',
    description:
      'Build self-adapting systems that learn and evolve with your operations, automating workflows end to end.',
    applications: 'Workflow automation · Customer insights · Decision support',
  },
  {
    index: '02',
    imageSrc: '/images/graphics/data-wave.svg',
    imageAlt: 'Data visualization',
    title: 'Predictive Analytics',
    description:
      'Transform raw operational data into actionable forecasts that anticipate market shifts and demand.',
    applications: 'Demand forecasting · Risk assessment · Trend analysis',
  },
  {
    index: '03',
    imageSrc: '/images/graphics/code-blocks.svg',
    imageAlt: 'Code visualization',
    title: 'Custom Development',
    description:
      'Create bespoke AI products, agents, and infrastructure tailored to your stack with full IP ownership.',
    applications: 'Custom models · Agentic pipelines · Production integrations',
  },
];

const aiModels = [
  { src: '/images/logo/openai.svg', alt: 'OpenAI', label: 'OpenAI' },
  { src: '/images/logo/anthropic.svg', alt: 'Anthropic', label: 'Anthropic' },
  { src: '/images/logo/mistral.svg', alt: 'Mistral AI', label: 'Mistral AI' },
  { src: '/images/logo/meta.svg', alt: 'Meta AI', label: 'Meta AI' },
  { src: '/images/logo/groq.svg', alt: 'Groq', label: 'Groq' },
  { src: '/images/logo/xai.svg', alt: 'xAI', label: 'xAI' },
  { src: '/images/logo/huggingface.svg', alt: 'Hugging Face', label: 'Hugging Face' },
  { src: '/images/logo/pytorch.svg', alt: 'PyTorch', label: 'PyTorch' },
  { src: '/images/logo/tensorflow.svg', alt: 'TensorFlow', label: 'TensorFlow' },
  { src: '/images/logo/langchain.svg', alt: 'LangChain', label: 'LangChain' },
  { src: '/images/logo/aws.svg', alt: 'AWS', label: 'AWS' },
  { src: '/images/logo/gcp.svg', alt: 'Google Cloud', label: 'Google Cloud' },
  { src: '/images/logo/azure.svg', alt: 'Microsoft Azure', label: 'Azure' },
  { src: '/images/logo/vercel.svg', alt: 'Vercel', label: 'Vercel' },
  { src: '/images/logo/databricks.svg', alt: 'Databricks', label: 'Databricks' },
  { src: '/images/logo/snowflake.svg', alt: 'Snowflake', label: 'Snowflake' },
];

const AICapabilities = () => {
  return (
    <section className="section-padding bg-[#0a0a0a] border-b border-white/10">
      <div className="container-custom">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="eyebrow mb-3">AI ARCHITECTURE</div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-3 chrome-text">
              AI-Powered Solutions
            </h2>
            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl">
              Production AI systems engineered for reliability, observability, and measurable business lift.
            </p>
          </div>
          <Link to="/capabilities" className="btn-primary shrink-0 self-start md:self-auto px-5 py-2.5">
            <span>Explore capabilities</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-24">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-[#0f0f0f] p-7 transition-colors hover:border-white/20 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-neutral-500">{feature.index}</span>
                </div>
                <div className="flex items-center justify-center h-40 mb-6 overflow-hidden rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
                  <img
                    src={feature.imageSrc}
                    alt={feature.imageAlt}
                    loading="lazy"
                    className="max-h-full w-auto opacity-85"
                  />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-4">
                  {feature.description}
                </p>
              </div>
              <p className="pt-4 border-t border-white/[0.08] text-xs font-mono text-neutral-500">
                {feature.applications}
              </p>
            </div>
          ))}
        </div>

        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="eyebrow mb-3">MODEL & INFRASTRUCTURE ECOSYSTEM</div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              We build with every frontier model and open-source stack
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {aiModels.map((model, index) => (
              <LogoImage key={model.label} {...model} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AICapabilities;
