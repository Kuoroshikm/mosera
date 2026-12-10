import { useEffect, useState } from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';

export default function ArtworkDetailModal({
  artwork,
  onClose,
  onNavigateToArtist,
  onNavigateToVisit,
}) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [artwork]);

  useEffect(() => {
    if (!artwork) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="artwork-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A0F0A]/90 backdrop-blur-sm overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl my-8 rounded-[6px] bg-[#2C1A10] border border-[#CA8A04]/45 border-t-2 border-t-[#CA8A04] shadow-quest-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-[#3D2517] border-b border-[#5C3D2E]">
          <div>
            <p className="font-mono-tabular text-xs text-[#CA8A04]">
              {artwork.accessionNumber} · {artwork.period}
            </p>
            <h2
              id="artwork-modal-title"
              className="font-display text-lg sm:text-xl font-semibold text-[#F5E6D3]"
            >
              {artwork.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              aria-label={zoomed ? 'Fit artwork to frame' : 'Inspect artwork zoom'}
              className="h-10 px-3 inline-flex items-center gap-1.5 rounded-[4px] border border-[#5C3D2E] bg-[#2C1A10] text-xs font-display uppercase tracking-wider text-[#BFA98A] hover:text-[#F5E6D3] hover:border-[#CA8A04] transition-colors cursor-pointer"
            >
              {zoomed ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              <span className="hidden sm:inline">{zoomed ? 'Fit' : 'Zoom'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close artwork details"
              className="w-10 h-10 inline-flex items-center justify-center rounded-[4px] border border-[#5C3D2E] bg-[#2C1A10] text-[#BFA98A] hover:text-[#F5E6D3] hover:border-[#CA8A04] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Museum Plate Frame */}
          <div className="lg:col-span-7 bg-[#1A0F0A] p-4 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#3D2517] overflow-hidden">
            <img
              src={artwork.image}
              alt={artwork.imageAlt}
              referrerPolicy="no-referrer"
              className={`max-h-[460px] w-auto object-contain rounded-[2px] border border-[#5C3D2E] transition-transform duration-300 ease-out ${
                zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
              }`}
              onClick={() => setZoomed((z) => !z)}
            />
          </div>

          {/* Accession Metadata Definition List */}
          <div className="lg:col-span-5 p-6 space-y-5">
            <p className="text-sm text-[#F5E6D3] leading-[1.7]">
              {artwork.description}
            </p>

            <dl className="divide-y divide-[#3D2517] border-t border-b border-[#3D2517] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-display text-xs uppercase tracking-wider text-[#BFA98A]">
                  Artist / Maker
                </dt>
                <dd className="text-right text-[#F5E6D3]">{artwork.artistName}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-display text-xs uppercase tracking-wider text-[#BFA98A]">
                  Date
                </dt>
                <dd className="text-right font-mono-tabular text-[#F5E6D3]">{artwork.year}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-display text-xs uppercase tracking-wider text-[#BFA98A]">
                  Medium
                </dt>
                <dd className="text-right text-[#F5E6D3]">{artwork.medium}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-display text-xs uppercase tracking-wider text-[#BFA98A]">
                  Dimensions
                </dt>
                <dd className="text-right font-mono-tabular text-[#F5E6D3]">
                  {artwork.dimensions}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="font-display text-xs uppercase tracking-wider text-[#BFA98A]">
                  Location
                </dt>
                <dd className="text-right text-[#CA8A04]">{artwork.galleryRoom}</dd>
              </div>
              <div className="py-2.5 space-y-1">
                <dt className="font-display text-xs uppercase tracking-wider text-[#BFA98A]">
                  Provenance
                </dt>
                <dd className="text-xs text-[#BFA98A] leading-relaxed">
                  {artwork.provenance}
                </dd>
              </div>
            </dl>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToArtist(artwork.artistId);
                }}
                className="px-4 py-2 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#DAA520] transition-colors cursor-pointer"
              >
                Artist Biography
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToVisit();
                }}
                className="px-4 py-2 bg-transparent text-[#CA8A04] border border-[#CA8A04] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#CA8A04]/10 transition-colors cursor-pointer"
              >
                Plan Gallery Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
