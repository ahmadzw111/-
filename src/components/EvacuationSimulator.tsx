import React, { useEffect, useState } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  AlertOctagon,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { SUPERVISOR_INFO } from '../data/safetyData';

type ScenarioId = 'drill' | 'lab_fire' | 'canteen_electric';

interface ScenarioConfig {
  id: ScenarioId;
  label: string;
  hazardTitle: string;
  statusLabel: string;
  hazardZone: 'none' | 'lab' | 'canteen';
  blockedExit: 'none' | 'west' | 'east';
  recommendedRouteText: string;
  supervisorDirective: string;
}

const SCENARIOS: ScenarioConfig[] = [
  {
    id: 'drill',
    label: 'تدريب إخلاء دوري',
    hazardTitle: 'وضع التدريب الفرضي المنتظم',
    statusLabel: 'كلا المخرجين سالكان',
    hazardZone: 'none',
    blockedExit: 'none',
    recommendedRouteText: 'تتجه الفصول الشرقية عبر مخرج (1) والفصول الغربية والمختبر عبر مخرج (2) نحو نقطة التجمع.',
    supervisorDirective:
      'الهدوء التام وترك الحقائب المدرسية داخل الفصل هو العامل الأهم لإنهاء الإخلاء في أقل من دقيقتين.',
  },
  {
    id: 'lab_fire',
    label: 'حريق في مختبر العلوم',
    hazardTitle: 'بلاغ حريق وتصاعد دخان في مختبر العلوم',
    statusLabel: 'إغلاق المخرج الغربي (2) · التحويل للشرقي (1)',
    hazardZone: 'lab',
    blockedExit: 'west',
    recommendedRouteText: 'المخرج الغربي مغلق بسبب الدخان؛ يتم تحويل جميع الطالبات عبر الممر الآمن إلى مخرج الطوارئ الشرقي (1).',
    supervisorDirective:
      'تُفصل قواطع الكهرباء ومحابس الغاز عن المختبر فوراً، وتُغلق أبواب المختبر دون قفلها لمنع انتشار الدخان.',
  },
  {
    id: 'canteen_electric',
    label: 'التماس كهربائي في المقصف',
    hazardTitle: 'التماس كهربائي وشرارة في لوحة المقصف',
    statusLabel: 'إغلاق المخرج الشرقي (1) · التحويل للغربي (2)',
    hazardZone: 'canteen',
    blockedExit: 'east',
    recommendedRouteText: 'المخرج الشرقي قريب من موقع الالتماس؛ يتم إخلاء الجناح بالكامل عبر مخرج الطوارئ الغربي (2) نحو الساحة.',
    supervisorDirective:
      'يُمنع الاقتراب من أرضية المقصف أو استخدام الماء نهائياً، ويُفصل القاطع الرئيسي قبل مباشرة طفاية CO2.',
  },
];

const DRILL_STAGES = [
  {
    stage: 1,
    title: 'إطلاق جرس الإنذار وفصل القواطع',
    detail: 'سماع نغمة الإنذار المتصلة، توقف الدرس فوراً، وفصل التيار عن الجناح المتضرر.',
    targetSeconds: 20,
  },
  {
    stage: 2,
    title: 'اصطفاف الطالبات وترك الحقائب',
    detail: 'وقوف الطالبات في صف منظم بقيادة المعلمة والتأكد من عدم حمل أي أغراض تعيق الحركة.',
    targetSeconds: 45,
  },
  {
    stage: 3,
    title: 'السير عبر الممر نحو المخرج الآمن',
    detail: 'التحرك السريع دون جري أو تدافع مع التزام الجدار والابتعاد عن منطقة الخطر المحددة.',
    targetSeconds: 95,
  },
  {
    stage: 4,
    title: 'الحصر والتحقق في نقطة التجمع (A)',
    detail: 'وصول جميع الفصول للساحة المكشوفة ومطابقة كشف الحضور لدى مشرفة الأمن والسلامة.',
    targetSeconds: 135,
  },
];

