import MuseumImage from './MuseumImage.jsx';

export default function AboutView({ config, onOpenAboutDialog, onNavigate }) {
  const { aboutDialog } = config;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
      {/* Page Header */}
      <header className="p-6 sm:p-10 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest">
        <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
          Institutional Monograph · Est. {config.brand.foundedYear}
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
          About {config.brand.name}
        </h1>
        <p className="mt-3 text-lg italic text-[#BFA98A] max-w-2xl">
          {aboutDialog.tagline}
        </p>
      </header>

      {/* Sub-Section 1: OUR STORY */}
      <section
        id="our-story"
        aria-labelledby="story-title"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] space-y-5">
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
            01 · Our Story
          </p>
          <h2 id="story-title" className="font-display text-2xl font-semibold text-[#F5E6D3]">
            {aboutDialog.ourStory.title}
          </h2>
          <p className="drop-cap text-base text-[#F5E6D3] leading-[1.75] max-w-2xl">
            {aboutDialog.statement}
          </p>
          <p className="text-base text-[#BFA98A] leading-[1.75] max-w-2xl">
            {aboutDialog.ourStory.lead}
          </p>
          {aboutDialog.ourStory.paragraphs.map((paragraph, index) => (
            <p key={index} className="text-base text-[#BFA98A] leading-[1.75] max-w-2xl">
              {paragraph}
            </p>
          ))}

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenAboutDialog}
              className="px-5 py-2.5 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#DAA520] transition-colors cursor-pointer"
            >
              Open About Dialog
            </button>
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="px-5 py-2.5 bg-transparent text-[#CA8A04] border border-[#CA8A04] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider hover:bg-[#CA8A04]/10 transition-colors cursor-pointer"
            >
              Browse Permanent Collection
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MuseumImage
            src={config.hero.image}
            alt={config.hero.imageAlt}
            caption={config.hero.caption}
            className="min-h-[340px] shadow-quest"
          />
        </div>
      </section>

      {/* Sub-Section 2: HISTORY */}
      <section
        id="history"
        aria-labelledby="history-title"
        className="p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] space-y-6"
      >
        <div>
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
            02 · Chronology
          </p>
          <h2 id="history-title" className="mt-1 font-display text-2xl font-semibold text-[#F5E6D3]">
            {aboutDialog.history.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {aboutDialog.history.milestones.map((item) => (
            <article
              key={item.year}
              className="p-5 rounded-[4px] bg-[#3D2517] border border-[#5C3D2E] space-y-2"
            >
              <p className="font-mono-tabular text-lg font-semibold text-[#CA8A04]">
                {item.year}
              </p>
              <h3 className="font-display text-base font-semibold text-[#F5E6D3]">
                {item.title}
              </h3>
              <p className="text-sm text-[#BFA98A] leading-relaxed">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Sub-Section 3: VISION & MISSION */}
      <section
        id="vision-&-mission"
        aria-labelledby="vision-title"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-[4px] bg-[#3D2517] border border-[#CA8A04]/40 border-t-2 border-t-[#CA8A04] space-y-4">
          <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
            03 · Guiding Ethos
          </p>
          <h2 id="vision-title" className="font-display text-2xl font-semibold text-[#F5E6D3]">
            {aboutDialog.visionMission.title}
          </h2>
          <blockquote className="pt-4 border-t border-[#5C3D2E] text-lg italic text-[#F5E6D3] leading-relaxed">
            “{aboutDialog.visionMission.vision}”
          </blockquote>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] space-y-4">
          <h3 className="font-display text-lg font-semibold text-[#F5E6D3]">
            Curatorial Mandate
          </h3>
          <ul className="divide-y divide-[#3D2517]">
            {aboutDialog.visionMission.missionPoints.map((point, idx) => (
              <li key={idx} className="py-4 flex items-start gap-4">
                <span className="font-mono-tabular text-sm text-[#CA8A04] pt-0.5">
                  0{idx + 1}.
                </span>
                <p className="text-base text-[#BFA98A] leading-relaxed">{point}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
