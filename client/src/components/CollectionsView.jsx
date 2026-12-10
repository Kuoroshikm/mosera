import { useEffect, useState } from 'react';
import { Eye } from 'lucide-react';
import MuseumImage from './MuseumImage.jsx';

export default function CollectionsView({
  config,
  catalog,
  initialCategory = 'All',
  onSelectArtwork,
}) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);

  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  const categories = catalog?.collections?.categories || config.collections.categories;
  const items = catalog?.collections?.items || config.collections.items;

  const filtered =
    selectedCategory === 'All'
      ? items
      : items.filter((item) => item.period === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
      <header className="p-6 sm:p-10 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
            Archival Catalog
          </p>
          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
            Permanent Collections
          </h1>
          <p className="mt-2 text-base text-[#BFA98A] max-w-2xl">
            Browse masterpieces from Greek, Roman, and Renaissance traditions. Select any work to examine full provenance and accession specifications.
          </p>
        </div>

        {/* Period Filter Buttons */}
        <div
          role="tablist"
          aria-label="Filter collection by historical period"
          className="flex flex-wrap items-center gap-1 p-1 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px]"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-[2px] font-display text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#CA8A04] text-[#1A0F0A] font-semibold'
                    : 'text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#2C1A10]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] hover:border-[#CA8A04]/70 transition-colors duration-300 shadow-quest flex flex-col justify-between overflow-hidden"
          >
            <div>
              <div className="h-64">
                <MuseumImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full rounded-none border-0 border-b border-[#5C3D2E]"
                  onClick={() => onSelectArtwork(item)}
                />
              </div>

              <div className="p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-mono-tabular text-[#CA8A04]">
                    {item.accessionNumber}
                  </span>
                  <span aria-hidden="true" className="text-[#5C3D2E]">·</span>
                  <span className="font-display uppercase tracking-wider text-[#BFA98A]">
                    {item.period}
                  </span>
                </div>

                <h2 className="font-display text-lg font-semibold text-[#F5E6D3] leading-snug">
                  {item.title}
                </h2>

                <p className="text-sm text-[#BFA98A]">
                  {item.artistName} · <span className="font-mono-tabular">{item.year}</span>
                </p>

                <p className="text-sm text-[#BFA98A] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#3D2517]/50 border-t border-[#3D2517] flex items-center justify-between gap-2">
              <span className="text-xs text-[#BFA98A] truncate">{item.galleryRoom}</span>
              <button
                type="button"
                onClick={() => onSelectArtwork(item)}
                className="inline-flex items-center gap-1.5 font-display text-xs uppercase tracking-wider text-[#CA8A04] hover:text-[#DAA520] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
