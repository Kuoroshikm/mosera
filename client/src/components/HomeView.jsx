import { ArrowRight, BookOpen, Calendar, MapPin } from 'lucide-react';
import MuseumImage from './MuseumImage.jsx';

export default function HomeView({
  config,
  catalog,
  onNavigate,
  onOpenAboutDialog,
  onSelectArtwork,
}) {
  const featured = catalog?.featuredExhibitions?.primary || config.featuredExhibitions.primary;
  const upcomingItems = catalog?.upcomingEvents?.items || config.upcomingEvents.items;
  const artworks = catalog?.collections?.items || config.collections.items;

  const findArtwork = (id) => artworks.find((a) => a.id === id) || artworks[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-12">
      {/* 1. HERO SECTION (Wireframe Row 1: Left Headline + Explore Exhibition CTA over Hero Image) */}
      <section aria-label="Museum Hero Showcase">
        <div className="relative overflow-hidden rounded-[4px] border border-[#5C3D2E] bg-[#2C1A10] shadow-quest-md min-h-[460px] lg:min-h-[540px] flex items-center">
          <img
            src={config.hero.image}
            alt={config.hero.imageAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Measured dark espresso contrast scrim */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#1A0F0A]/95 via-[#1A0F0A]/80 to-[#1A0F0A]/25"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 max-w-2xl space-y-6">
            <div className="border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] bg-[#1A0F0A]/85 backdrop-blur-sm p-6 sm:p-8 rounded-[4px] shadow-quest">
              <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04] mb-3">
                {config.hero.eyebrow}
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#F5E6D3] leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                {config.hero.headline}
              </h1>
              <p className="mt-4 text-base sm:text-lg text-[#BFA98A] leading-[1.7] max-w-xl">
                {config.hero.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('exhibitions')}
                className="inline-flex items-center gap-2.5 px-7 py-3 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-sm font-semibold uppercase tracking-wider shadow-quest hover:bg-[#DAA520] hover:shadow-quest-glow transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04]"
              >
                <span>{config.hero.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenAboutDialog}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#2C1A10]/90 text-[#CA8A04] border border-[#CA8A04] rounded-[4px] font-display text-sm font-semibold uppercase tracking-wider hover:bg-[#3D2517] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CA8A04]"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>{config.hero.secondaryCtaLabel}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Institutional Operational Utility Strip */}
        <div className="mt-4 px-5 py-3 rounded-[4px] border border-[#3D2517] bg-[#2C1A10] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#BFA98A]">
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#CA8A04] shrink-0" aria-hidden="true" />
            <span>{config.visit.utilityRibbon}</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('visit')}
            className="font-display uppercase tracking-wider text-[#CA8A04] hover:text-[#DAA520] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left sm:text-right"
          >
            Hours & Tickets →
          </button>
        </div>
      </section>

      {/* 2. MUSEUM INTRODUCTION + PICTURE (Wireframe Row 2: 2-Column Split) */}
      <section aria-labelledby="intro-heading" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest">
          <div className="space-y-4">
            <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
              About Our Institution
            </p>
            <h2 id="intro-heading" className="font-display text-2xl sm:text-[28px] font-semibold text-[#F5E6D3] leading-tight">
              {config.aboutDialog.introSectionTitle}
            </h2>
            <p className="drop-cap text-base text-[#F5E6D3] leading-[1.75]">
              {config.aboutDialog.statement}
            </p>
            <p className="text-base italic text-[#CA8A04] pt-2">
              {config.aboutDialog.tagline}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-[#3D2517] flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenAboutDialog}
              className="px-5 py-2.5 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider shadow-quest-sm hover:bg-[#DAA520] transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Read About Dialog
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="px-5 py-2.5 bg-transparent text-[#CA8A04] border border-[#CA8A04] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#CA8A04]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Story & History
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MuseumImage
            src={config.aboutDialog.introImage}
            alt={config.aboutDialog.introImageAlt}
            caption={config.aboutDialog.introImageCaption}
            className="h-full min-h-[320px] lg:min-h-[380px] shadow-quest"
            onClick={() => onSelectArtwork(findArtwork('art-renaissance-artist'))}
          />
        </div>
      </section>

      {/* 3. FEATURED EXHIBITIONS (Wireframe Row 3: Banner Bar + Picture Left / Short Text Right) */}
      <section aria-labelledby="featured-heading" className="space-y-6">
        <div className="px-6 py-4 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-quest-sm">
          <h2
            id="featured-heading"
            className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.08em] text-[#F5E6D3]"
          >
            {config.featuredExhibitions.sectionTitle}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('exhibitions')}
            className="font-display text-xs uppercase tracking-wider text-[#CA8A04] hover:text-[#DAA520] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Browse All Exhibitions →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <MuseumImage
              src={featured.image}
              alt={featured.imageAlt}
              caption={`${featured.galleryRoom} · ${featured.dates}`}
              className="h-full min-h-[320px] lg:min-h-[400px] shadow-quest"
              onClick={() => onSelectArtwork(findArtwork(featured.linkedArtworkId))}
            />
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-[4px] bg-[#3D2517] border border-[#CA8A04]/40 border-t-2 border-t-[#CA8A04] shadow-quest-md flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-display uppercase tracking-[0.08em] text-[#CA8A04]">
                <span>{featured.period}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#BFA98A]">{featured.dates}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-[#F5E6D3] leading-snug">
                {featured.title}
              </h3>

              <p className="text-base text-[#F5E6D3] leading-[1.7]">
                {featured.summary}
              </p>

              <p className="text-sm text-[#BFA98A] leading-[1.65]">
                {featured.description}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#5C3D2E] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onSelectArtwork(findArtwork(featured.linkedArtworkId))}
                className="px-5 py-2.5 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#DAA520] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Inspect Masterpiece
              </button>
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="px-5 py-2.5 bg-transparent text-[#CA8A04] border border-[#CA8A04] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#CA8A04]/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Explore Collections
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. UPCOMING EVENT (Wireframe Row 4: Banner Bar + 4-Column Alternating Picture | Short Text | Picture | Short Text) */}
      <section aria-labelledby="events-heading" className="space-y-6">
        <div className="px-6 py-4 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-quest-sm">
          <h2
            id="events-heading"
            className="font-display text-lg sm:text-xl font-semibold uppercase tracking-[0.08em] text-[#F5E6D3]"
          >
            {config.upcomingEvents.sectionTitle}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('visit')}
            className="font-display text-xs uppercase tracking-wider text-[#CA8A04] hover:text-[#DAA520] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left"
          >
            Reserve Event Pass →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {upcomingItems.map((evt) => (
            <div key={evt.id} className="contents">
              {/* Picture Cell */}
              <div className="h-full min-h-[240px]">
                <MuseumImage
                  src={evt.image}
                  alt={evt.imageAlt}
                  className="h-full min-h-[240px] shadow-quest-sm"
                  onClick={() => onSelectArtwork(findArtwork(evt.linkedArtworkId))}
                />
              </div>

              {/* Short Text Cell */}
              <article className="p-5 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] shadow-quest-sm flex flex-col justify-between hover:border-[#CA8A04]/70 transition-colors duration-300">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-xs text-[#CA8A04] font-display uppercase tracking-wider">
                    <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{evt.period}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#F5E6D3] leading-snug">
                    {evt.title}
                  </h3>
                  <p className="font-mono-tabular text-xs text-[#BFA98A]">
                    {evt.date}
                  </p>
                  <p className="text-sm text-[#BFA98A] leading-relaxed">
                    {evt.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#3D2517] flex items-center justify-between gap-2">
                  <span className="text-xs text-[#BFA98A] truncate">{evt.location}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('visit')}
                    className="font-display text-xs uppercase tracking-wider text-[#CA8A04] hover:text-[#DAA520] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Book →
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
