import { useEffect } from 'react';
import { X } from 'lucide-react';
import MuseumImage from './MuseumImage.jsx';

export default function AboutDialog({ isOpen, onClose, config, onNavigate }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A0F0A]/85 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-[6px] bg-[#2C1A10] border border-[#CA8A04]/50 border-t-2 border-t-[#CA8A04] shadow-quest-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#3D2517] border-b border-[#5C3D2E]">
          <div>
            <p className="font-display text-[11px] uppercase tracking-[0.12em] text-[#CA8A04]">
              Institutional Charter
            </p>
            <h2
              id="about-dialog-title"
              className="font-display text-xl font-semibold text-[#F5E6D3]"
            >
              {config.aboutDialog.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close About dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-[4px] border border-[#5C3D2E] bg-[#2C1A10] text-[#BFA98A] hover:text-[#F5E6D3] hover:border-[#CA8A04] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5">
              <MuseumImage
                src={config.aboutDialog.introImage}
                alt={config.aboutDialog.introImageAlt}
                className="aspect-square"
              />
            </div>
            <div className="sm:col-span-7 space-y-4">
              <p className="drop-cap text-base text-[#F5E6D3] leading-[1.7]">
                {config.aboutDialog.statement}
              </p>
              <p className="pt-2 border-t border-[#3D2517] font-display text-sm tracking-wide text-[#CA8A04]">
                {config.aboutDialog.tagline}
              </p>
            </div>
          </div>

          <div className="pt-5 border-t border-[#3D2517] flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('about');
                }}
                className="px-5 py-2.5 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#DAA520] transition-colors cursor-pointer"
              >
                Our Story & History
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate('collections');
                }}
                className="px-5 py-2.5 bg-transparent text-[#CA8A04] border border-[#CA8A04] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#CA8A04]/10 transition-colors cursor-pointer"
              >
                View Collections
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-display uppercase tracking-wider text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
