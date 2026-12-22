import React, { useState, useEffect } from 'react';

interface StatItemProps {
  value: number;
  label: string;
  symbol?: string;
  prefix?: string;
  duration?: number;
}

const StatItem: React.FC<StatItemProps> = ({
  value,
  label,
  symbol = '',
  prefix = '',
  duration = 1400,
}) => {
  const [count, setCount] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const node = ref.current;
    if (node) observer.observe(node);

    return () => {
      if (node) observer.unobserve(node);
    };
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let frame = 0;
    const steps = 28;
    const stepMs = Math.max(16, Math.round(duration / steps));
    const timer = setInterval(() => {
      frame += 1;
      const next = Math.min(value, Math.round((value * frame) / steps));
      setCount(next);
      if (frame >= steps) clearInterval(timer);
    }, stepMs);

    return () => clearInterval(timer);
  }, [value, duration, isInView]);

  return (
    <div ref={ref} className="py-8 px-6 text-left md:text-center">
      <div className="text-4xl md:text-5xl font-bold tracking-tight text-white tabular-nums mb-2">
        {prefix}{count}{symbol}
      </div>
      <div className="text-sm text-neutral-400">{label}</div>
    </div>
  );
};

const StatsSection = () => {
  return (
    <section className="bg-[#0a0a0a] border-b border-white/10">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          <StatItem value={12} label="Years of AI engineering" symbol="+" />
          <StatItem value={100} label="Venture-funded startups" symbol="+" />
          <StatItem value={1} prefix="$" label="Client revenue generated" symbol="B+" />
          <StatItem value={100} label="Client IP & code ownership" symbol="%" />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
