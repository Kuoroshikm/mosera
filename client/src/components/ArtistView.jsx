import { useEffect, useState } from 'react';
import MuseumImage from './MuseumImage.jsx';

export default function ArtistView({
  config,
  catalog,
  initialArtistId,
  onSelectArtwork,
}) {
  const artists = catalog?.artists || config.artists;
  const artworks = catalog?.collections?.items || config.collections.items;

  const [selectedArtistId, setSelectedArtistId] = useState(
    initialArtistId || artists[0]?.id
  );

  useEffect(() => {
    if (initialArtistId) {
      setSelectedArtistId(initialArtistId);
    }
  }, [initialArtistId]);

  const activeArtist =
    artists.find((a) => a.id === selectedArtistId) || artists[0];

  const artistWorks = artworks.filter((work) =>
    activeArtist?.featuredWorkIds?.includes(work.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
      <header className="p-6 sm:p-10 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest">
        <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
          Masters & Workshops
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
          Artist Directory & Biographies
        </h1>
        <p className="mt-2 text-base text-[#BFA98A] max-w-2xl">
          Select an artist or classical workshop from the directory to read their biography and examine works housed in our galleries.
        </p>
      </header>

      {/* 1. ARTIST DIRECTORY + 2. ARTIST BIOGRAPHY */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Directory List */}
        <aside
          aria-label="Artist Directory"
          className="lg:col-span-4 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] overflow-hidden"
        >
          <div className="px-5 py-3.5 bg-[#3D2517] border-b border-[#5C3D2E]">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#CA8A04]">
              Artist Directory
            </h2>
          </div>
          <ul className="divide-y divide-[#3D2517]">
            {artists.map((artist) => {
              const isSelected = artist.id === activeArtist?.id;
              return (
                <li key={artist.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedArtistId(artist.id)}
                    className={`w-full px-5 py-4 text-left transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#CA8A04]/10 text-[#F5E6D3] border-b border-[#CA8A04]/30'
                        : 'text-[#BFA98A] hover:bg-[#3D2517] hover:text-[#F5E6D3]'
                    }`}
                  >
                    <div>
                      <p className="font-display text-sm font-semibold text-[#F5E6D3]">
                        {artist.name}
                      </p>
                      <p className="text-xs text-[#BFA98A] mt-0.5">
                        {artist.period} · <span className="font-mono-tabular">{artist.lifespan}</span>
                      </p>
                    </div>
                    {isSelected ? (
                      <span className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                        Active
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Biography & Artworks */}
        {activeArtist ? (
          <div className="lg:col-span-8 space-y-8">
            <section
              aria-labelledby="artist-bio-heading"
              className="p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
            >
              <div className="md:col-span-5">
                <MuseumImage
                  src={activeArtist.portraitImage}
                  alt={activeArtist.name}
                  className="aspect-square"
                />
              </div>

              <div className="md:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs font-display uppercase tracking-wider text-[#CA8A04]">
                  <span>Artist Biography</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#BFA98A]">{activeArtist.origin}</span>
                </div>

                <h2
                  id="artist-bio-heading"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#F5E6D3]"
                >
                  {activeArtist.name}
                </h2>

                <p className="font-mono-tabular text-xs text-[#BFA98A]">
                  {activeArtist.lifespan} · {activeArtist.specialty}
                </p>

                <p className="drop-cap text-base text-[#F5E6D3] leading-[1.75]">
                  {activeArtist.biography}
                </p>
              </div>
            </section>

            {/* 3. ARTIST ARTWORK */}
            <section aria-labelledby="artist-artwork-heading" className="space-y-4">
              <div className="px-5 py-3.5 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] flex items-center justify-between">
                <h3
                  id="artist-artwork-heading"
                  className="font-display text-base font-semibold uppercase tracking-wider text-[#F5E6D3]"
                >
                  Artist Artwork in Collection
                </h3>
                <span className="font-mono-tabular text-xs text-[#CA8A04]">
                  {artistWorks.length} {artistWorks.length === 1 ? 'Work' : 'Works'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {artistWorks.map((work) => (
                  <article
                    key={work.id}
                    className="rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] hover:border-[#CA8A04]/70 transition-colors overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="h-56">
                        <MuseumImage
                          src={work.image}
                          alt={work.imageAlt}
                          className="h-full rounded-none border-0 border-b border-[#5C3D2E]"
                          onClick={() => onSelectArtwork(work)}
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <p className="font-mono-tabular text-xs text-[#CA8A04]">
                          {work.accessionNumber} · {work.year}
                        </p>
                        <h4 className="font-display text-lg font-semibold text-[#F5E6D3]">
                          {work.title}
                        </h4>
                        <p className="text-sm text-[#BFA98A] leading-relaxed">
                          {work.medium}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 py-3 bg-[#3D2517]/50 border-t border-[#3D2517] flex justify-between items-center">
                      <span className="text-xs text-[#BFA98A]">{work.galleryRoom}</span>
                      <button
                        type="button"
                        onClick={() => onSelectArtwork(work)}
                        className="font-display text-xs uppercase tracking-wider text-[#CA8A04] hover:text-[#DAA520] cursor-pointer"
                      >
                        Details →
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
