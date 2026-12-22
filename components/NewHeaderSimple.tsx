import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navigationItems } from "../src/data/navigationItems";
import { ArrowRight, ArrowUpRight, ExternalLink, FileImage, Book, HelpCircle, Palette, Coffee, ChevronDown, Menu, X } from "lucide-react";
import React from "react";
import { Wordmark } from "../src/components/Wordmark";
import { app } from "../src/data/contact";
import "./HeaderDropdown.css";

const NewHeader = () => {
  const [showLogoMenu, setShowLogoMenu] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedItems, setMobileExpandedItems] = useState<string[]>([]);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const logoMenuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (logoMenuRef.current && !logoMenuRef.current.contains(event.target as Node)) {
        setShowLogoMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [navigate]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleLogoContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowLogoMenu(true);
  };

  const toggleMobileSubmenu = (title: string) => {
    setMobileExpandedItems(prev =>
      prev.includes(title)
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const logoMenuLinks = [
    {
      title: "Hanzo.ai Main Site",
      href: "https://hanzo.ai",
      icon: <ArrowUpRight className="h-4 w-4" />
    },
    {
      title: "Branding Kit",
      href: "https://hanzo.ai/brand",
      icon: <FileImage className="h-4 w-4" />
    },
    {
      title: "Press Page",
      href: "https://hanzo.ai/press",
      icon: <Book className="h-4 w-4" />
    },
    {
      title: "FAQ",
      href: "/faq",
      icon: <HelpCircle className="h-4 w-4" />
    },
    {
      title: "Brand Page",
      href: "https://hanzo.ai/brand",
      icon: <Palette className="h-4 w-4" />
    },
    {
      title: "Zen of Hanzo",
      href: "https://hanzo.ai/zen",
      icon: <Coffee className="h-4 w-4" />
    }
  ];

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 h-[60px] bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10"
      role="banner"
    >
      <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 mx-auto flex h-full items-center">
        <div className="logo-container relative mr-8 shrink-0">
          <Wordmark onContextMenu={handleLogoContextMenu} />

          {showLogoMenu && (
            <div
              ref={logoMenuRef}
              className="absolute top-full left-0 mt-2 w-60 bg-[#0f0f0f]/95 backdrop-blur-2xl border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden"
            >
              <div className="py-1.5">
                <div className="px-3.5 py-2 text-[10px] font-mono text-neutral-500 uppercase tracking-wider">
                  Hanzo Resources
                </div>
                {logoMenuLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    target={link.href.startsWith('http') ? "_blank" : undefined}
                    rel={link.href.startsWith('http') ? "noopener noreferrer" : undefined}
                    className="flex items-center px-3.5 py-2 text-sm text-white/80 hover:text-white hover:bg-white/[0.06] transition-colors"
                    onClick={() => setShowLogoMenu(false)}
                  >
                    <span className="mr-2.5 text-neutral-500">{link.icon}</span>
                    {link.title}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex flex-1 items-center justify-center">
          <div className="flex items-center gap-1 dropdown-container">
            {navigationItems.map((item) => (
              <div key={item.title}>
                {item.href && !item.children && !item.capabilities && !item.industries && !item.categories ? (
                  <Link
                    to={item.href}
                    className="text-sm text-white/70 hover:text-white font-medium px-3.5 py-2 rounded-md hover:bg-white/[0.04] transition-colors"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <div
                    className="relative group dropdown-trigger"
                    onMouseEnter={() => setActiveDropdown(item.title)}
                    onMouseLeave={() => setActiveDropdown(null)}
                  >
                    <button
                      type="button"
                      className="text-sm text-white/70 hover:text-white font-medium px-3.5 py-2 rounded-md hover:bg-white/[0.04] transition-colors flex items-center gap-1"
                    >
                      {item.title}
                      <ChevronDown
                        className={`h-3.5 w-3.5 text-white/50 transition-transform duration-200 ${
                          activeDropdown === item.title ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>

                    {/* Solutions Mega Menu */}
                    {(item.capabilities || item.industries) && (
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[860px] ${
                          activeDropdown === item.title ? '' : 'pointer-events-none'
                        }`}
                      >
                        <div className="absolute top-0 left-0 right-0 h-3" />
                        <div
                          className={`dropdown-menu bg-[#0f0f0f]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)] transition-all duration-200 ${
                            activeDropdown === item.title ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                          }`}
                        >
                          <div className="p-6">
                            <div className="grid gap-8 grid-cols-3">
                              {item.capabilities && (
                                <div className="col-span-1">
                                  <h3 className="text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-4">
                                    Capabilities
                                  </h3>
                                  <ul className="space-y-1.5">
                                    {item.capabilities.map((capability) => (
                                      <li key={capability.title}>
                                        {capability.isExternal ? (
                                          <a
                                            href={capability.href}
                                            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.05] transition-colors"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            {capability.icon && <capability.icon className="h-4 w-4 text-neutral-500 shrink-0" />}
                                            <span className="font-medium">{capability.title}</span>
                                            <ExternalLink className="h-3 w-3 text-neutral-500 ml-auto" />
                                          </a>
                                        ) : (
                                          <Link
                                            to={capability.href}
                                            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.05] transition-colors"
                                            onClick={() => setActiveDropdown(null)}
                                          >
                                            {capability.icon && <capability.icon className="h-4 w-4 text-neutral-500 shrink-0" />}
                                            <span className="font-medium">{capability.title}</span>
                                          </Link>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                  <Link
                                    to="/solutions?category=capabilities"
                                    onClick={() => setActiveDropdown(null)}
                                    className="mt-4 px-2 text-xs text-neutral-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                                  >
                                    <span>View all capabilities</span>
                                    <ArrowRight className="h-3 w-3" />
                                  </Link>
                                </div>
                              )}

                              {item.industries && (
                                <div className="col-span-1">
                                  <h3 className="text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-500 mb-4">
                                    Industries
                                  </h3>
                                  <ul className="space-y-1.5">
                                    {item.industries.map((industry) => (
                                      <li key={industry.title}>
                                        {industry.isExternal ? (
                                          <a
                                            href={industry.href}
                                            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.05] transition-colors"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            {industry.icon && <industry.icon className="h-4 w-4 text-neutral-500 shrink-0" />}
                                            <span className="font-medium">{industry.title}</span>
                                            <ExternalLink className="h-3 w-3 text-neutral-500 ml-auto" />
                                          </a>
                                        ) : (
                                          <Link
                                            to={industry.href}
                                            className="flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.05] transition-colors"
                                            onClick={() => setActiveDropdown(null)}
                                          >
                                            {industry.icon && <industry.icon className="h-4 w-4 text-neutral-500 shrink-0" />}
                                            <span className="font-medium">{industry.title}</span>
                                          </Link>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                  <Link
                                    to="/solutions?category=industries"
                                    onClick={() => setActiveDropdown(null)}
                                    className="mt-4 px-2 text-xs text-neutral-400 hover:text-white inline-flex items-center gap-1 transition-colors"
                                  >
                                    <span>View all industries</span>
                                    <ArrowRight className="h-3 w-3" />
                                  </Link>
                                </div>
                              )}

                              {item.featured && (
                                <div className="col-span-1 space-y-3">
                                  {item.featured.map((feature) => (
                                    <div
                                      key={feature.title}
                                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                                    >
                                      <div className="flex items-center gap-2 mb-2">
                                        {feature.icon ? (
                                          <div className="bg-white/10 text-white w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-semibold">
                                            {feature.icon}
                                          </div>
                                        ) : null}
                                        <span className="text-sm font-semibold text-white">{feature.title}</span>
                                      </div>
                                      <p className="text-xs text-neutral-400 mb-3 leading-relaxed">{feature.description}</p>
                                      {feature.cta && (
                                        <a
                                          href={feature.href}
                                          target={feature.isExternal ? "_blank" : undefined}
                                          rel={feature.isExternal ? "noopener noreferrer" : undefined}
                                          className="text-xs font-medium text-white inline-flex items-center gap-1 hover:text-white/80 transition-colors"
                                        >
                                          <span>{feature.cta}</span>
                                          <ArrowRight className="h-3 w-3" />
                                        </a>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Services Mega Menu */}
                    {item.categories && (
                      <div
                        className={`absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[1100px] max-w-[94vw] ${
                          activeDropdown === item.title ? '' : 'pointer-events-none'
                        }`}
                      >
                        <div className="absolute top-0 left-0 right-0 h-3" />
                        <div
                          className={`dropdown-menu bg-[#0f0f0f]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-[0_24px_80px_rgba(0,0,0,0.75)] transition-all duration-200 ${
                            activeDropdown === item.title ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-1'
                          }`}
                        >
                          <div className="p-6">
                            <div className="grid gap-6 grid-cols-5">
                              {item.categories.map((category) => (
                                <div key={category.title} className="col-span-1">
                                  <Link
                                    to={category.href}
                                    onClick={() => setActiveDropdown(null)}
                                    className="text-[11px] font-mono uppercase tracking-[0.12em] text-neutral-400 hover:text-white mb-4 inline-flex items-center gap-1 transition-colors"
                                  >
                                    <span>{category.title}</span>
                                    <ArrowRight className="h-3 w-3" />
                                  </Link>
                                  <ul className="space-y-2 mt-2">
                                    {category.items.map((sub) => (
                                      <li key={sub.title}>
                                        {sub.isExternal ? (
                                          <a
                                            href={sub.href}
                                            className="flex items-start gap-2 rounded-lg p-1.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.05] transition-colors"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                          >
                                            {sub.icon && <sub.icon className="h-4 w-4 text-neutral-500 mt-0.5 shrink-0" />}
                                            <div>
                                              <div className="flex items-center gap-1.5">
                                                <span className="font-medium">{sub.title}</span>
                                                {sub.isNew && (
                                                  <span className="rounded bg-white/15 text-white text-[10px] font-mono px-1.5 py-0.5">
                                                    New
                                                  </span>
                                                )}
                                                <ExternalLink className="h-3 w-3 text-neutral-500" />
                                              </div>
                                              {sub.description && (
                                                <p className="text-xs text-neutral-500 mt-0.5 leading-snug">{sub.description}</p>
                                              )}
                                            </div>
                                          </a>
                                        ) : (
                                          <Link
                                            to={sub.href}
                                            onClick={() => setActiveDropdown(null)}
                                            className="flex items-start gap-2 rounded-lg p-1.5 text-sm text-white/75 hover:text-white hover:bg-white/[0.05] transition-colors"
                                          >
                                            {sub.icon && <sub.icon className="h-4 w-4 text-neutral-500 mt-0.5 shrink-0" />}
                                            <div>
                                              <div className="flex items-center gap-1.5">
                                                <span className="font-medium">{sub.title}</span>
                                                {sub.isNew && (
                                                  <span className="rounded bg-white/15 text-white text-[10px] font-mono px-1.5 py-0.5">
                                                    New
                                                  </span>
                                                )}
                                              </div>
                                              {sub.description && (
                                                <p className="text-xs text-neutral-500 mt-0.5 leading-snug">{sub.description}</p>
                                              )}
                                            </div>
                                          </Link>
                                        )}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}

                              {item.featured && (
                                <div className="col-span-1 space-y-3">
                                  {item.featured.map((feature) => (
                                    <div
                                      key={feature.title}
                                      className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                                    >
                                      <div className="flex items-center gap-2 mb-2">
                                        {feature.icon ? (
                                          <div className="bg-white/10 text-white w-6 h-6 rounded-md flex items-center justify-center text-xs font-mono font-semibold">
                                            {feature.icon}
                                          </div>
                                        ) : null}
                                        <span className="text-sm font-semibold text-white">{feature.title}</span>
                                      </div>
                                      <p className="text-xs text-neutral-400 mb-3 leading-relaxed">{feature.description}</p>
                                      {feature.cta && (
                                        <a
                                          href={feature.href}
                                          className="text-xs font-medium text-white inline-flex items-center gap-1 hover:text-white/80 transition-colors"
                                        >
                                          <span>{feature.cta}</span>
                                          <ArrowRight className="h-3 w-3" />
                                        </a>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex ml-auto items-center gap-2.5 shrink-0">
          <a
            href="https://hanzo.ai"
            className="text-sm text-white/70 hover:text-white transition-colors px-2.5 py-1.5"
          >
            Hanzo AI
          </a>
          <a
            href={app.login}
            className="inline-flex items-center justify-center rounded-md border border-white/15 bg-transparent hover:border-white/30 hover:bg-white/[0.05] text-white transition-colors px-3.5 py-1.5 text-sm font-medium"
          >
            Log in
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-md bg-white text-[#0a0a0a] hover:bg-white/90 transition-colors px-4 py-1.5 text-sm font-medium"
          >
            Talk to us
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden ml-auto p-2 text-white/80 hover:text-white hover:bg-white/[0.06] rounded-md transition-colors"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[60px] bg-[#0a0a0a] z-50 overflow-y-auto border-t border-white/10">
          <div className="px-4 py-6">
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <div key={item.title} className="border-b border-white/[0.06] pb-2">
                  {item.href && !item.children && !item.capabilities && !item.industries && !item.categories ? (
                    <Link
                      to={item.href}
                      className="block text-white/90 hover:text-white font-medium py-2.5 text-base"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.title}
                    </Link>
                  ) : (
                    <div>
                      <button
                        type="button"
                        onClick={() => toggleMobileSubmenu(item.title)}
                        className="flex items-center justify-between w-full text-white/90 hover:text-white font-medium py-2.5 text-base"
                      >
                        {item.title}
                        <ChevronDown
                          className={`h-4 w-4 text-white/50 transition-transform ${
                            mobileExpandedItems.includes(item.title) ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {mobileExpandedItems.includes(item.title) && (
                        <div className="mt-1 ml-3 pl-3 border-l border-white/10 space-y-3 pb-2">
                          {item.capabilities && (
                            <div>
                              <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                                Capabilities
                              </h4>
                              {item.capabilities.map((capability) => (
                                <Link
                                  key={capability.title}
                                  to={capability.href}
                                  className="block text-neutral-300 hover:text-white py-1.5 text-sm"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {capability.title}
                                </Link>
                              ))}
                            </div>
                          )}

                          {item.industries && (
                            <div>
                              <h4 className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 mb-1.5">
                                Industries
                              </h4>
                              {item.industries.map((industry) => (
                                <Link
                                  key={industry.title}
                                  to={industry.href}
                                  className="block text-neutral-300 hover:text-white py-1.5 text-sm"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {industry.title}
                                </Link>
                              ))}
                            </div>
                          )}

                          {item.categories && item.categories.map((category) => (
                            <div key={category.title}>
                              <Link
                                to={category.href}
                                className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 hover:text-white mb-1.5 block"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {category.title} →
                              </Link>
                              {category.items.map((subItem) => (
                                <Link
                                  key={subItem.title}
                                  to={subItem.href}
                                  className="block text-neutral-300 hover:text-white py-1 text-sm"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {subItem.title}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <div className="mt-8 space-y-2.5">
              <a
                href="https://hanzo.ai"
                className="btn-secondary w-full py-3"
              >
                Hanzo AI
              </a>
              <a
                href={app.login}
                className="btn-secondary w-full py-3"
              >
                Log in
              </a>
              <Link
                to="/contact"
                className="btn-primary w-full py-3"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default NewHeader;
