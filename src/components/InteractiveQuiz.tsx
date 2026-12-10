import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, ArrowLeft, XCircle } from 'lucide-react';
import { SAFETY_QUIZ_QUESTIONS, SUPERVISOR_INFO } from '../data/safetyData';

export const InteractiveQuiz: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentQuestion = SAFETY_QUIZ_QUESTIONS[currentIndex];
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;
    setSelectedOption(index);
    if (index === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < SAFETY_QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <section
      id="readiness-quiz"
      className="border-t border-slate-200 bg-slate-50 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold text-red-700">
            التقييم التفاعلي · مراجعة السلوك الآمن للطالبات والمنسوبات
          </p>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-900 sm:text-3xl text-balance">
            اختبري جاهزيتك للتعامل مع الطوارئ المدرسية
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            خمسة مواقف واقعية من البيئة المدرسية للتحقق من إتقان خطوات الإخلاء والتعامل مع الحرائق.
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
          {!isFinished ? (
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4 text-xs text-slate-500">
                <span>{currentQuestion.scenarioContext}</span>
                <span className="font-mono font-semibold text-slate-800 tabular-nums">
                  السؤال {currentIndex + 1} / {SAFETY_QUIZ_QUESTIONS.length}
                </span>
              </div>

              <h3 className="mt-5 font-display text-lg font-bold leading-snug text-slate-900 sm:text-xl">
                {currentQuestion.question}
              </h3>

              <div className="mt-5 space-y-2.5">
                {currentQuestion.options.map((option, idx) => {
                  const isThisSelected = selectedOption === idx;
                  const isThisCorrect = idx === currentQuestion.correctIndex;

                  let btnStyle =
                    'border-slate-200 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-300';
                  if (isAnswered) {
                    if (isThisCorrect) {
                      btnStyle = 'border-emerald-700 bg-emerald-50 text-emerald-950 font-semibold';
                    } else if (isThisSelected) {
                      btnStyle = 'border-red-700 bg-red-50 text-red-950';
                    } else {
                      btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg border p-4 text-right text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700 ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnStyle}`}
                    >
                      <span className="leading-relaxed">{option}</span>
                      {isAnswered && isThisCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
                      )}
                      {isAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="h-5 w-5 shrink-0 text-red-700" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
                  <div>
                    <p
                      className={`text-sm font-bold ${
                        isCorrect ? 'text-emerald-800' : 'text-red-800'
                      }`}
                    >
                      {isCorrect ? 'إجابة صحيحة — تصرف آمن وسليم' : 'إجابة غير دقيقة — راجعي القاعدة الآمنة'}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
                  >
                    <span>
                      {currentIndex + 1 < SAFETY_QUIZ_QUESTIONS.length
                        ? 'السؤال التالي'
                        : 'عرض النتيجة'}
                    </span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="py-4 text-center">
              <p className="font-mono text-4xl font-bold text-slate-900 tabular-nums">
                {score} / {SAFETY_QUIZ_QUESTIONS.length}
              </p>
              <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                {score === SAFETY_QUIZ_QUESTIONS.length
                  ? 'جاهزية ممتازة — إلمام كامل بإجراءات السلامة'
                  : score >= 3
                  ? 'جاهزية جيدة — مع أهمية مراجعة الملاحظات الوقائية'
                  : 'يُنصح بمراجعة دليل التعامل مع الحريق ومحاكاة الإخلاء'}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                بإشراف {SUPERVISOR_INFO.role} {SUPERVISOR_INFO.name}، نؤكد على تكرار التدريب العملي لضمان الاستجابة الهادئة والآمنة في جميع الأوقات.
              </p>
              <button
                type="button"
                onClick={handleRestart}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-red-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-700"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>إعادة الاختبار</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
