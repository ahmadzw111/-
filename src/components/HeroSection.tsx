import React, { useState } from 'react';
import { ShieldCheck, ArrowDownLeft, Flame, PhoneCall } from 'lucide-react';
import { SUPERVISOR_INFO, EMERGENCY_CONTACTS } from '../data/safetyData';

interface HeroSectionProps {
  onOpenEmergencyModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEmergencyModal }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
        {/* Supervisor Credit Line — plain unboxed editorial metadata */}
        <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600">
          <span className="font-semibold text-red-700">{SUPERVISOR_INFO.role}</span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span className="font-display font-bold text-slate-900 text-base">
            {SUPERVISOR_INFO.name}
          </span>
          <span aria-hidden="true" className="text-slate-300">·</span>
          <span>الدليل المدرسي للوقاية والاستجابة للطوارئ</span>
        </div>

        {/* Balanced 2-Column Split with items-stretch */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <h1 className="font-display text-3xl font-extrabold leading-[1.25] text-slate-900 sm:text-4xl lg:text-[2.65rem] text-balance">
                بيئة مدرسية آمنة تبدأ بالوعي والاستعداد المسبق لكل طارئ
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {SUPERVISOR_INFO.mission} يقدّم هذا الدليل خطوات عملية واضحة للتصرف السليم عند نشوب حريق، أو حدوث التماس كهربائي، أو أي حالة طارئة داخل المدرسة.
              </p>

              {/* Editorial attribution note without thick left border */}
              <div className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-start gap-3.5">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      إشراف ومتابعة: {SUPERVISOR_INFO.role} {SUPERVISOR_INFO.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      سلامة الطالبات ومنسوبات المدرسة مسؤولية مشتركة؛ معرفة مسار الإخلاء وموقع طفاية الحريق في الثواني الأولى تصنع الفارق وتمنع الذعر.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#evacuation-sim"
                className="inline-flex items-center gap-2 rounded-lg bg-red-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-800 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 focus-visible:ring-offset-2"
              >
                <Flame className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>تجربة محاكي الإخلاء والحريق</span>
              </a>

              <a
                href="#fire-protocol"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                <span>خطوات التصرف عند الحريق</span>
                <ArrowDownLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Media Column — equal height on desktop */}
          <div className="lg:col-span-6">
            <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_school_safety_1796869081235.jpg"
                  alt="ممر مدرسي منظم ومجهز بلوحة مخرج طوارئ مضيئة وخزانة طفايات حريق"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="aspect-video w-full object-cover lg:h-full lg:min-h-[360px]"
                />
              ) : (
                <div className="flex min-h-[300px] flex-1 flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <ShieldCheck className="h-12 w-12 text-emerald-700" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-bold text-slate-900">
                    جاهزية الممرات ومخارج الطوارئ
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    خلو المسارات ووضوح اللوحات الإرشادية ركيزة أساسية للإخلاء الآمن
                  </p>
                </div>
              )}
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-500">
                شكل 1 — ممر مدرسي نموذجي يظهر وضوح إشارة مخرج الطوارئ وتمركز صندوق الإطفاء.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Operational Emergency Strip below hero split */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50 sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:divide-x-reverse lg:grid-cols-4">
          {EMERGENCY_CONTACTS.slice(0, 3).map((contact) => (
            <div key={contact.id} className="flex items-center justify-between gap-4 p-5">
              <div>
                <p className="text-xs font-medium text-slate-500">{contact.priorityLabel}</p>
                <p className="mt-1 font-display text-base font-bold text-slate-900">
                  {contact.title}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">{contact.role}</p>
              </div>
              <a
                href={`tel:${contact.number}`}
                dir="ltr"
                className="font-mono text-2xl font-semibold text-red-700 tabular-nums transition-colors hover:text-red-800 whitespace-nowrap shrink-0"
              >
                {contact.number}
              </a>
            </div>
          ))}

          <div className="flex items-center justify-between gap-4 p-5">
            <div>
              <p className="text-xs font-medium text-emerald-700">المعيار الزمني</p>
              <p className="mt-1 font-display text-base font-bold text-slate-900">
                زمن الإخلاء المستهدف
              </p>
              <p className="mt-0.5 text-xs text-slate-600">إلى نقطة التجمع الآمنة</p>
            </div>
            <button
              type="button"
              onClick={onOpenEmergencyModal}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <PhoneCall className="h-3.5 w-3.5 text-red-700" aria-hidden="true" />
              <span className="font-mono tabular-nums">&lt; 3 د</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
