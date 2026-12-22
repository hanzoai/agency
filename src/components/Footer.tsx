import {
  ArrowUpRight,
  Instagram,
  Facebook,
  Twitter,
  Github,
  MessageSquare,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { app, contact } from '@/data/contact';
import { Wordmark } from './Wordmark';
import Newsletter from './Newsletter';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0a0a] border-t border-white/10 pt-16 pb-12">
      <div className="container-custom">
        {/* Newsletter Band */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 pb-14 mb-14 border-b border-white/10 items-center">
          <div className="space-y-3">
            <div className="eyebrow">DISPATCH</div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Stay in the AI engineering loop
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 max-w-md">
              Case studies, product launches, and frontier AI engineering notes from the Hanzo team.
            </p>
          </div>

          <div className="flex lg:justify-end">
            <Newsletter />
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Wordmark size={34} />

            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              The forward-deployed AI studio. Engineering, product, brand, and growth built on{' '}
              <a
                href="https://hanzo.ai"
                className="text-white underline decoration-white/30 underline-offset-4 hover:decoration-white"
              >
                Hanzo AI
              </a>
              .
            </p>

            <div className="pt-2 flex flex-wrap gap-2.5">
              <a
                href={contact.booking}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary px-4 py-2 text-xs sm:text-sm"
              >
                <span>Schedule a call</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={app.login}
                className="btn-secondary px-4 py-2 text-xs sm:text-sm"
              >
                <span>Log in</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services/creative" className="text-neutral-400 hover:text-white transition-colors">
                  Creative Design
                </Link>
              </li>
              <li>
                <Link to="/services/motion-video" className="text-neutral-400 hover:text-white transition-colors">
                  Production
                </Link>
              </li>
              <li>
                <Link to="/services/ai-solutions" className="text-neutral-400 hover:text-white transition-colors">
                  AI Engineering
                </Link>
              </li>
              <li>
                <Link to="/services/marketing-strategy" className="text-neutral-400 hover:text-white transition-colors">
                  Growth & Marketing
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-neutral-400 hover:text-white transition-colors">
                  Pricing
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
              Solutions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/solutions?capability=cloud" className="text-neutral-400 hover:text-white transition-colors">
                  Cloud
                </Link>
              </li>
              <li>
                <Link to="/solutions?capability=data-ai" className="text-neutral-400 hover:text-white transition-colors">
                  Data & AI
                </Link>
              </li>
              <li>
                <Link to="/solutions?capability=digital-engineering" className="text-neutral-400 hover:text-white transition-colors">
                  Digital Engineering
                </Link>
              </li>
              <li>
                <Link to="/our-work" className="text-neutral-400 hover:text-white transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link to="/enterprise" className="text-neutral-400 hover:text-white transition-colors">
                  Enterprise
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-neutral-500">
              Contact
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3 text-neutral-400">
                <MapPin className="h-4 w-4 text-neutral-500 mt-0.5 shrink-0" />
                <span>
                  {contact.entity}
                  <br />
                  {contact.address[0]}
                  <br />
                  {contact.address[1]}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-neutral-500 shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-neutral-500 shrink-0" />
                <a
                  href={contact.phoneHref}
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  {contact.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Social Row */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-2">
            <span>© {currentYear} {contact.entity}</span>
            <span className="text-neutral-700">·</span>
            <span>{contact.address[0]}, {contact.address[1]}</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/hanzoai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.facebook.com/hanzo-inc"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://x.com/hanzoai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/hanzoai"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://discord.gg/hanzo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className="text-neutral-500 hover:text-white transition-colors"
            >
              <MessageSquare className="h-4 w-4" />
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a href="https://hanzo.ai" className="text-neutral-500 hover:text-white transition-colors">
              Hanzo AI
            </a>
            <Link to="/terms" className="text-neutral-500 hover:text-white transition-colors">
              Terms
            </Link>
            <Link to="/privacy" className="text-neutral-500 hover:text-white transition-colors">
              Privacy
            </Link>
            <Link to="/cookies" className="text-neutral-500 hover:text-white transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
