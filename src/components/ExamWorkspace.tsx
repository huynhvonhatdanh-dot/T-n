import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Clock,
  Flag,
  LayoutGrid,
  RotateCcw,
  X,
} from 'lucide-react';
import type {
  ActiveMCQQuestion,
  ActiveTFQuestion,
  ExamConfig,
  ExamResult,
  ReviewFilter,
} from '../types/exam';
import { QuestionPalette } from './QuestionPalette';

interface ExamWorkspaceProps {
  examConfig: ExamConfig;
  activeMCQs: ActiveMCQQuestion[];
  activeTFs: ActiveTFQuestion[];
  userMCQAnswers: Record<string, number>;
  userTFAnswers: Record<string, boolean>;
  flaggedQuestions: Set<string>;
  isSubmitted: boolean;
  reviewFilter: ReviewFilter;
  examResult: ExamResult | null;
  remainingSec: number;
  elapsedSec: number;
  onSelectMCQ: (uid: string, optIdx: number) => void;
  onSelectTF: (uid: string, key: string, val: boolean) => void;
  onToggleFlag: (uid: string) => void;
  onRequestExit: () => void;
  onRequestSubmit: () => void;
  onChangeReviewFilter: (filter: ReviewFilter) => void;
  onRetryWrong: () => void;
  onRestartExam: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export const ExamWorkspace: React.FC<ExamWorkspaceProps> = ({
  examConfig,
  activeMCQs,
  activeTFs,
  userMCQAnswers,
  userTFAnswers,
  flaggedQuestions,
  isSubmitted,
  reviewFilter,
  examResult,
  remainingSec,
  elapsedSec,
  onSelectMCQ,
  onSelectTF,
  onToggleFlag,
  onRequestExit,
  onRequestSubmit,
  onChangeReviewFilter,
  onRetryWrong,
  onRestartExam,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const totalQ = activeMCQs.length + activeTFs.length;
  const doneMCQ = activeMCQs.filter((q) => userMCQAnswers[q.uid] !== undefined).length;
  const doneTF = activeTFs.filter((tf) =>
    tf.statements.every((st) => userTFAnswers[`${tf.uid}_${st.key}`] !== undefined)
  ).length;
  const doneTotal = doneMCQ + doneTF;

  const displaySec = examConfig.timerType === 'countdown' ? remainingSec : elapsedSec;
  const timerM = String(Math.floor(displaySec / 60)).padStart(2, '0');
  const timerS = String(displaySec % 60).padStart(2, '0');
  const isUrgent =
    !isSubmitted &&
    examConfig.timerType === 'countdown' &&
    remainingSec <= 60 &&
    remainingSec > 0;

  const handleJumpToQuestion = (uid: string) => {
    setMobileDrawerOpen(false);
    if (isSubmitted && reviewFilter === 'wrong') {
      onChangeReviewFilter('all');
    }
    setTimeout(() => {
      const el = document.getElementById(`card-${uid}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const visibleMCQs = activeMCQs.filter((q) => {
    if (!isSubmitted || reviewFilter !== 'wrong') return true;
    return userMCQAnswers[q.uid] !== q.answer;
  });

  const visibleTFs = activeTFs.filter((tf) => {
    if (!isSubmitted || reviewFilter !== 'wrong') return true;
    return tf.statements.some(
      (st) => userTFAnswers[`${tf.uid}_${st.key}`] !== st.answer
    );
  });

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      {/* Compact Sticky Exam Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-3 sm:h-16 sm:px-6 lg:px-8">
          {/* Zone 1: Back + Student Info */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={onRequestExit}
              title="Quay lại màn hình chính"
              aria-label="Quay lại màn hình chính"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900 sm:text-base">
                <span className="truncate">{examConfig.studentName}</span>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="shrink-0 font-semibold text-indigo-800">
                  {examConfig.studentClass}
                </span>
              </div>
              <p className="truncate text-xs text-slate-500">
                {examConfig.modeLabel}
              </p>
            </div>
          </div>

          {/* Zone 2 & 3: Progress + Timer + Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="hidden text-xs font-semibold tabular-nums text-slate-600 md:inline">
              Đã làm: <strong className="text-indigo-800">{doneTotal}/{totalQ}</strong>
            </span>

            <div
              className={`flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-white ${
                isUrgent
                  ? 'urgent-timer border-rose-500 bg-rose-900'
                  : 'border-slate-900 bg-slate-900'
              }`}
            >
              <Clock className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span className="font-mono text-sm font-bold tracking-tight tabular-nums sm:text-base">
                {timerM}:{timerS}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Mở bảng câu hỏi"
              className="flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50 lg:hidden cursor-pointer"
            >
              <LayoutGrid className="h-4 w-4 text-indigo-700" aria-hidden="true" />
              <span className="hidden tabular-nums sm:inline">
                {doneTotal}/{totalQ}
              </span>
            </button>

            {!isSubmitted && (
              <button
                type="button"
                onClick={onRequestSubmit}
                className="flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white transition-colors hover:bg-emerald-700 active:bg-emerald-800 sm:px-5 sm:text-sm cursor-pointer"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Nộp bài</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Result Summary Panel (Shown after submission) */}
      {isSubmitted && examResult && (
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-7">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="flex items-center gap-5">
                  <div className="flex h-22 w-22 shrink-0 flex-col items-center justify-center rounded-2xl bg-indigo-900 text-white sm:h-24 sm:w-24">
                    <span className="text-[11px] font-semibold text-indigo-200">
                      Tổng điểm
                    </span>
                    <span className="font-mono mt-0.5 text-3xl leading-none font-bold tabular-nums sm:text-4xl">
                      {examResult.finalScore.toFixed(2)}
                    </span>
                    <span className="mt-1 text-[11px] text-indigo-200">/ 10 điểm</span>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-emerald-700">
                      {examResult.isAutoTimeout
                        ? 'Hết giờ làm bài · Hệ thống tự động thu bài'
                        : 'Đã hoàn thành bài thi'}
                    </div>
                    <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                      {examConfig.studentName} ({examConfig.studentClass})
                    </h2>
                    <p className="mt-0.5 text-xs text-slate-600 tabular-nums sm:text-sm">
                      Thời gian làm bài:{' '}
                      {String(Math.floor(examResult.elapsedSec / 60)).padStart(2, '0')} phút{' '}
                      {String(examResult.elapsedSec % 60).padStart(2, '0')} giây
                    </p>
                  </div>
                </div>

                {/* 4 Breakdown Metrics */}
                <div className="grid max-w-2xl flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <span className="block text-xs font-medium text-slate-500">
                      Trắc nghiệm MCQ
                    </span>
                    <span className="mt-1 block text-base font-bold tabular-nums text-slate-900 sm:text-lg">
                      {examResult.correctMCQCount}/{examResult.totalMCQCount} câu
                    </span>
                    <span className="block text-xs font-semibold tabular-nums text-indigo-700">
                      {examResult.totalMCQScore.toFixed(2)} điểm
                    </span>
                  </div>

                  <div className="rounded-xl border border-slate-200 bg-white p-3.5">
                    <span className="block text-xs font-medium text-slate-500">
                      Đọc tư liệu Đ/S
                    </span>
                    <span className="mt-1 block text-base font-bold tabular-nums text-slate-900 sm:text-lg">
                      {examResult.totalTFStatements > 0
                        ? `${examResult.totalTFCorrectStatements}/${examResult.totalTFStatements} ý`
                        : 'Không có'}
                    </span>
                    <span className="block text-xs font-semibold tabular-nums text-indigo-700">
                      {examResult.totalTFScore.toFixed(2)} điểm
                    </span>
                  </div>

                  <div className="rounded-xl border border-emerald-200 bg-white p-3.5">
                    <span className="block text-xs font-medium text-emerald-700">
                      Số câu/ý đúng
                    </span>
                    <span className="mt-1 block text-base font-bold tabular-nums text-emerald-700 sm:text-lg">
                      {examResult.totalCorrectItems}
                    </span>
                    <span className="block text-xs text-slate-500">Chính xác</span>
                  </div>

                  <div className="rounded-xl border border-rose-200 bg-white p-3.5">
                    <span className="block text-xs font-medium text-rose-700">
                      Sai / Bỏ trống
                    </span>
                    <span className="mt-1 block text-base font-bold tabular-nums text-rose-700 sm:text-lg">
                      {examResult.totalWrongItems}
                    </span>
                    <span className="block text-xs text-slate-500">Cần ôn lại</span>
                  </div>
                </div>
              </div>

              {/* Action & Filter Toolbar */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onChangeReviewFilter('all')}
                    className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                      reviewFilter === 'all'
                        ? 'bg-indigo-800 text-white'
                        : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    Tất cả câu hỏi
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeReviewFilter('wrong')}
                    className={`whitespace-nowrap rounded-xl px-4 py-2 text-xs font-bold transition-colors sm:text-sm cursor-pointer ${
                      reviewFilter === 'wrong'
                        ? 'bg-rose-600 text-white'
                        : 'border border-rose-200 bg-white text-rose-700 hover:bg-rose-50'
                    }`}
                  >
                    Chỉ xem câu làm sai
                  </button>
                  {examResult.totalWrongItems > 0 && (
                    <button
                      type="button"
                      onClick={onRetryWrong}
                      className="flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-amber-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-amber-700 sm:text-sm cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Làm lại các câu sai</span>
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onRestartExam}
                  className="whitespace-nowrap rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-slate-800 sm:text-sm cursor-pointer"
                >
                  Thi lại đề mới
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Workspace */}
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          {/* Left: Question Stream */}
          <div className="space-y-5 lg:col-span-8">
            {visibleMCQs.map((q) => {
              const chosen = userMCQAnswers[q.uid];
              const isCorrect = chosen === q.answer;
              const showFeedback =
                isSubmitted || (examConfig.instantFeedback && chosen !== undefined);
              const isFlagged = flaggedQuestions.has(q.uid);

              let cardBorder = 'border-slate-200';
              if (showFeedback && chosen !== undefined) {
                cardBorder = isCorrect
                  ? 'border-emerald-400 ring-1 ring-emerald-200'
                  : 'border-rose-400 ring-1 ring-rose-200';
              } else if (isSubmitted && chosen === undefined) {
                cardBorder = 'border-amber-400 ring-1 ring-amber-200';
              } else if (isFlagged) {
                cardBorder = 'border-amber-400';
              }

              return (
                <article
                  key={q.uid}
                  id={`card-${q.uid}`}
                  className={`rounded-2xl border bg-white p-5 transition-colors sm:p-6 ${cardBorder}`}
                >
                  {/* Top Metadata Bar (Zero-Pill clean text) */}
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-slate-900">
                        Câu {q.displayNum}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-medium text-slate-500">
                        {q.section === 'bai5'
                          ? `Bài 5 · Câu gốc ${q.origNum}`
                          : `Bài 6 · Câu gốc ${q.origNum}`}
                      </span>
                      {showFeedback && (
                        <>
                          <span className="text-slate-300" aria-hidden="true">
                            ·
                          </span>
                          {chosen === undefined ? (
                            <span className="font-bold text-amber-700">
                              Chưa trả lời
                            </span>
                          ) : isCorrect ? (
                            <span className="font-bold text-emerald-700">
                              ✓ Chính xác
                            </span>
                          ) : (
                            <span className="font-bold text-rose-700">
                              ✕ Chưa đúng
                            </span>
                          )}
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFlag(q.uid)}
                      className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        isFlagged
                          ? 'border-amber-300 bg-amber-50 text-amber-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-700'
                      }`}
                    >
                      <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isFlagged ? 'Đã cắm cờ' : 'Xem lại'}</span>
                    </button>
                  </div>

                  {/* Question Stem */}
                  <h3 className="mb-4 text-base leading-relaxed font-bold text-slate-900 sm:text-[17px]">
                    {q.question}
                  </h3>

                  {/* 4 Options */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {q.options.map((optText, idx) => {
                      const letter = OPTION_LETTERS[idx];
                      let btnClasses =
                        'bg-slate-50/70 border-slate-200 text-slate-800 hover:bg-indigo-50/50 hover:border-indigo-300';
                      let badgeClasses =
                        'bg-white border-slate-300 text-slate-700';

                      if (showFeedback) {
                        if (idx === q.answer) {
                          btnClasses =
                            'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                          badgeClasses =
                            'bg-emerald-600 border-emerald-600 text-white';
                        } else if (idx === chosen && chosen !== q.answer) {
                          btnClasses =
                            'bg-rose-50 border-rose-500 text-rose-950';
                          badgeClasses =
                            'bg-rose-600 border-rose-600 text-white';
                        } else {
                          btnClasses =
                            'bg-slate-50/40 border-slate-200 text-slate-400 opacity-75';
                        }
                      } else if (chosen === idx) {
                        btnClasses =
                          'bg-indigo-50/80 border-indigo-700 text-indigo-950 font-semibold';
                        badgeClasses =
                          'bg-indigo-700 border-indigo-700 text-white';
                      }

                      return (
                        <button
                          key={letter}
                          type="button"
                          disabled={isSubmitted}
                          onClick={() => onSelectMCQ(q.uid, idx)}
                          className={`option-btn flex items-start gap-3 rounded-xl border-2 p-3.5 text-left text-sm ${
                            isSubmitted ? 'cursor-default' : 'cursor-pointer'
                          } ${btnClasses}`}
                        >
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-xs font-bold ${badgeClasses}`}
                          >
                            {letter}
                          </span>
                          <span className="pt-0.5 leading-snug">{optText}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Detailed Explanation */}
                  {showFeedback && (
                    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 sm:text-sm">
                      <span className="font-bold text-indigo-900">
                        Giải thích chi tiết:{' '}
                      </span>
                      {q.explanation}
                    </div>
                  )}
                </article>
              );
            })}

            {/* True / False Reading Comprehension Cards */}
            {visibleTFs.map((tf) => {
              const isFlagged = flaggedQuestions.has(tf.uid);

              return (
                <article
                  key={tf.uid}
                  id={`card-${tf.uid}`}
                  className={`rounded-2xl border bg-white p-5 transition-colors sm:p-6 ${
                    isFlagged ? 'border-amber-400' : 'border-slate-200'
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-bold text-indigo-900">
                        Câu {tf.displayNum}
                      </span>
                      <span className="text-slate-300" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-medium text-slate-600">
                        Phần III · Trắc nghiệm Đúng / Sai (1.0 điểm)
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFlag(tf.uid)}
                      className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        isFlagged
                          ? 'border-amber-300 bg-amber-50 text-amber-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:border-amber-300 hover:text-amber-700'
                      }`}
                    >
                      <Flag className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isFlagged ? 'Đã cắm cờ' : 'Xem lại'}</span>
                    </button>
                  </div>

                  <h3 className="mb-3 text-base font-bold text-slate-900">
                    {tf.title}
                  </h3>

                  {/* Passage Blockquote (hairline all-around border, no border-l-4) */}
                  <blockquote className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-800 sm:p-5">
                    <p className="italic">{tf.passage}</p>
                    <footer className="mt-2 text-right text-xs font-semibold text-slate-500">
                      {tf.source}
                    </footer>
                  </blockquote>

                  {/* 4 Statements */}
                  <div className="space-y-3">
                    {tf.statements.map((st) => {
                      const chosenVal = userTFAnswers[`${tf.uid}_${st.key}`];
                      const showFeedback =
                        isSubmitted ||
                        (examConfig.instantFeedback && chosenVal !== undefined);
                      const isCorrect = chosenVal === st.answer;

                      let rowBorder = 'border-slate-200 bg-white';
                      if (showFeedback) {
                        if (chosenVal === undefined) {
                          rowBorder = 'border-amber-300 bg-amber-50/40';
                        } else {
                          rowBorder = isCorrect
                            ? 'border-emerald-300 bg-emerald-50/40'
                            : 'border-rose-300 bg-rose-50/40';
                        }
                      }

                      const getBtnStyle = (btnTargetVal: boolean) => {
                        if (chosenVal === btnTargetVal) {
                          if (showFeedback) {
                            return st.answer === btnTargetVal
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-rose-600 text-white border-rose-600';
                          }
                          return 'bg-indigo-700 text-white border-indigo-700';
                        }
                        if (showFeedback && st.answer === btnTargetVal) {
                          return 'bg-emerald-50 text-emerald-800 border-emerald-500';
                        }
                        return 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100';
                      };

                      return (
                        <div
                          key={st.key}
                          className={`rounded-xl border p-4 transition-colors ${rowBorder}`}
                        >
                          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                            <p className="text-sm leading-relaxed text-slate-800">
                              <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-slate-100 text-xs font-bold text-slate-800">
                                {st.key}
                              </span>
                              {st.text}
                            </p>
                            <div className="flex shrink-0 items-center gap-2">
                              <button
                                type="button"
                                disabled={isSubmitted}
                                onClick={() => onSelectTF(tf.uid, st.key, true)}
                                className={`whitespace-nowrap rounded-lg border-2 px-4 py-2 text-xs font-bold transition-colors ${
                                  isSubmitted ? 'cursor-default' : 'cursor-pointer'
                                } ${getBtnStyle(true)}`}
                              >
                                ĐÚNG
                              </button>
                              <button
                                type="button"
                                disabled={isSubmitted}
                                onClick={() => onSelectTF(tf.uid, st.key, false)}
                                className={`whitespace-nowrap rounded-lg border-2 px-4 py-2 text-xs font-bold transition-colors ${
                                  isSubmitted ? 'cursor-default' : 'cursor-pointer'
                                } ${getBtnStyle(false)}`}
                              >
                                SAI
                              </button>
                            </div>
                          </div>

                          {showFeedback && (
                            <div className="mt-3 border-t border-slate-200/80 pt-2.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                              <span
                                className={`font-bold ${
                                  chosenVal === undefined
                                    ? 'text-amber-700'
                                    : isCorrect
                                    ? 'text-emerald-700'
                                    : 'text-rose-700'
                                }`}
                              >
                                {chosenVal === undefined
                                  ? 'Chưa chọn · '
                                  : isCorrect
                                  ? '✓ Chính xác · '
                                  : '✕ Sai · '}
                              </span>
                              {st.explanation}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              );
            })}

            {/* Empty State if all answers were correct under 'wrong' filter */}
            {visibleMCQs.length === 0 && visibleTFs.length === 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-slate-900">
                  Tuyệt vời! Không có câu nào làm sai
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Bạn đã trả lời chính xác toàn bộ các câu hỏi trong bài thi này.
                </p>
              </div>
            )}
          </div>

          {/* Right: Desktop Sticky Question Palette */}
          <aside className="sticky top-20 hidden lg:col-span-4 lg:block">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <QuestionPalette
                activeMCQs={activeMCQs}
                activeTFs={activeTFs}
                userMCQAnswers={userMCQAnswers}
                userTFAnswers={userTFAnswers}
                flaggedQuestions={flaggedQuestions}
                isSubmitted={isSubmitted}
                examConfig={examConfig}
                onJumpToQuestion={handleJumpToQuestion}
              />
            </div>
          </aside>
        </div>
      </main>

      {/* Mobile Drawer: Question Palette */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            onClick={() => setMobileDrawerOpen(false)}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px]"
          />
          <div className="absolute top-0 right-0 bottom-0 flex w-80 max-w-[88vw] flex-col bg-white p-5 shadow-2xl">
            <div className="mb-3 flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Danh sách câu hỏi
              </h3>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Đóng bảng câu hỏi"
                className="rounded-lg bg-slate-100 p-1.5 text-slate-600 hover:bg-slate-200 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <QuestionPalette
                activeMCQs={activeMCQs}
                activeTFs={activeTFs}
                userMCQAnswers={userMCQAnswers}
                userTFAnswers={userTFAnswers}
                flaggedQuestions={flaggedQuestions}
                isSubmitted={isSubmitted}
                examConfig={examConfig}
                onJumpToQuestion={handleJumpToQuestion}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
