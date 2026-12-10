import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Flame } from 'lucide-react';
import {
  FIRE_RESPONSE_STEPS,
  EXTINGUISHER_TYPES,
  PASS_STEPS,
} from '../data/safetyData';

export const FireProtocolSection: React.FC = () => {
  const [selectedExtId, setSelectedExtId] = useState<string>(EXTINGUISHER_TYPES[0].id);
  const [activePassIndex, setActivePassIndex] = useState<number>(0);
  const [extImgError, setExtImgError] = useState<boolean>(false);

  const selectedExt =
    EXTINGUISHER_TYPES.find((item) => item.id === selectedExtId) ?? EXTINGUISHER_TYPES[0];
  const activePass = PASS_STEPS[activePassIndex] ?? PASS_STEPS[0];

  return (
    <div className="bg-slate-50">
      {/* Section 1: 4-Step Immediate Fire Response */}
      <section id="fire-protocol" className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-red-700">
            البروتوكول المعتمد · الاستجابة الفورية عند نشوب حريق
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl text-balance">
            ماذا نفعل في الدقائق الأولى عند اكتشاف حريق في المدرسة؟
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            الدقائق الثلاث الأولى هي الحاسمة للسيطرة على الموقف وحماية الطالبات. تتبع الكوادر التعليمية والطالبات هذه الخطوات الأربع بالترتيب.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FIRE_RESPONSE_STEPS.map((step) => (
            <article
              key={step.stepNumber}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <span className="font-mono text-xl font-semibold text-red-700 tabular-nums">
                    {step.stepNumber}
                  </span>
                  <span className="text-xs text-slate-500">{step.subtitle}</span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
              <p className="mt-5 border-t border-slate-100 pt-3.5 text-xs font-semibold text-slate-800">
                الإجراء الأساسي: <span className="font-normal text-slate-600">{step.keyAction}</span>
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Interactive Fire Extinguishers & PASS Guide */}
      <section
        id="extinguishers"
        className="border-t border-slate-200 bg-white"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-red-700">
                دليل المكافحة الأولية · اختيار الطفاية المناسبة
              </p>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl text-balance">
                أنواع طفايات الحريق وطريقة تشغيلها الصحيحة (PASS)
              </h2>
            </div>
            <p className="text-sm text-slate-600">
              اختاري نوع الطفاية لمعرفة استخدامها الصحيح وموانع استعمالها داخل المدرسة.
            </p>
          </div>

          {/* Interactive Extinguisher Selector */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="أنواع طفايات الحريق"
                className="grid grid-cols-2 gap-2 rounded-xl border border-slate-200 bg-slate-100 p-1.5 sm:grid-cols-4"
              >
                {EXTINGUISHER_TYPES.map((ext) => {
                  const isActive = ext.id === selectedExt.id;
                  return (
                    <button
                      key={ext.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedExtId(ext.id)}
                      className={`rounded-lg px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${
                        isActive
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {ext.name.replace('طفاية ', '')}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <span
                        className="inline-block h-2.5 w-2.5 rounded-sm"
                        style={{ backgroundColor: selectedExt.accentHex }}
                        aria-hidden="true"
                      />
                      <span>{selectedExt.bandColorName}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono font-semibold text-slate-700">
                        {selectedExt.code}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900">
                      {selectedExt.name}
                    </h3>
                  </div>
                  <div className="text-left">
                    <p className="text-xs text-slate-500">التوزيع في المدرسة</p>
                    <p className="text-xs font-semibold text-slate-800">
                      {selectedExt.schoolPlacement}
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="flex items-center gap-1.5 text-sm font-bold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>تُستخدم لإطفاء:</span>
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {selectedExt.suitableFor.map((item) => (
                        <li key={item} className="leading-relaxed">
                          • {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 text-sm font-bold text-red-800">
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>تحذير وموانع الاستخدام:</span>
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      {selectedExt.avoidFor}
                    </p>
                    <p className="mt-4 text-xs leading-relaxed text-slate-500">
                      ملاحظة فنية: {selectedExt.note}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: PASS Interactive Walkthrough + Architectural Photo */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                {!extImgError ? (
                  <img
                    src="/src/assets/images/fire_extinguisher_guide_1796869081371.jpg"
                    alt="طفاية حريق يدوية وجرس إنذار مثبتان على جدار مدرسي"
                    referrerPolicy="no-referrer"
                    onError={() => setExtImgError(true)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] flex-col items-center justify-center bg-slate-100 p-6 text-center">
                    <Flame className="h-10 w-10 text-red-700" aria-hidden="true" />
                    <p className="mt-2 font-display text-base font-bold text-slate-900">
                      قاعدة استخدام الطفاية (PASS)
                    </p>
                  </div>
                )}

                <div className="border-t border-slate-200 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-slate-900">
                      خطوات التشغيل اليدوي (PASS)
                    </h3>
                    <span className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                      {activePassIndex + 1} / {PASS_STEPS.length}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-4 gap-1.5">
                    {PASS_STEPS.map((step, idx) => (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActivePassIndex(idx)}
                        className={`rounded-md py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${
                          idx === activePassIndex
                            ? 'bg-red-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {step.order}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4">
                    <h4 className="font-display text-sm font-bold text-slate-900">
                      {activePass.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {activePass.detail}
                    </p>
                    <p className="mt-3 text-xs font-medium text-emerald-800">
                      تنبيه السلامة: {activePass.safetyTip}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
