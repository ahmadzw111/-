import React, { useState } from 'react';
import { CheckSquare, Square, RotateCcw, ShieldCheck, XCircle, CheckCircle2 } from 'lucide-react';
import { OTHER_HAZARDS, DAILY_CHECKLIST, SUPERVISOR_INFO } from '../data/safetyData';

export const OtherHazardsSection: React.FC = () => {
  const [selectedHazardId, setSelectedHazardId] = useState<string>(OTHER_HAZARDS[0].id);
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    'chk-exits': true,
    'chk-alarm': true,
  });

  const activeHazard =
    OTHER_HAZARDS.find((h) => h.id === selectedHazardId) ?? OTHER_HAZARDS[0];

  const completedCount = DAILY_CHECKLIST.filter((item) => checkedIds[item.id]).length;
  const readinessPercent = Math.round((completedCount / DAILY_CHECKLIST.length) * 100);

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const resetChecklist = () => {
    setCheckedIds({});
  };

  const markAllReady = () => {
    const all: Record<string, boolean> = {};
    DAILY_CHECKLIST.forEach((item) => {
      all[item.id] = true;
    });
    setCheckedIds(all);
  };

  return (
    <section id="other-hazards" className="border-t border-slate-200 bg-white py-14 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-red-700">
            السلامة الشاملة · التعامل مع المخاطر المشابهة والحالات الطارئة
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl text-balance">
            طوارئ مدرسية أخرى والفحص اليومي للوقاية
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            لا تقتصر إجراءات السلامة على الحرائق فقط؛ بل تشمل الالتماس الكهربائي، تسرب الغاز، منع التدافع، والتقلبات الجوية.
          </p>
        </div>

        {/* Hazard Tabs */}
        <div
          role="tablist"
          aria-label="أنواع الطوارئ المدرسية"
          className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4"
        >
          {OTHER_HAZARDS.map((hazard) => {
            const isActive = hazard.id === activeHazard.id;
            return (
              <button
                key={hazard.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedHazardId(hazard.id)}
                className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {hazard.label}
              </button>
            );
          })}
        </div>

        {/* Asymmetric 2-Column Layout: Active Hazard Playbook + Supervisor Daily Checklist */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Hazard Playbook */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:col-span-7">
            <p className="text-xs font-medium text-slate-500">{activeHazard.category}</p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 sm:text-2xl">
              {activeHazard.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              {activeHazard.summary}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>التصرف الصحيح الفوري</span>
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {activeHazard.immediateActions.map((act) => (
                    <li key={act}>• {act}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-red-800">
                  <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>أخطاء يجب تجنبها</span>
                </h4>
                <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                  {activeHazard.prohibitedActions.map((ban) => (
                    <li key={ban}>• {ban}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-4">
              <p className="text-xs font-bold text-slate-900">
                توصية {SUPERVISOR_INFO.role}:
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {activeHazard.supervisorNote}
              </p>
            </div>
          </div>

          {/* Interactive Daily Safety Inspection Checklist */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs text-slate-500">جولة التفقد الوقائي</p>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  قائمة الفحص اليومي للسلامة
                </h3>
              </div>
              <div className="text-left">
                <span className="font-mono text-xl font-bold text-emerald-700 tabular-nums">
                  {readinessPercent}%
                </span>
                <p className="text-xs text-slate-500">
                  {completedCount} من {DAILY_CHECKLIST.length}
                </p>
              </div>
            </div>

            {/* Clean Progress Bar */}
            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-emerald-700 transition-transform duration-200 origin-right"
                style={{ width: `${readinessPercent}%` }}
              />
            </div>

            <div className="mt-4 divide-y divide-slate-100">
              {DAILY_CHECKLIST.map((check) => {
                const isChecked = Boolean(checkedIds[check.id]);
                return (
                  <button
                    key={check.id}
                    type="button"
                    onClick={() => toggleCheck(check.id)}
                    className="flex w-full items-start gap-3 py-3 text-right transition-colors hover:bg-slate-50 rounded-md px-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                  >
                    {isChecked ? (
                      <CheckSquare
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <Square
                        className="mt-0.5 h-5 w-5 shrink-0 text-slate-400"
                        aria-hidden="true"
                      />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                        <span className="font-semibold text-slate-800">{check.area}</span>
                        <span>{check.frequency}</span>
                      </div>
                      <p
                        className={`mt-1 text-xs leading-relaxed ${
                          isChecked ? 'text-slate-500 line-through' : 'text-slate-700'
                        }`}
                      >
                        {check.item}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={markAllReady}
                className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>اعتماد جميع البنود</span>
              </button>
              <button
                type="button"
                onClick={resetChecklist}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>تصفير القائمة</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
