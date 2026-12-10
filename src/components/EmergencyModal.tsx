import React, { useEffect } from 'react';
import { PhoneCall, X } from 'lucide-react';
import { EMERGENCY_CONTACTS, SUPERVISOR_INFO } from '../data/safetyData';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <p className="text-xs font-semibold text-red-700">
              نداء استجابة فوري · المملكة العربية السعودية
            </p>
            <h2
              id="emergency-modal-title"
              className="mt-1 font-display text-xl font-bold text-slate-900"
            >
              أرقام الطوارئ المعتمدة للمدرسة
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة أرقام الطوارئ"
            className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 divide-y divide-slate-100">
          {EMERGENCY_CONTACTS.map((contact) => (
            <div key={contact.id} className="flex items-center justify-between gap-4 py-3.5">
              <div>
                <p className="text-xs text-slate-500">{contact.priorityLabel}</p>
                <p className="font-display text-base font-bold text-slate-900">{contact.title}</p>
                <p className="text-xs text-slate-600">{contact.role}</p>
              </div>
              <a
                href={`tel:${contact.number}`}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 font-mono text-lg font-bold text-red-700 hover:bg-red-100 tabular-nums whitespace-nowrap shrink-0"
              >
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span dir="ltr">{contact.number}</span>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-600">
          <p className="font-bold text-slate-900">
            تنبيه عند البلاغ ({SUPERVISOR_INFO.role}: {SUPERVISOR_INFO.name}):
          </p>
          <p className="mt-1">
            يُرجى تحديد اسم المدرسة، الحي، نوع الحادث (حريق / التماس / إصابة)، وما إذا كان هناك احتجاز أو إصابات لتسريع وصول الفرق المختصة.
          </p>
        </div>
      </div>
    </div>
  );
};
