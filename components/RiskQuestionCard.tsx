"use client";

import { CategoryBadge } from "./CategoryBadge";

type AnswerOption = {
  id: string;
  label: string;
  description?: string;
  value: number;
};

export type RiskQuestion = {
  id: string;
  category: string;
  text: string;
  info?: string;
  options: AnswerOption[];
};

type RiskQuestionCardProps = {
  question: RiskQuestion;
  selectedOptionId?: string;
  onChange: (optionId: string) => void;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
  onSubmit: () => void;
  error?: string;
};

export function RiskQuestionCard({
  question,
  selectedOptionId,
  onChange,
  onPrev,
  onNext,
  isFirst,
  isLast,
  onSubmit,
  error
}: RiskQuestionCardProps) {
  return (
    <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-soft sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <CategoryBadge label={question.category} />
          <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
            {question.text}
          </h2>
        </div>
        {question.info && (
          <button
            type="button"
            className="rounded-full border border-slate-200 px-2 py-1 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-burgundy hover:text-burgundy"
            title={question.info}
            aria-label="More information"
          >
            i
          </button>
        )}
      </div>

      <div className="mt-4 space-y-2">
        {question.options.map((option) => {
          const checked = selectedOptionId === option.id;
          return (
            <label
              key={option.id}
              className={`flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-2 text-sm transition ${
                checked
                  ? "border-burgundy bg-burgundy/5"
                  : "border-slate-200 hover:border-burgundy/70 hover:bg-slate-50"
              }`}
            >
              <input
                type="radio"
                name={question.id}
                className="mt-1 h-4 w-4 border-slate-300 text-burgundy focus:ring-burgundy"
                checked={checked}
                onChange={() => onChange(option.id)}
              />
              <span>
                <span className="font-medium text-slate-900">
                  {option.label}
                </span>
                {option.description && (
                  <p className="mt-0.5 text-xs text-slate-600">
                    {option.description}
                  </p>
                )}
              </span>
            </label>
          );
        })}
      </div>

      {error && (
        <p className="mt-3 text-xs text-red-600">
          {error}
        </p>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className={`inline-flex items-center rounded-full border px-4 py-2 text-xs font-semibold transition sm:text-sm ${
            isFirst
              ? "cursor-not-allowed border-slate-100 text-slate-300"
              : "border-slate-200 text-slate-700 hover:border-burgundy hover:text-burgundy"
          }`}
        >
          Previous
        </button>
        <div className="flex justify-end">
          <button
            type="button"
            onClick={isLast ? onSubmit : onNext}
            className="inline-flex items-center rounded-full bg-burgundy px-5 py-2 text-xs font-semibold text-white shadow-soft transition hover:bg-burgundy/90 sm:text-sm"
          >
            {isLast ? "Submit Assessment" : "Next"}
          </button>
        </div>
      </div>
    </section>
  );
}

