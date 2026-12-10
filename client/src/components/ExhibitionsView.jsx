import { useState } from 'react';
import MuseumImage from './MuseumImage.jsx';

const TABS = [
  { id: 'all', label: 'All Exhibitions' },
  { id: 'current', label: 'Current Exhibitions' },
  { id: 'upcoming', label: 'Upcoming Exhibitions' },
  { id: 'past', label: 'Past Exhibitions' },
];

export default function ExhibitionsView({
  config,
  catalog,
  initialFilter = 'all',
  onSelectArtwork,
  onNavigate,
}) {
  const [activeTab, setActiveTab] = useState(initialFilter);

  const items = catalog?.featuredExhibitions?.items || config.featuredExhibitions.items;
  const artworks = catalog?.collections?.items || config.collections.items;

  const filtered =
    activeTab === 'all'
      ? items
      : items.filter((ex) => ex.status.toLowerCase() === activeTab);

  const findArtwork = (id) => artworks.find((a) => a.id === id) || artworks[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
      <header className="p-6 sm:p-10 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
            Curatorial Calendar
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
            Exhibitions
          </h1>
          <p className="mt-2 text-base text-[#BFA98A] max-w-2xl">
            Explore current seasonal galleries, forthcoming conservation showcases, and archival retrospectives.
          </p>
        </div>

        {/* Segmented Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter exhibitions by schedule"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px]"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-[2px] font-display text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-[#CA8A04] text-[#1A0F0A] font-semibold'
                    : 'text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#2C1A10]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((ex) => (
          <article
            key={ex.id}
            className="rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] overflow-hidden shadow-quest flex flex-col justify-between"
          >
            <div>
              <div className="h-64">
                <MuseumImage
                  src={ex.image}
                  alt={ex.imageAlt}
                  className="h-full rounded-none border-0 border-b border-[#5C3D2E]"
                  onClick={() => onSelectArtwork(findArtwork(ex.linkedArtworkId))}
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-display uppercase tracking-wider">
                  <span className="text-[#CA8A04]">{ex.status}</span>
                  <span aria-hidden="true" className="text-[#5C3D2E]">·</span>
                  <span className="text-[#BFA98A]">{ex.period}</span>
                  <span aria-hidden="true" className="text-[#5C3D2E]">·</span>
                  <span className="font-mono-tabular text-[#BFA98A]">{ex.dates}</span>
                </div>

                <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
                  {ex.title}
                </h2>

                <p className="text-sm text-[#BFA98A] leading-[1.7]">{ex.summary}</p>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#3D2517]/50 border-t border-[#3D2517] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#BFA98A]">{ex.galleryRoom}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onSelectArtwork(findArtwork(ex.linkedArtworkId))}
                  className="font-display text-xs uppercase tracking-wider text-[#CA8A04] hover:text-[#DAA520] cursor-pointer"
                >
                  Inspect Work
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('visit')}
                  className="px-3.5 py-1.5 bg-[#CA8A04] text-[#1A0F0A] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#DAA520] transition-colors cursor-pointer"
                >
                  Book Visit
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
