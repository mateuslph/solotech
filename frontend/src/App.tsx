import { useState } from 'react';
import { Toaster } from 'sonner';
import { Header, type ActiveTab } from './shared/components/Header';
import { CulturesPage } from './features/cultures/CulturesPage';
import { SoilAnalysesPage } from './features/soil-analysis/SoilAnalysesPage';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('CULTURAS');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Toaster position="top-right" richColors closeButton />

      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="max-w-6xl mx-auto px-6 py-8">
        {activeTab === 'CULTURAS' ? <CulturesPage /> : <SoilAnalysesPage />}
      </main>
    </div>
  );
}

export default App;