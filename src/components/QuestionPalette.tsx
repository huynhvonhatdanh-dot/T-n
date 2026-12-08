import React from 'react';
import type { ActiveMCQQuestion, ActiveTFQuestion, ExamConfig } from '../types/exam';

interface QuestionPaletteProps {
  activeMCQs: ActiveMCQQuestion[];
  activeTFs: ActiveTFQuestion[];
  userMCQAnswers: Record<string, number>;
  userTFAnswers: Record<string, boolean>;
  flaggedQuestions: Set<string>;
  isSubmitted: boolean;
  examConfig: ExamConfig;
  onJumpToQuestion: (uid: string) => void;
}

export const QuestionPalette: React.FC<QuestionPaletteProps> = ({
  activeMCQs,
  activeTFs,
  userMCQAnswers,
  userTFAnswers,
  flaggedQuestions,
  isSubmitted,
  examConfig,
  onJumpToQuestion,
}) => {
  const totalQ = activeMCQs.length + activeTFs.length;
  const doneMCQ = activeMCQs.filter((q) => userMCQAnswers[q.uid] !== undefined).length;
  const doneTF = activeTFs.filter((tf) =>
    tf.statements.every((st) => userTFAnswers[`${tf.uid}_${st.key}`] !== undefined)
  ).length;
  const doneTotal = doneMCQ + doneTF;
  const pct = totalQ > 0 ? Math.round((doneTotal / totalQ) * 100) : 0;

  return (
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-wide text-slate-600 uppercase">
          Bảng điều hướng
        </span>
        <span className="tabular-nums text-xs font-bold text-indigo-800">
          {doneTotal}/{totalQ} câu ({pct}%)
        </span>
      </div>

      <div className="mb-5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-indigo-700 transition-all duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>

      {activeMCQs.length > 0 && (
        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold text-slate-500">
            Trắc nghiệm 4 lựa chọn ({activeMCQs.length} câu)
          </p>
          <div className="grid max-h-[42vh] grid-cols-6 gap-1.5 overflow-y-auto pr-1">
            {activeMCQs.map((q) => {
              const chosen = userMCQAnswers[q.uid];
              const isFlagged = flaggedQuestions.has(q.uid);
              const showFeedback =
                isSubmitted || (examConfig.instantFeedback && chosen !== undefined);

              let style =
                'bg-white text-slate-700 border-slate-300 hover:border-indigo-600';
              if (showFeedback && chosen !== undefined) {
                style =
                  chosen === q.answer
                    ? 'bg-emerald-600 text-white border-emerald-700'
                    : 'bg-rose-600 text-white border-rose-700';
              } else if (isSubmitted && chosen === undefined) {
                style = 'bg-amber-50 text-amber-800 border-amber-400';
              } else if (chosen !== undefined) {
                style = 'bg-indigo-700 text-white border-indigo-800';
              }

              return (
                <button
                  key={q.uid}
                  type="button"
                  onClick={() => onJumpToQuestion(q.uid)}
                  aria-label={`Chuyển tới câu ${q.displayNum}`}
                  className={`relative h-9 rounded-lg border text-xs font-bold tabular-nums transition-colors cursor-pointer ${style}`}
                >
                  {q.displayNum}
                  {isFlagged && (
                    <span
                      aria-label="Đã cắm cờ"
                      className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {activeTFs.length > 0 && (
        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold text-slate-500">
            Đọc tư liệu Đúng / Sai ({activeTFs.length} câu)
          </p>
          <div className="grid grid-cols-2 gap-2">
            {activeTFs.map((tf) => {
              const fullDone = tf.statements.every(
                (st) => userTFAnswers[`${tf.uid}_${st.key}`] !== undefined
              );
              const answeredCount = tf.statements.filter(
                (st) => userTFAnswers[`${tf.uid}_${st.key}`] !== undefined
              ).length;
              const partialDone =
                answeredCount > 0 && answeredCount < tf.statements.length;
              const isFlagged = flaggedQuestions.has(tf.uid);
              const allCorrect = tf.statements.every(
                (st) => userTFAnswers[`${tf.uid}_${st.key}`] === st.answer
              );

              let style =
                'bg-white text-slate-700 border-slate-300 hover:border-indigo-600';
              if (isSubmitted) {
                style = allCorrect
                  ? 'bg-emerald-600 text-white border-emerald-700'
                  : 'bg-rose-600 text-white border-rose-700';
              } else if (fullDone) {
                style = 'bg-indigo-700 text-white border-indigo-800';
              } else if (partialDone) {
                style = 'bg-indigo-50 text-indigo-800 border-indigo-400';
              }

              return (
                <button
                  key={tf.uid}
                  type="button"
                  onClick={() => onJumpToQuestion(tf.uid)}
                  className={`relative h-9 whitespace-nowrap rounded-lg border px-2 text-xs font-bold tabular-nums transition-colors cursor-pointer ${style}`}
                >
                  Câu {tf.displayNum} (Đ/S)
                  {isFlagged && (
                    <span
                      aria-label="Đã cắm cờ"
                      className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3.5 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded border border-slate-300 bg-white" />
          <span>Chưa làm</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded bg-indigo-700" />
          <span>Đã làm</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-block h-3 w-3 rounded-full bg-amber-400" />
          <span>Cắm cờ xem lại</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="inline-block h-3 w-3 rounded bg-emerald-600" />
          <span>Đúng /</span>
          <span className="inline-block h-3 w-3 rounded bg-rose-600" />
          <span>Sai</span>
        </div>
      </div>
    </div>
  );
};
