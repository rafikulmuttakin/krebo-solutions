import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioSection } from './components/PortfolioSection';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { ServicesAndEstimator } from './components/ServicesAndEstimator';
import { SolutionsPlayground } from './components/SolutionsPlayground';
import { WorkflowFaqContact } from './components/WorkflowFaqContact';
import { buildWhatsAppUrl } from './config/site';
import { DomainId, HeroGoalOption, Lang, PortfolioProject } from './types';

export function App() {
  const [lang, setLang] = useState<Lang>('id');
  const [darkMode, setDarkMode] = useState(false);
  const [activeDemoTab, setActiveDemoTab] = useState<HeroGoalOption['demoTab']>('website');
  const [selectedModules, setSelectedModules] = useState<DomainId[]>([]);
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' });
    });
  }, []);

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (!hash) return;
    const target = document.getElementById(hash);
    if (target) {
      requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
    }
  }, []);

  const handleJumpToDemo = (tab: HeroGoalOption['demoTab']) => {
    setActiveDemoTab(tab);
    document.getElementById('demos')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleModule = (id: DomainId) => {
    setSelectedModules((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'id' ? 'en' : 'id'))}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((d) => !d)}
        selectedCount={selectedModules.length}
      />

      <main>
        <Hero lang={lang} onJumpToDemo={handleJumpToDemo} />
        <SolutionsPlayground
          lang={lang}
          activeTab={activeDemoTab}
          onChangeTab={setActiveDemoTab}
        />
        <ServicesAndEstimator
          lang={lang}
          selectedModules={selectedModules}
          onToggleModule={toggleModule}
          onClearModules={() => setSelectedModules([])}
        />
        <PortfolioSection lang={lang} onSelectProject={setActiveProject} />
        <WorkflowFaqContact lang={lang} />
      </main>

      <ProjectDemoModal
        project={activeProject}
        lang={lang}
        onClose={() => setActiveProject(null)}
      />

      {/* Responsive Floating WhatsApp CTA */}
      <div className="fixed bottom-3 right-3 z-40 sm:bottom-5 sm:right-5">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp"
          className="btn-maroon inline-flex min-h-[42px] items-center gap-2 rounded-full px-3.5 py-2 text-xs font-extrabold sm:px-4 sm:py-2.5 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
          <span className="min-[380px]:hidden">WA</span>
          <span className="hidden min-[380px]:inline">{lang === 'id' ? 'Chat WhatsApp' : 'WhatsApp'}</span>
        </a>
      </div>
    </div>
  );
}

export default App;
