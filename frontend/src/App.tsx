import { useState } from 'react';
import { Toaster } from 'sonner';
import { ErrorBoundary } from './shared/components/ErrorBoundary';
import { Header, type ActiveTab } from './shared/components/Header';
import { CulturesPage } from './features/cultures/CulturesPage';
import { SoilAnalysesPage } from './features/soil-analysis/SoilAnalysesPage';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('CULTURAS');

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Toaster position="top-right" richColors closeButton />

      <div className="print:hidden">
        <Header activeTab={activeTab} onTabChange={setActiveTab} />
      </div>
      
      <main className="max-w-6xl mx-auto px-6 py-8 print:p-0 print:max-w-none">
        <ErrorBoundary key={activeTab}>
          {activeTab === 'CULTURAS' ? <CulturesPage /> : <SoilAnalysesPage />}
        </ErrorBoundary>
      </main>
    </div>
  );
}

export default App;