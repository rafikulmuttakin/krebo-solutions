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
      <div className="fixed bottom-3 right-3 z-40 sm:bottom-6 sm:right-6">
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat WhatsApp"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-emerald-600 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-xl shadow-emerald-600/30 transition hover:scale-105 hover:bg-emerald-700 sm:px-5 sm:py-3.5 sm:text-sm"
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span className="min-[380px]:hidden">WA</span>
          <span className="hidden min-[380px]:inline">{lang === 'id' ? 'Chat WhatsApp' : 'WhatsApp'}</span>
        </a>
      </div>
    </div>
  );
}

export default App;
