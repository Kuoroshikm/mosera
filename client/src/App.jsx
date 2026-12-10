import { useEffect, useState } from 'react';
import appConfig from '../../appconfig.js';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomeView from './components/HomeView.jsx';
import AboutView from './components/AboutView.jsx';
import ExhibitionsView from './components/ExhibitionsView.jsx';
import CollectionsView from './components/CollectionsView.jsx';
import ArtistView from './components/ArtistView.jsx';
import VisitView from './components/VisitView.jsx';
import ContactView from './components/ContactView.jsx';
import AboutDialog from './components/AboutDialog.jsx';
import ArtworkDetailModal from './components/ArtworkDetailModal.jsx';

export default function App() {
  const [config, setConfig] = useState(appConfig);
  const [catalog, setCatalog] = useState({
    featuredExhibitions: appConfig.featuredExhibitions,
    upcomingEvents: appConfig.upcomingEvents,
    collections: appConfig.collections,
    artists: appConfig.artists,
  });

  const [activeView, setActiveView] = useState('home');
  const [collectionFilter, setCollectionFilter] = useState('All');
  const [exhibitionFilter, setExhibitionFilter] = useState('all');
  const [selectedArtistId, setSelectedArtistId] = useState(appConfig.artists[0]?.id);
  const [aboutDialogOpen, setAboutDialogOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    let active = true;
    async function hydrateFromExpress() {
      try {
        const [configRes, catalogRes] = await Promise.all([
          fetch(appConfig.api.endpoints.config),
          fetch(appConfig.api.endpoints.catalog),
        ]);
        if (!active) return;
        if (configRes.ok) {
          const remoteConfig = await configRes.json();
          setConfig((prev) => ({ ...prev, ...remoteConfig }));
        }
        if (catalogRes.ok) {
          const remoteCatalog = await catalogRes.json();
          setCatalog(remoteCatalog);
        }
      } catch {
        // Fallback smoothly to bundled appConfig
      }
    }
    hydrateFromExpress();
    return () => {
      active = false;
    };
  }, []);

  const handleNavigate = (viewId, subSectionLabel) => {
    setActiveView(viewId);

    if (viewId === 'collections' && subSectionLabel) {
      setCollectionFilter(subSectionLabel);
    } else if (viewId === 'collections') {
      setCollectionFilter('All');
    }

    if (viewId === 'exhibitions' && subSectionLabel) {
      const normalized = subSectionLabel.toLowerCase();
      if (normalized.includes('current')) setExhibitionFilter('current');
      else if (normalized.includes('upcoming')) setExhibitionFilter('upcoming');
      else if (normalized.includes('past')) setExhibitionFilter('past');
      else setExhibitionFilter('all');
    } else if (viewId === 'exhibitions') {
      setExhibitionFilter('all');
    }

    if (subSectionLabel) {
      const slug = subSectionLabel.toLowerCase().replace(/\s+/g, '-');
      window.setTimeout(() => {
        const el = document.getElementById(slug);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToArtist = (artistId) => {
    if (artistId) {
      setSelectedArtistId(artistId);
    }
    handleNavigate('artists');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1A0F0A] text-[#F5E6D3]">
      <Header config={config} activeView={activeView} onNavigate={handleNavigate} />

      <main className="flex-1">
        {activeView === 'home' ? (
          <HomeView
            config={config}
            catalog={catalog}
            onNavigate={handleNavigate}
            onOpenAboutDialog={() => setAboutDialogOpen(true)}
            onSelectArtwork={setSelectedArtwork}
          />
        ) : null}

        {activeView === 'about' ? (
          <AboutView
            config={config}
            onOpenAboutDialog={() => setAboutDialogOpen(true)}
            onNavigate={handleNavigate}
          />
        ) : null}

        {activeView === 'exhibitions' ? (
          <ExhibitionsView
            config={config}
            catalog={catalog}
            initialFilter={exhibitionFilter}
            onSelectArtwork={setSelectedArtwork}
            onNavigate={handleNavigate}
          />
        ) : null}

        {activeView === 'collections' ? (
          <CollectionsView
            config={config}
            catalog={catalog}
            initialCategory={collectionFilter}
            onSelectArtwork={setSelectedArtwork}
          />
        ) : null}

        {activeView === 'artists' ? (
          <ArtistView
            config={config}
            catalog={catalog}
            initialArtistId={selectedArtistId}
            onSelectArtwork={setSelectedArtwork}
          />
        ) : null}

        {activeView === 'visit' ? <VisitView config={config} /> : null}

        {activeView === 'contact' ? <ContactView config={config} /> : null}
      </main>

      <Footer
        config={config}
        onNavigate={handleNavigate}
        onOpenAboutDialog={() => setAboutDialogOpen(true)}
      />

      <AboutDialog
        isOpen={aboutDialogOpen}
        onClose={() => setAboutDialogOpen(false)}
        config={config}
        onNavigate={handleNavigate}
      />

      <ArtworkDetailModal
        artwork={selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
        onNavigateToArtist={handleNavigateToArtist}
        onNavigateToVisit={() => handleNavigate('visit')}
      />
    </div>
  );
}
