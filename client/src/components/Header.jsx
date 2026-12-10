import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header({ config, activeView, onNavigate }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (viewId) => {
    setMobileOpen(false);
    onNavigate(viewId);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#1A0F0A]/95 backdrop-blur-sm border-b border-[#5C3D2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-base sm:text-lg font-bold tracking-wide text-[#F5E6D3] hover:text-[#CA8A04] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04] rounded-[2px]"
        >
          {config.brand.name}
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary museum navigation"
          className="hidden md:flex items-center gap-6"
        >
          {config.navigation.topBarLinks.map((link) => {
            const isActive = activeView === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`font-display text-[13px] tracking-[0.06em] uppercase py-1 border-b-2 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04] rounded-[2px] ${
                  isActive
                    ? 'text-[#CA8A04] border-[#CA8A04]'
                    : 'text-[#BFA98A] border-transparent hover:text-[#F5E6D3] hover:border-[#CA8A04]/50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick(config.navigation.primaryAction.id)}
            className={`hidden sm:inline-flex items-center justify-center px-5 py-2 text-[13px] font-display font-semibold tracking-wider uppercase rounded-[4px] border transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04] ${
              activeView === config.navigation.primaryAction.id
                ? 'bg-[#B8780A] text-[#1A0F0A] border-[#DAA520] shadow-quest-glow'
                : 'bg-[#CA8A04] text-[#1A0F0A] border-[#DAA520] shadow-quest-sm hover:bg-[#DAA520] hover:shadow-quest'
            }`}
          >
            {config.navigation.primaryAction.label}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-[4px] border border-[#5C3D2E] bg-[#2C1A10] text-[#F5E6D3] hover:border-[#CA8A04] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen ? (
        <div className="md:hidden border-t border-[#5C3D2E] bg-[#2C1A10] px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className={`w-full text-left px-3 py-2.5 rounded-[4px] font-display text-sm uppercase tracking-wider cursor-pointer ${
              activeView === 'home'
                ? 'bg-[#3D2517] text-[#CA8A04]'
                : 'text-[#F5E6D3] hover:bg-[#3D2517]'
            }`}
          >
            Home
          </button>
          {config.navigation.topBarLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-3 py-2.5 rounded-[4px] font-display text-sm uppercase tracking-wider cursor-pointer ${
                activeView === link.id
                  ? 'bg-[#3D2517] text-[#CA8A04]'
                  : 'text-[#F5E6D3] hover:bg-[#3D2517]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNavClick(config.navigation.primaryAction.id)}
            className="w-full mt-2 px-4 py-3 rounded-[4px] bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] font-display text-sm font-semibold uppercase tracking-wider cursor-pointer"
          >
            {config.navigation.primaryAction.label}
          </button>
        </div>
      ) : null}
    </header>
  );
}
