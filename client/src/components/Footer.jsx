export default function Footer({ config, onNavigate, onOpenAboutDialog }) {
  return (
    <footer className="border-t border-[#5C3D2E] bg-[#2C1A10] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#3D2517]">
          {/* Museum Identity & Hours */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#F5E6D3]">
              {config.brand.name}
            </h2>
            <p className="text-sm text-[#BFA98A] leading-relaxed max-w-sm">
              {config.brand.tagline}
            </p>
            <div className="pt-2 space-y-1 text-xs text-[#BFA98A]">
              <p>{config.brand.address}</p>
              <p className="font-mono-tabular text-[#F5E6D3]">
                {config.visit.openingHours[0].days}: {config.visit.openingHours[0].hours}
              </p>
              <p>{config.brand.email}</p>
            </div>
            <button
              type="button"
              onClick={onOpenAboutDialog}
              className="mt-2 inline-flex items-center px-4 py-2 text-xs font-display uppercase tracking-wider text-[#CA8A04] border border-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/10 transition-colors cursor-pointer"
            >
              About the Museum
            </button>
          </div>

          {/* Complete 6-Branch Sitemap Navigation */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6">
            {config.navigation.sitemap.map((branch) => (
              <div key={branch.id} className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate(branch.id)}
                  className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-[#CA8A04] hover:text-[#DAA520] transition-colors cursor-pointer text-left"
                >
                  {branch.label}
                </button>
                <ul className="space-y-1.5">
                  {branch.subSections.map((sub) => (
                    <li key={sub}>
                      <button
                        type="button"
                        onClick={() => onNavigate(branch.id, sub)}
                        className="text-xs text-[#BFA98A] hover:text-[#F5E6D3] transition-colors cursor-pointer text-left"
                      >
                        {sub}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#BFA98A]">
          <p>
            © {new Date().getFullYear()} {config.brand.copyright}
          </p>
          <p className="font-mono-tabular">
            Est. {config.brand.foundedYear} · {config.brand.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
