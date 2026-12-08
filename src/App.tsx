import { useCallback, useEffect, useState } from 'react';
import { ConfirmModal } from './components/ConfirmModal';
import { ExamWorkspace } from './components/ExamWorkspace';
import { OfflineIndicator } from './components/OfflineIndicator';
import { StartScreen } from './components/StartScreen';
import { EXAM_MODES, MCQ_BANK, TF_BANK } from './data/questionBank';
import type {
  ActiveMCQQuestion,
  ActiveTFQuestion,
  AttemptRecord,
  ExamConfig,
  ExamMode,
  ExamResult,
  MCQQuestion,
  ReviewFilter,
  TFQuestion,
  TimerType,
} from './types/exam';

const STORAGE_KEY_ATTEMPTS = 'lichsu10_kttx2_attempts_v1';
const STORAGE_KEY_PROFILE = 'lichsu10_kttx2_profile_v1';

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function App() {
  // Setup preferences (persisted locally for convenience)
  const [studentName, setStudentName] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      return saved ? JSON.parse(saved).studentName ?? '' : '';
    } catch {
      return '';
    }
  });
  const [studentClass, setStudentClass] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
      return saved ? JSON.parse(saved).studentClass ?? '10A3' : '10A3';
    } catch {
      return '10A3';
    }
  });
  const [mode, setMode] = useState<ExamMode>('full');
  const [instantFeedback, setInstantFeedback] = useState(false);
  const [shuffle, setShuffle] = useState(false);
  const [timerType, setTimerType] = useState<TimerType>('countdown');

  const [attempts, setAttempts] = useState<AttemptRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_ATTEMPTS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active Exam State
  const [screen, setScreen] = useState<'start' | 'exam'>('start');
  const [examConfig, setExamConfig] = useState<ExamConfig | null>(null);
  const [activeMCQs, setActiveMCQs] = useState<ActiveMCQQuestion[]>([]);
  const [activeTFs, setActiveTFs] = useState<ActiveTFQuestion[]>([]);
  const [userMCQAnswers, setUserMCQAnswers] = useState<Record<string, number>>({});
  const [userTFAnswers, setUserTFAnswers] = useState<Record<string, boolean>>({});
  const [flaggedQuestions, setFlaggedQuestions] = useState<Set<string>>(new Set());
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
  const [examResult, setExamResult] = useState<ExamResult | null>(null);

  // Timer State
  const [remainingSec, setRemainingSec] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    confirmText: string;
    cancelText?: string;
    variant?: 'primary' | 'danger';
    action: (() => void) | null;
  }>({
    isOpen: false,
    title: '',
    message: '',
    confirmText: '',
    action: null,
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_PROFILE,
        JSON.stringify({ studentName, studentClass })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [studentName, studentClass]);

  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = canonicalUrl;
  }, []);

  const startExam = useCallback(
    (customSubset?: { mcqs: ActiveMCQQuestion[]; tfs: ActiveTFQuestion[] }) => {
      const meta = EXAM_MODES.find((m) => m.id === mode) ?? EXAM_MODES[0];
      const nextConfig: ExamConfig = {
        studentName: studentName.trim() || 'Thí sinh tự do',
        studentClass: studentClass.trim() || '10A3',
        mode,
        modeLabel: customSubset
          ? 'Chế độ ôn luyện lại các câu làm sai'
          : meta.modeLabel,
        instantFeedback,
        shuffle,
        timerType,
        durationSec: meta.mins * 60,
        isRetryWrong: Boolean(customSubset),
      };

      let nextMCQs: ActiveMCQQuestion[] = [];
      let nextTFs: ActiveTFQuestion[] = [];

      if (customSubset) {
        nextMCQs = customSubset.mcqs;
        nextTFs = customSubset.tfs;
      } else {
        let rawMCQs: MCQQuestion[] = [];
        let rawTFs: TFQuestion[] = [];

        if (mode === 'full') {
          rawMCQs = [...MCQ_BANK];
          rawTFs = [...TF_BANK];
        } else if (mode === 'kttx15') {
          const b5 = shuffleArray(
            MCQ_BANK.filter((q) => q.section === 'bai5')
          ).slice(0, 9);
          const b6 = shuffleArray(
            MCQ_BANK.filter((q) => q.section === 'bai6')
          ).slice(0, 7);
          rawMCQs = [...b5, ...b6];
          rawTFs = shuffleArray(TF_BANK).slice(0, 1);
        } else if (mode === 'bai5') {
          rawMCQs = MCQ_BANK.filter((q) => q.section === 'bai5');
          rawTFs = [];
        } else if (mode === 'bai6') {
          rawMCQs = MCQ_BANK.filter((q) => q.section === 'bai6');
          rawTFs = [...TF_BANK];
        }

        if (shuffle) {
          rawMCQs = shuffleArray(rawMCQs);
        }

        nextMCQs = rawMCQs.map((q, index) => {
          const indexedOpts = q.options.map((text, idx) => ({
            text,
            isCorrect: idx === q.answer,
          }));
          const finalOpts = shuffle ? shuffleArray(indexedOpts) : indexedOpts;
          return {
            ...q,
            displayNum: index + 1,
            options: finalOpts.map((o) => o.text),
            answer: finalOpts.findIndex((o) => o.isCorrect),
          };
        });

        nextTFs = rawTFs.map((tf, index) => ({
          ...tf,
          displayNum: nextMCQs.length + index + 1,
        }));
      }

      setExamConfig(nextConfig);
      setActiveMCQs(nextMCQs);
      setActiveTFs(nextTFs);
      setUserMCQAnswers({});
      setUserTFAnswers({});
      setFlaggedQuestions(new Set());
      setIsSubmitted(false);
      setReviewFilter('all');
      setExamResult(null);
      setElapsedSec(0);
      setRemainingSec(nextConfig.durationSec);
      setScreen('exam');
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [instantFeedback, mode, shuffle, studentClass, studentName, timerType]
  );

  const finalizeSubmission = useCallback(
    (isAutoTimeout = false) => {
      setModalState((prev) => ({ ...prev, isOpen: false, action: null }));
      if (isSubmitted || !examConfig) return;

      const tfPointsMap: Record<number, number> = {
        0: 0,
        1: 0.1,
        2: 0.25,
        3: 0.5,
        4: 1.0,
      };
      let totalTFScore = 0;
      let totalTFCorrectStatements = 0;
      const totalTFStatements = activeTFs.length * 4;

      activeTFs.forEach((tf) => {
        let correctInThisTF = 0;
        tf.statements.forEach((st) => {
          if (userTFAnswers[`${tf.uid}_${st.key}`] === st.answer) {
            correctInThisTF++;
            totalTFCorrectStatements++;
          }
        });
        totalTFScore += tfPointsMap[correctInThisTF] ?? 0;
      });

      const maxTFPoints = activeTFs.length * 1.0;
      const maxMCQPoints = Math.max(0, 10 - maxTFPoints);
      const ptsPerMCQ =
        activeMCQs.length > 0 ? maxMCQPoints / activeMCQs.length : 0;

      let correctMCQCount = 0;
      activeMCQs.forEach((q) => {
        if (userMCQAnswers[q.uid] === q.answer) {
          correctMCQCount++;
        }
      });

      const totalMCQScore = correctMCQCount * ptsPerMCQ;
      const finalScore = Math.min(10, totalMCQScore + totalTFScore);
      const totalCorrectItems = correctMCQCount + totalTFCorrectStatements;
      const totalAllItems = activeMCQs.length + totalTFStatements;
      const totalWrongItems = totalAllItems - totalCorrectItems;

      const result: ExamResult = {
        finalScore,
        totalMCQScore,
        totalTFScore,
        correctMCQCount,
        totalMCQCount: activeMCQs.length,
        totalTFCorrectStatements,
        totalTFStatements,
        totalCorrectItems,
        totalWrongItems,
        elapsedSec,
        isAutoTimeout,
      };

      setIsSubmitted(true);
      setExamResult(result);

      if (!examConfig.isRetryWrong) {
        const nowStr = new Date().toLocaleString('vi-VN', {
          hour: '2-digit',
          minute: '2-digit',
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
        });
        const newRecord: AttemptRecord = {
          id: `${Date.now()}`,
          timestamp: nowStr,
          studentName: examConfig.studentName,
          studentClass: examConfig.studentClass,
          modeLabel: examConfig.modeLabel,
          score: finalScore,
          correctItems: totalCorrectItems,
          totalItems: totalAllItems,
          elapsedSec,
        };
        setAttempts((prev) => {
          const updated = [newRecord, ...prev].slice(0, 10);
          try {
            localStorage.setItem(STORAGE_KEY_ATTEMPTS, JSON.stringify(updated));
          } catch {
            // Ignore storage errors
          }
          return updated;
        });
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [
      activeMCQs,
      activeTFs,
      elapsedSec,
      examConfig,
      isSubmitted,
      userMCQAnswers,
      userTFAnswers,
    ]
  );

  // Clock Interval
  useEffect(() => {
    if (screen !== 'exam' || isSubmitted || !examConfig) return;

    const timer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
      if (examConfig.timerType === 'countdown') {
        setRemainingSec((prev) => {
          if (prev <= 1) {
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);

    return () => window.clearInterval(timer);
  }, [examConfig, isSubmitted, screen]);

  // Auto-submit on countdown timeout
  useEffect(() => {
    if (
      screen === 'exam' &&
      !isSubmitted &&
      examConfig?.timerType === 'countdown' &&
      remainingSec === 0 &&
      elapsedSec > 0
    ) {
      finalizeSubmission(true);
    }
  }, [elapsedSec, examConfig, finalizeSubmission, isSubmitted, remainingSec, screen]);

  const handleSelectMCQ = (uid: string, optIdx: number) => {
    if (isSubmitted) return;
    setUserMCQAnswers((prev) => ({ ...prev, [uid]: optIdx }));
  };

  const handleSelectTF = (uid: string, key: string, val: boolean) => {
    if (isSubmitted) return;
    setUserTFAnswers((prev) => ({ ...prev, [`${uid}_${key}`]: val }));
  };

  const handleToggleFlag = (uid: string) => {
    setFlaggedQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(uid)) next.delete(uid);
      else next.add(uid);
      return next;
    });
  };

  const handleRequestSubmit = () => {
    if (isSubmitted) return;
    const unansweredMCQs = activeMCQs.filter(
      (q) => userMCQAnswers[q.uid] === undefined
    ).length;
    const unansweredTFs = activeTFs.filter(
      (tf) =>
        !tf.statements.every(
          (st) => userTFAnswers[`${tf.uid}_${st.key}`] !== undefined
        )
    ).length;
    const totalUnanswered = unansweredMCQs + unansweredTFs;

    if (totalUnanswered > 0) {
      setModalState({
        isOpen: true,
        title: 'Còn câu hỏi chưa hoàn thành!',
        message: `Bạn vẫn còn ${totalUnanswered} câu hỏi chưa làm (hoặc chưa chọn đủ 4 ý Đúng/Sai). Bạn có chắc chắn muốn nộp bài ngay bây giờ không?`,
        confirmText: 'Nộp bài ngay',
        cancelText: 'Tiếp tục làm bài',
        variant: 'primary',
        action: () => finalizeSubmission(false),
      });
    } else {
      setModalState({
        isOpen: true,
        title: 'Xác nhận nộp bài thi',
        message:
          'Bạn đã hoàn thành tất cả câu hỏi. Nhấn "Nộp bài ngay" để hệ thống chấm điểm và hiển thị giải thích chi tiết.',
        confirmText: 'Nộp bài ngay',
        cancelText: 'Kiểm tra lại',
        variant: 'primary',
        action: () => finalizeSubmission(false),
      });
    }
  };

  const handleRequestExit = () => {
    if (isSubmitted) {
      setScreen('start');
      return;
    }
    setModalState({
      isOpen: true,
      title: 'Thoát khỏi phòng thi?',
      message:
        'Tiến trình làm bài hiện tại của bạn sẽ không được lưu lại. Bạn có muốn quay về màn hình chọn đề không?',
      confirmText: 'Quay về màn hình chính',
      cancelText: 'Ở lại phòng thi',
      variant: 'danger',
      action: () => {
        setModalState((prev) => ({ ...prev, isOpen: false, action: null }));
        setScreen('start');
      },
    });
  };

  const handleRetryWrong = () => {
    const wrongMCQs = activeMCQs
      .filter((q) => userMCQAnswers[q.uid] !== q.answer)
      .map((q, idx) => ({ ...q, displayNum: idx + 1 }));
    const wrongTFs = activeTFs
      .filter((tf) =>
        tf.statements.some(
          (st) => userTFAnswers[`${tf.uid}_${st.key}`] !== st.answer
        )
      )
      .map((tf, idx) => ({ ...tf, displayNum: wrongMCQs.length + idx + 1 }));

    if (wrongMCQs.length === 0 && wrongTFs.length === 0) return;
    startExam({ mcqs: wrongMCQs, tfs: wrongTFs });
  };

  const handleClearAttempts = () => {
    setAttempts([]);
    try {
      localStorage.removeItem(STORAGE_KEY_ATTEMPTS);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {screen === 'start' || !examConfig ? (
        <StartScreen
          studentName={studentName}
          studentClass={studentClass}
          mode={mode}
          instantFeedback={instantFeedback}
          shuffle={shuffle}
          timerType={timerType}
          attempts={attempts}
          onChangeName={setStudentName}
          onChangeClass={setStudentClass}
          onChangeMode={setMode}
          onChangeInstantFeedback={setInstantFeedback}
          onChangeShuffle={setShuffle}
          onChangeTimerType={setTimerType}
          onStartExam={() => startExam()}
          onClearAttempts={handleClearAttempts}
        />
      ) : (
        <ExamWorkspace
          examConfig={examConfig}
          activeMCQs={activeMCQs}
          activeTFs={activeTFs}
          userMCQAnswers={userMCQAnswers}
          userTFAnswers={userTFAnswers}
          flaggedQuestions={flaggedQuestions}
          isSubmitted={isSubmitted}
          reviewFilter={reviewFilter}
          examResult={examResult}
          remainingSec={remainingSec}
          elapsedSec={elapsedSec}
          onSelectMCQ={handleSelectMCQ}
          onSelectTF={handleSelectTF}
          onToggleFlag={handleToggleFlag}
          onRequestExit={handleRequestExit}
          onRequestSubmit={handleRequestSubmit}
          onChangeReviewFilter={setReviewFilter}
          onRetryWrong={handleRetryWrong}
          onRestartExam={() => startExam()}
        />
      )}

      <ConfirmModal
        isOpen={modalState.isOpen}
        title={modalState.title}
        message={modalState.message}
        confirmText={modalState.confirmText}
        cancelText={modalState.cancelText}
        variant={modalState.variant}
        onConfirm={() => {
          if (modalState.action) modalState.action();
        }}
        onCancel={() =>
          setModalState((prev) => ({ ...prev, isOpen: false, action: null }))
        }
      />
      <OfflineIndicator />
    </>
  );
}
