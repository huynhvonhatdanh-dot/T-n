import React, { useState } from 'react';
import { ArrowRight, Clock, History, Trash2 } from 'lucide-react';
import { EXAM_MODES } from '../data/questionBank';
import type { AttemptRecord, ExamMode, TimerType } from '../types/exam';
import { PWAInstallButton } from './PWAInstallButton';

interface StartScreenProps {
  studentName: string;
  studentClass: string;
  mode: ExamMode;
  instantFeedback: boolean;
  shuffle: boolean;
  timerType: TimerType;
  attempts: AttemptRecord[];
  onChangeName: (val: string) => void;
  onChangeClass: (val: string) => void;
  onChangeMode: (val: ExamMode) => void;
  onChangeInstantFeedback: (val: boolean) => void;
  onChangeShuffle: (val: boolean) => void;
  onChangeTimerType: (val: TimerType) => void;
  onStartExam: () => void;
  onClearAttempts: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  studentName,
  studentClass,
  mode,
  instantFeedback,
  shuffle,
  timerType,
  attempts,
  onChangeName,
  onChangeClass,
  onChangeMode,
  onChangeInstantFeedback,
  onChangeShuffle,
  onChangeTimerType,
  onStartExam,
  onClearAttempts,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-slate-100/80 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
      <div className="mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          {/* Editorial Historical Banner */}
          <div className="relative min-h-[210px] overflow-hidden bg-slate-900 text-white sm:min-h-[240px]">
            {!imgFailed && (
              <img
                src="/src/assets/images/history_exam_banner_1796699678427.jpg"
                alt="Minh họa văn minh Hy Lạp cổ đại và Cách mạng công nghiệp thời cận đại"
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="absolute inset-0 h-full w-full object-cover object-center opacity-55"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/55" />

            <div className="relative z-10 flex h-full flex-col justify-end px-6 py-8 sm:px-10 sm:py-10">
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-amber-300">
                <span>Năm học 2026 – 2027</span>
                <span aria-hidden="true">·</span>
                <span>Môn Lịch sử 10</span>
                <span aria-hidden="true">·</span>
                <span>Ôn tập KTTX Lần 2</span>
              </div>
              <h1 className="font-display max-w-2xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Phòng Thi Thử KTTX Lần 2
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                Bài 5: Văn minh Hy Lạp – La Mã cổ đại &amp; Bài 6: Các cuộc cách mạng công nghiệp thời cận đại
              </p>
            </div>
          </div>

          {/* Main Setup Body */}
          <div className="grid grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12">
            {/* Left Column: Student Info & Mode Selection */}
            <div className="space-y-6 lg:col-span-8">
              {/* Student Inputs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="student-name"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Họ và tên thí sinh
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    value={studentName}
                    onChange={(e) => onChangeName(e.target.value)}
                    placeholder="Nhập họ và tên của bạn..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 outline-none transition-colors focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
                <div>
                  <label
                    htmlFor="student-class"
                    className="mb-1.5 block text-sm font-semibold text-slate-800"
                  >
                    Lớp
                  </label>
                  <input
                    id="student-class"
                    type="text"
                    value={studentClass}
                    onChange={(e) => onChangeClass(e.target.value)}
                    placeholder="VD: 10A3"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 outline-none transition-colors focus:border-indigo-700 focus:ring-2 focus:ring-indigo-100"
                  />
                </div>
              </div>

              {/* Exam Modes */}
              <div>
                <span className="mb-2.5 block text-sm font-semibold text-slate-800">
                  Chọn chế độ làm bài
                </span>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {EXAM_MODES.map((item) => {
                    const selected = mode === item.id;
                    return (
                      <label
                        key={item.id}
                        className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors ${
                          selected
                            ? 'border-indigo-700 bg-indigo-50/70'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name="exam-mode"
                          value={item.id}
                          checked={selected}
                          onChange={() => onChangeMode(item.id)}
                          className="mt-1 h-4 w-4 accent-indigo-700"
                        />
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900">
                            {item.title}
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {item.subtitle}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column: Settings & Primary Action */}
            <div className="flex flex-col justify-between space-y-6 border-t border-slate-200 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div className="space-y-5">
                <h2 className="text-sm font-bold text-slate-900">
                  Tùy chọn phòng thi
                </h2>

                <label className="flex cursor-pointer items-start gap-3 select-none">
                  <input
                    type="checkbox"
                    checked={instantFeedback}
                    onChange={(e) => onChangeInstantFeedback(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded accent-indigo-700"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-slate-800">
                      Xem đáp án ngay
                    </span>
                    <span className="block text-xs text-slate-500">
                      Bật để luyện tập, tắt để thi thử nghiêm túc
                    </span>
                  </div>
                </label>

                <label className="flex cursor-pointer items-start gap-3 select-none">
                  <input
                    type="checkbox"
                    checked={shuffle}
                    onChange={(e) => onChangeShuffle(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded accent-indigo-700"
                  />
                  <div>
                    <span className="block text-sm font-semibold text-slate-800">
                      Xáo trộn câu &amp; đáp án
                    </span>
                    <span className="block text-xs text-slate-500">
                      Đảo thứ tự câu hỏi và 4 lựa chọn A/B/C/D
                    </span>
                  </div>
                </label>

                <div>
                  <label
                    htmlFor="opt-timer-type"
                    className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-slate-700"
                  >
                    <Clock className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    <span>Chế độ đồng hồ</span>
                  </label>
                  <select
                    id="opt-timer-type"
                    value={timerType}
                    onChange={(e) => onChangeTimerType(e.target.value as TimerType)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 outline-none focus:border-indigo-700"
                  >
                    <option value="countdown">Đếm ngược thời gian thi</option>
                    <option value="countup">Đếm xuôi (không giới hạn)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  type="button"
                  onClick={onStartExam}
                  className="flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-indigo-800 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-indigo-900 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700 cursor-pointer"
                >
                  <span>Bắt đầu làm bài thi</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <PWAInstallButton />
                <p className="text-center text-xs text-slate-500">
                  Thang điểm 10 · Chấm tự động kèm giải thích chi tiết
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Attempts History (Local) */}
        {attempts.length > 0 && (
          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <History className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <span>Lịch sử làm bài gần đây</span>
              </div>
              <button
                type="button"
                onClick={onClearAttempts}
                className="flex items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100 hover:text-rose-700 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Xóa lịch sử</span>
              </button>
            </div>
            <div className="divide-y divide-slate-100">
              {attempts.slice(0, 5).map((rec) => (
                <div
                  key={rec.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-sm"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-slate-900">
                      {rec.studentName} ({rec.studentClass})
                    </span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-600">{rec.modeLabel}</span>
                    <div className="mt-0.5 text-xs text-slate-500">
                      {rec.timestamp} · Thời gian {formatDuration(rec.elapsedSec)} · Đúng{' '}
                      <span className="tabular-nums font-medium text-slate-700">
                        {rec.correctItems}/{rec.totalItems}
                      </span>{' '}
                      câu/ý
                    </div>
                  </div>
                  <div className="font-mono text-base font-bold tabular-nums text-indigo-800">
                    {rec.score.toFixed(2)} đ
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
