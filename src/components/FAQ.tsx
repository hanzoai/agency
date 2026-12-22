import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { plans, priceLabel } from '@/data/plans';

const faqs = [
  ...plans.map((plan) => ({
    question: `What is ${plan.name}, ${priceLabel(plan)} a month?`,
    answer: `${plan.description} Included: ${plan.features.join(', ')}.`,
  })),
  {
    question: 'What if we need more than a pod?',
    answer:
      'Dedicated full-time personnel, multiple pods, onsite work, enterprise SLAs, or private infrastructure. Contact us to scope your program.',
  },
  {
    question: 'How many revisions can I get per project?',
    answer:
      'There is no limit to revisions on active workstreams. We iterate with your team until every deliverable meets production bar.',
  },
  {
    question: 'How are projects queued for production?',
    answer:
      'Workstreams are prioritized directly with your lead in a shared queue so high-impact shipping tasks move first with predictable cadence.',
  },
  {
    question: 'What if I want to pause or cancel?',
    answer: 'Pause or cancel anytime. We hand over all completed work, repositories, and source assets.',
  },
  {
    question: 'What are your support and communication hours?',
    answer:
      'We operate Monday to Friday, 9am–5pm PT/ET with direct Slack, email, and Hanzo AI workspace channels, typically responding within hours.',
  },
  {
    question: 'How does billing work?',
    answer:
      'Billing occurs monthly starting on your signup date, managed cleanly through Hanzo Commerce with full invoice history.',
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="section-padding bg-[#0a0a0a]">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="eyebrow mb-4 reveal">FAQ</div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight chrome-text reveal">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto border-t border-white/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="faq-item reveal">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="w-full flex justify-between items-center text-left gap-4 group"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="text-base sm:text-lg font-medium text-white group-hover:text-white/85 transition-colors">
                    {faq.question}
                  </h3>
                  <ChevronDown
                    size={18}
                    className={`text-neutral-500 group-hover:text-white transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'rotate-180 text-white' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-200 ${
                    isOpen ? 'max-h-96 opacity-100 mt-3' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-sm sm:text-base text-neutral-400 leading-relaxed pr-8">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
