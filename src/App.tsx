import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FireProtocolSection } from './components/FireProtocolSection';
import { EvacuationSimulator } from './components/EvacuationSimulator';
import { OtherHazardsSection } from './components/OtherHazardsSection';
import { InteractiveQuiz } from './components/InteractiveQuiz';
import { EmergencyModal } from './components/EmergencyModal';
import { SUPERVISOR_INFO } from './data/safetyData';

export function App() {
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)} />

      <main>
        <HeroSection onOpenEmergencyModal={() => setIsEmergencyModalOpen(true)} />
        <FireProtocolSection />
        <EvacuationSimulator />
        <OtherHazardsSection />
        <InteractiveQuiz />
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold text-red-700">{SUPERVISOR_INFO.role}</p>
              <h2 className="mt-1 font-display text-xl font-extrabold text-slate-900">
                {SUPERVISOR_INFO.name}
              </h2>
              <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-slate-600">
                بوابة التوعية والإرشاد للوقاية من الحرائق وإدارة الطوارئ والإخلاء الآمن في البيئة المدرسية.
              </p>
            </div>

            <nav aria-label="روابط ذيل الصفحة" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              <a href="#fire-protocol" className="hover:text-slate-900 whitespace-nowrap">
                التعامل مع الحريق
              </a>
              <a href="#extinguishers" className="hover:text-slate-900 whitespace-nowrap">
                طفايات الحريق
              </a>
              <a href="#evacuation-sim" className="hover:text-slate-900 whitespace-nowrap">
                محاكي الإخلاء
              </a>
              <a href="#other-hazards" className="hover:text-slate-900 whitespace-nowrap">
                طوارئ أخرى
              </a>
              <a href="#readiness-quiz" className="hover:text-slate-900 whitespace-nowrap">
                اختبر جاهزيتك
              </a>
            </nav>
          </div>

          {/* Requested Footer Credit: Ahmad Ali Al-Zuwayd & Phone Number */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 text-sm text-slate-600 sm:flex-row sm:items-center">
            <p className="font-medium text-slate-800">
              إعداد وتصميم الموقع:{' '}
              <span className="font-display font-bold text-slate-900">
                {SUPERVISOR_INFO.developerCredit}
              </span>
            </p>

            <a
              href={`tel:${SUPERVISOR_INFO.developerPhone}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 font-mono text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 tabular-nums whitespace-nowrap"
            >
              <Phone className="h-4 w-4 text-red-700" aria-hidden="true" />
              <span dir="ltr">{SUPERVISOR_INFO.developerPhone}</span>
            </a>
          </div>
        </div>
      </footer>

      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
      />
    </div>
  );
}

export default App;