function formatSeconds(totalSec: number): string {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const EvacuationSimulator: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<ScenarioId>('lab_fire');
  const [currentStageIndex, setCurrentStageIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(DRILL_STAGES[0].targetSeconds);
  const [courtyardImgError, setCourtyardImgError] = useState<boolean>(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const currentStage = DRILL_STAGES[currentStageIndex] ?? DRILL_STAGES[0];

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setCurrentStageIndex((prev) => {
        if (prev >= DRILL_STAGES.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        const next = prev + 1;
        setElapsedSeconds(DRILL_STAGES[next].targetSeconds);
        return next;
      });
    }, 1800);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSelectScenario = (id: ScenarioId) => {
    setScenarioId(id);
    setIsPlaying(false);
    setCurrentStageIndex(0);
    setElapsedSeconds(DRILL_STAGES[0].targetSeconds);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStageIndex(0);
    setElapsedSeconds(DRILL_STAGES[0].targetSeconds);
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setCurrentStageIndex((prev) => {
      const next = prev < DRILL_STAGES.length - 1 ? prev + 1 : 0;
      setElapsedSeconds(DRILL_STAGES[next].targetSeconds);
      return next;
    });
  };

  const showWestRoute = scenario.blockedExit !== 'west';
  const showEastRoute = scenario.blockedExit !== 'east';
  const isEvacuated = currentStageIndex === DRILL_STAGES.length - 1;

  return (
    <section
      id="evacuation-sim"
      className="border-t border-slate-200 bg-slate-50 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-red-700">
              محاكي خطة الإخلاء · التدريب التفاعلي على المسارات البديلة
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl text-balance">
              خطة الإخلاء المدرسي والتعامل مع إغلاق المخارج
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              اختاري سيناريو الطوارئ وشغّلي المحاكي لمتابعة تغيّر مسار الإخلاء ومراحل التحرك حتى الوصول الآمن إلى نقطة التجمع.
            </p>
          </div>

          {/* Scenario Selector Buttons */}
          <div
            role="group"
            aria-label="اختيار سيناريو المحاكاة"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5"
          >
            {SCENARIOS.map((item) => {
              const active = item.id === scenarioId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-Zone Simulation Sandbox */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left/Main Zone (7 cols): Interactive School Wing Architectural Diagram */}
          <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2">
                {scenario.hazardZone === 'none' ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />
                )}
                <span className="text-sm font-bold text-slate-900">{scenario.hazardTitle}</span>
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-600">
                <span>{scenario.statusLabel}</span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  الزمن: {formatSeconds(elapsedSeconds)}
                </span>
              </div>
            </div>

            {/* Interactive SVG Architectural Floor Plan */}
            <div className="my-5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3">
              <svg
                viewBox="0 0 760 410"
                className="h-auto w-full"
                role="img"
                aria-label="مخطط تفاعلي لمسار الإخلاء المدرسي ومخارج الطوارئ ونقطة التجمع"
              >
                {/* Outer School Wing Frame */}
                <rect
                  x="24"
                  y="20"
                  width="712"
                  height="250"
                  rx="10"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="2"
                />

                {/* Top Classrooms Row */}
                {/* Classroom 1 (East) */}
                <rect
                  x="44"
                  y="38"
                  width="150"
                  height="90"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <text x="119" y="80" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700">
                  فصل (101)
                </text>
                <text x="119" y="102" textAnchor="middle" fill="#64748B" fontSize="11">
                  24 طالبة
                </text>

                {/* Classroom 2 (Center-East) */}
                <rect
                  x="212"
                  y="38"
                  width="150"
                  height="90"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <text x="287" y="80" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700">
                  فصل (102)
                </text>
                <text x="287" y="102" textAnchor="middle" fill="#64748B" fontSize="11">
                  26 طالبة
                </text>

                {/* Classroom 3 (Center-West) */}
                <rect
                  x="380"
                  y="38"
                  width="150"
                  height="90"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <text x="455" y="80" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="700">
                  فصل (103)
                </text>
                <text x="455" y="102" textAnchor="middle" fill="#64748B" fontSize="11">
                  25 طالبة
                </text>

                {/* Science Lab (West) */}
                <rect
                  x="548"
                  y="38"
                  width="168"
                  height="90"
                  rx="6"
                  fill={scenario.hazardZone === 'lab' ? '#FEE2E2' : '#F8FAFC'}
                  stroke={scenario.hazardZone === 'lab' ? '#B91C1C' : '#94A3B8'}
                  strokeWidth={scenario.hazardZone === 'lab' ? '2.5' : '1.5'}
                />
                <text
                  x="632"
                  y="78"
                  textAnchor="middle"
                  fill={scenario.hazardZone === 'lab' ? '#991B1B' : '#0F172A'}
                  fontSize="14"
                  fontWeight="700"
                >
                  مختبر العلوم
                </text>
                <text
                  x="632"
                  y="102"
                  textAnchor="middle"
                  fill={scenario.hazardZone === 'lab' ? '#B91C1C' : '#64748B'}
                  fontSize="11"
                  fontWeight={scenario.hazardZone === 'lab' ? '700' : '400'}
                >
                  {scenario.hazardZone === 'lab' ? 'منطقة خطر · حريق ودخان' : 'طفاية بودرة + رغوة'}
                </text>

                {/* Main Corridor */}
                <rect
                  x="44"
                  y="142"
                  width="672"
                  height="46"
                  rx="4"
                  fill="#F1F5F9"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text x="380" y="170" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="600">
                  الممر الرئيسي للجناح الدراسي (خالٍ من العوائق)
                </text>

                {/* Bottom Row: Canteen (East) & Admin/Clinic (Center) */}
                <rect
                  x="44"
                  y="200"
                  width="210"
                  height="54"
                  rx="6"
                  fill={scenario.hazardZone === 'canteen' ? '#FEE2E2' : '#F8FAFC'}
                  stroke={scenario.hazardZone === 'canteen' ? '#B91C1C' : '#94A3B8'}
                  strokeWidth={scenario.hazardZone === 'canteen' ? '2.5' : '1.5'}
                />
                <text
                  x="149"
                  y="224"
                  textAnchor="middle"
                  fill={scenario.hazardZone === 'canteen' ? '#991B1B' : '#0F172A'}
                  fontSize="13"
                  fontWeight="700"
                >
                  المقصف ولوحة الكهرباء
                </text>
                <text
                  x="149"
                  y="243"
                  textAnchor="middle"
                  fill={scenario.hazardZone === 'canteen' ? '#B91C1C' : '#64748B'}
                  fontSize="11"
                  fontWeight={scenario.hazardZone === 'canteen' ? '700' : '400'}
                >
                  {scenario.hazardZone === 'canteen' ? 'منطقة خطر · التماس كهربائي' : 'محبس غاز + طفاية CO2'}
                </text>

                <rect
                  x="274"
                  y="200"
                  width="212"
                  height="54"
                  rx="6"
                  fill="#F8FAFC"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                />
                <text x="380" y="224" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="700">
                  غرفة الإشراف والعيادة
                </text>
                <text x="380" y="243" textAnchor="middle" fill="#64748B" fontSize="11">
                  حقيبة إسعاف · كشوف الحصر
                </text>

                {/* East Emergency Exit (Exit 1) */}
                <rect
                  x="24"
                  y="270"
                  width="130"
                  height="32"
                  rx="6"
                  fill={showEastRoute ? '#047857' : '#991B1B'}
                />
                <text x="89" y="290" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  {showEastRoute ? 'مخرج طوارئ (1) ✓' : 'مخرج (1) مغلق ✕'}
                </text>

                {/* West Emergency Exit (Exit 2) */}
                <rect
                  x="606"
                  y="270"
                  width="130"
                  height="32"
                  rx="6"
                  fill={showWestRoute ? '#047857' : '#991B1B'}
                />
                <text x="671" y="290" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
                  {showWestRoute ? 'مخرج طوارئ (2) ✓' : 'مخرج (2) مغلق ✕'}
                </text>

                {/* Dynamic Evacuation Paths */}
                {showEastRoute && (
                  <path
                    d="M 287 165 L 89 165 L 89 326"
                    fill="none"
                    stroke="#047857"
                    strokeWidth={currentStageIndex >= 2 ? '4' : '2.5'}
                    strokeDasharray="8 5"
                  />
                )}
                {showWestRoute && (
                  <path
                    d="M 455 165 L 671 165 L 671 326"
                    fill="none"
                    stroke="#047857"
                    strokeWidth={currentStageIndex >= 2 ? '4' : '2.5'}
                    strokeDasharray="8 5"
                  />
                )}
                {/* Reroute path if one exit is blocked */}
                {!showWestRoute && (
                  <path
                    d="M 580 165 L 89 165 L 89 326"
                    fill="none"
                    stroke="#047857"
                    strokeWidth={currentStageIndex >= 2 ? '4' : '2.5'}
                    strokeDasharray="8 5"
                  />
                )}
                {!showEastRoute && (
                  <path
                    d="M 180 165 L 671 165 L 671 326"
                    fill="none"
                    stroke="#047857"
                    strokeWidth={currentStageIndex >= 2 ? '4' : '2.5'}
                    strokeDasharray="8 5"
                  />
                )}

                {/* Safe Assembly Point Courtyard */}
                <rect
                  x="160"
                  y="328"
                  width="440"
                  height="64"
                  rx="10"
                  fill={isEvacuated ? '#ECFDF5' : '#F8FAFC'}
                  stroke={isEvacuated ? '#047857' : '#94A3B8'}
                  strokeWidth={isEvacuated ? '2.5' : '1.5'}
                />
                <text
                  x="380"
                  y="356"
                  textAnchor="middle"
                  fill={isEvacuated ? '#065F46' : '#0F172A'}
                  fontSize="15"
                  fontWeight="800"
                >
                  نقطة التجمع الآمنة (A) — الساحة المكشوفة
                </text>
                <text
                  x="380"
                  y="377"
                  textAnchor="middle"
                  fill={isEvacuated ? '#047857' : '#64748B'}
                  fontSize="12"
                >
                  {isEvacuated
                    ? 'تم الإخلاء الكامل وحصر جميع الطالبات بأمان'
                    : 'موقع اصطفاف الفصول بعد الخروج لإجراء الحصر'}
                </text>
              </svg>
            </div>

            <p className="text-sm leading-relaxed text-slate-700">
              <span className="font-bold text-slate-900">توجيه المسار: </span>
              {scenario.recommendedRouteText}
            </p>
          </div>

          {/* Right Zone (5 cols): Playback Control Deck, Stage Progression & Assembly Photo */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs text-slate-500">التحكم في التمرين الفرضي</p>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    مراحل الإخلاء ({currentStage.stage} من {DRILL_STAGES.length})
                  </h3>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-red-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-red-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>إيقاف</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>تشغيل</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleStepForward}
                    aria-label="الانتقال للمرحلة التالية"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    <StepForward className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    aria-label="إعادة ضبط المحاكاة"
                    className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2 text-slate-700 hover:bg-slate-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Stage List */}
              <div className="mt-4 space-y-2.5">
                {DRILL_STAGES.map((stage, index) => {
                  const isCurrent = index === currentStageIndex;
                  const isDone = index < currentStageIndex;
                  return (
                    <button
                      key={stage.stage}
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setCurrentStageIndex(index);
                        setElapsedSeconds(stage.targetSeconds);
                      }}
                      className={`w-full rounded-lg border p-3.5 text-right transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${
                        isCurrent
                          ? 'border-red-700 bg-red-50/50'
                          : isDone
                          ? 'border-emerald-200 bg-emerald-50/40'
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display text-sm font-bold text-slate-900">
                          0{stage.stage}. {stage.title}
                        </span>
                        <span className="font-mono text-xs text-slate-500 tabular-nums">
                          {formatSeconds(stage.targetSeconds)}
                        </span>
                      </div>
                      {isCurrent && (
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                          {stage.detail}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-slate-200 pt-4">
                <p className="text-xs font-bold text-slate-900">
                  توصية {SUPERVISOR_INFO.role} {SUPERVISOR_INFO.name}:
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {scenario.supervisorDirective}
                </p>
              </div>
            </div>

            {/* Assembly Point Photo Reference */}
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {!courtyardImgError ? (
                <img
                  src="/src/assets/images/safe_assembly_courtyard_1796869081490.jpg"
                  alt="ساحة نقطة التجمع الآمنة المكشوفة في المدرسة مع اللوحة الإرشادية الخضراء"
                  referrerPolicy="no-referrer"
                  onError={() => setCourtyardImgError(true)}
                  className="aspect-[16/9] w-full object-cover"
                />
              ) : (
                <div className="flex aspect-[16/9] flex-col items-center justify-center bg-slate-100 p-6 text-center">
                  <AlertOctagon className="h-8 w-8 text-emerald-700" aria-hidden="true" />
                  <p className="mt-2 font-display text-sm font-bold text-slate-900">
                    نقطة التجمع الآمنة (A)
                  </p>
                </div>
              )}
              <figcaption className="border-t border-slate-200 px-4 py-2.5 text-xs text-slate-500">
                نقطة التجمع الخارجية الآمنة — بعيدة عن المباني الزجاجية وخطوط الكهرباء.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};
