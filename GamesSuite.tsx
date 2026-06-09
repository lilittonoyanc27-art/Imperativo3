import React, { useState, useEffect, useRef } from "react";
import { sounds } from "./sound";
import {
  game1Items,
  game2Items,
  game3Items,
  game4Items,
  game5Items,
  game6Items,
} from "./gamesData";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  XCircle,
  Gem,
  Compass,
  Zap,
  Clock,
  Heart,
} from "lucide-react";

interface GamesSuiteProps {
  currentStreak: number;
  onIncrementStreak: () => void;
  onResetStreak: () => void;
  onAddScore: (points: number) => void;
  forcedGameId: number | null;
  clearForcedGameId: () => void;
}

interface GameMeta {
  id: number;
  title: string;
  armenianTitle: string;
  description: string;
  difficulty: "Հեշտ" | "Միջին" | "Դժվար";
  badgeColor: string;
  icon: React.ReactNode;
}

export default function GamesSuite({
  currentStreak,
  onIncrementStreak,
  onResetStreak,
  onAddScore,
  forcedGameId,
  clearForcedGameId,
}: GamesSuiteProps) {
  const [activeGame, setActiveGame] = useState<number | null>(null);

  // General game states
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [selectedAnswers, setSelectedAnswers] = useState<string[]>([]); // For Game 1 ordered blocks
  const [feedback, setFeedback] = useState<{ isCorrect: boolean; isAnswered: boolean } | null>(null);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null); // For multiple choices
  const [showHint, setShowHint] = useState(false);
  const [isGameFinished, setIsGameFinished] = useState(false);

  // Time-pressure state for Game 6
  const [timeLeft, setTimeLeft] = useState(20);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const gameMetaData: GameMeta[] = [
    {
      id: 1,
      title: "Tren de Pronombres",
      armenianTitle: "1. Դերանունների Գնացք",
      description: "Կառուցիր ճիշտ նախադասությունը՝ դասավորելով բլոկները ճիշտ հերթականությամբ (Ում + Ինչ)։",
      difficulty: "Միջին",
      badgeColor: "bg-blue-50 text-blue-700 border-blue-200",
      icon: <Compass className="w-5 h-5 text-blue-600" />,
    },
    {
      id: 2,
      title: "Alquimista de Pronombres",
      armenianTitle: "2. Le/Les -> Se Ձևափոխիչ",
      description: "Որոշիր՝ արդյո՞ք դերանունների բախման ժամանակ (le+lo, les+la) տեղի է ունենում փոփոխություն se-ի։",
      difficulty: "Հեշտ",
      badgeColor: "bg-teal-50 text-teal-700 border-teal-200",
      icon: <Zap className="w-5 h-5 text-teal-600" />,
    },
    {
      id: 3,
      title: "Transformador",
      armenianTitle: "3. Դրականից Բացասական",
      description: "Փոխակերպիր դրական հրամայականները բացասականի՝ փոխելով թե՛ բայի ձևը, թե՛ դերանունների դիրքը:",
      difficulty: "Դժվար",
      badgeColor: "bg-rose-50 text-rose-700 border-rose-200",
      icon: <RotateCcw className="w-5 h-5 text-rose-600" />,
    },
    {
      id: 4,
      title: "Detective de Acentos",
      armenianTitle: "4. Շեշտադրման Խուզարկու",
      description: "Գտիր, թե առաջարկված երեք տարբերակներից որի վրա է ճիշտ տեղադրված շեշտը (tilde)։",
      difficulty: "Միջին",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      icon: <Award className="w-5 h-5 text-amber-600" />,
    },
    {
      id: 5,
      title: "Resolutor de Contexto",
      armenianTitle: "5. Ո՞վ է 'Se'-ն",
      description: "Կարդա նախադասությունը և գուշակիր կոնտեքստից, թե ում կամ ինչին է փոխարինում 'se' կամ 'lo/la'-ն։",
      difficulty: "Հեշտ",
      badgeColor: "bg-sky-50 text-sky-700 border-sky-200",
      icon: <Compass className="w-5 h-5 text-sky-600" />,
    },
    {
      id: 6,
      title: "Gran Arena de Preguntas",
      armenianTitle: "6. Մեծ Վիկտորինա Arena",
      description: "Ժամանակի ճնշման տակ լուծիր խառը թեստեր ամբողջ դասընթացից: Փորձիր պահել streak-ը!",
      difficulty: "Դժվար",
      badgeColor: "bg-orange-50 text-orange-700 border-orange-200",
      icon: <Trophy className="w-5 h-5 text-orange-600" />,
    },
  ];

  // Handle outside activation (quick play from theory tab)
  useEffect(() => {
    if (forcedGameId !== null) {
      startNewGame(forcedGameId);
      clearForcedGameId();
    }
  }, [forcedGameId]);

  // Game 6 Timer management
  useEffect(() => {
    if (activeGame === 6 && !feedback?.isAnswered && !isGameFinished) {
      setTimeLeft(20);
      if (timerRef.current) clearInterval(timerRef.current);
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimeout();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeGame, currentIndex, feedback, isGameFinished]);

  const handleTimeout = () => {
    sounds.playFailure();
    setFeedback({ isCorrect: false, isAnswered: true });
    setHearts((h) => Math.max(0, h - 1));
    onResetStreak();
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const startNewGame = (gameId: number) => {
    sounds.playClick();
    setActiveGame(gameId);
    setCurrentIndex(0);
    setScore(0);
    setHearts(3);
    setSelectedAnswers([]);
    setSelectedChoice(null);
    setFeedback(null);
    setShowHint(false);
    setIsGameFinished(false);
    sounds.playUpgrade();
  };

  const speakSpanish = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/[^a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]/g, "").trim();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = "es-ES";
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleBlockClick = (word: string) => {
    sounds.playClick();
    if (feedback?.isAnswered) return;
    if (selectedAnswers.includes(word)) {
      setSelectedAnswers(selectedAnswers.filter((w) => w !== word));
    } else {
      setSelectedAnswers([...selectedAnswers, word]);
    }
  };

  const verifyGame1 = () => {
    if (selectedAnswers.length === 0) return;
    const currentQuestion = game1Items[currentIndex];
    
    // Check capitalization-insensitive exact match
    const selectedString = selectedAnswers.join(" ").toLowerCase();
    const correctString = currentQuestion.correctSequence.join(" ").toLowerCase();

    const isCorrect = selectedString === correctString;

    if (isCorrect) {
      sounds.playSuccess();
      setFeedback({ isCorrect: true, isAnswered: true });
      setScore((s) => s + 10);
      onIncrementStreak();
      onAddScore(15);
      // TTS read correct answer
      speakSpanish(currentQuestion.displaySequence);
    } else {
      sounds.playFailure();
      setFeedback({ isCorrect: false, isAnswered: true });
      setHearts((h) => Math.max(0, h - 1));
      onResetStreak();
    }
  };

  const verifyMultipleChoice = (choice: string) => {
    if (feedback?.isAnswered) return;
    sounds.playClick();
    setSelectedChoice(choice);

    let correctAnswer = "";

    if (activeGame === 2) {
      correctAnswer = game2Items[currentIndex].correctAnswer;
    } else if (activeGame === 3) {
      correctAnswer = game3Items[currentIndex].correctAnswer;
    } else if (activeGame === 4) {
      correctAnswer = game4Items[currentIndex].correctAnswer;
    } else if (activeGame === 5) {
      correctAnswer = game5Items[currentIndex].correctAnswer;
    } else if (activeGame === 6) {
      correctAnswer = game6Items[currentIndex].correctAnswer;
      if (timerRef.current) clearInterval(timerRef.current);
    }

    const isCorrect = choice === correctAnswer;

    if (isCorrect) {
      sounds.playSuccess();
      setFeedback({ isCorrect: true, isAnswered: true });
      setScore((s) => s + 10);
      onIncrementStreak();
      onAddScore(15);
      if (activeGame === 3 || activeGame === 4) {
        speakSpanish(choice);
      }
    } else {
      sounds.playFailure();
      setFeedback({ isCorrect: false, isAnswered: true });
      setHearts((h) => Math.max(0, h - 1));
      onResetStreak();
    }
  };

  const nextQuestion = () => {
    sounds.playClick();
    setSelectedAnswers([]);
    setSelectedChoice(null);
    setFeedback(null);
    setShowHint(false);

    let maxQuestions = 5;
    if (activeGame === 1) maxQuestions = game1Items.length;
    else if (activeGame === 2) maxQuestions = game2Items.length;
    else if (activeGame === 3) maxQuestions = game3Items.length;
    else if (activeGame === 4) maxQuestions = game4Items.length;
    else if (activeGame === 5) maxQuestions = game5Items.length;
    else if (activeGame === 6) maxQuestions = game6Items.length;

    if (currentIndex + 1 >= maxQuestions || hearts <= 0) {
      setIsGameFinished(true);
      sounds.playFanfare();
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const getPercentage = () => {
    let max = 5;
    if (activeGame === 1) max = game1Items.length;
    else if (activeGame === 2) max = game2Items.length;
    else if (activeGame === 3) max = game3Items.length;
    else if (activeGame === 4) max = game4Items.length;
    else if (activeGame === 5) max = game5Items.length;
    else if (activeGame === 6) max = game6Items.length;
    return ((currentIndex + 1) / max) * 100;
  };

  return (
    <div className="space-y-6">
      {/* 1. SELECTION DASHBOARD */}
      {activeGame === null ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gameMetaData.map((gm) => (
            <div
              key={gm.id}
              className="group bg-white rounded-xl p-5 border border-slate-200 hover:border-blue-400 hover:shadow-xs transition-all duration-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <div className="p-2 bg-slate-50 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 rounded-lg transition-colors shrink-0 border border-slate-100">
                    {gm.icon}
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider rounded-sm border ${gm.badgeColor}`}
                  >
                    {gm.difficulty}
                  </span>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-slate-400 block uppercase font-mono tracking-wider">
                    {gm.title}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors leading-snug">
                    {gm.armenianTitle}
                  </h3>
                  <p className="text-xs text-slate-500 leading-normal line-clamp-3">
                    {gm.description}
                  </p>
                </div>
              </div>

              <button
                id={`play-game-${gm.id}`}
                onClick={() => startNewGame(gm.id)}
                className="w-full py-2 bg-slate-50 hover:bg-blue-600 text-slate-700 hover:text-white rounded-lg text-xs font-bold transition-all duration-150 flex items-center justify-center space-x-1.5 border border-slate-200 hover:border-blue-600 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Սկսել Խաղը</span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        /* 2. ACTIVE GAME PLAYING STATE */
        <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 max-w-xl mx-auto space-y-6">
          {/* Game Playing Header */}
          <div className="flex justify-between items-center gap-4 border-b border-slate-100 pb-4">
            <button
               id="back-to-dashboard"
               onClick={() => {
                 sounds.playClick();
                 setActiveGame(null);
                 if (timerRef.current) clearInterval(timerRef.current);
               }}
               className="px-3 py-1 bg-slate-55/95 bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 rounded-md text-xs font-bold flex items-center space-x-1 border border-slate-200 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Ցանկ</span>
            </button>

            {/* Title */}
            <h2 className="text-xs font-bold text-slate-700 max-w-[200px] truncate uppercase tracking-wide">
              {gameMetaData.find((gm) => gm.id === activeGame)?.armenianTitle}
            </h2>

            {/* Score and Hearts */}
            <div className="flex items-center space-x-3 text-xs font-bold font-mono">
              <span className="px-2 py-0.5 bg-amber-50 border border-amber-200 rounded-md text-amber-700 flex items-center space-x-1">
                <Gem className="w-3.5 h-3.5" />
                <span>+{score}</span>
              </span>

              {/* Heart displays */}
              <div className="flex items-center space-x-0.5 text-rose-550">
                {[1, 2, 3].map((h) => (
                  <Heart
                    key={h}
                    className={`w-4 h-4 ${h <= hearts ? "fill-rose-500 text-rose-510" : "text-slate-200"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Progress Bar with Streak display */}
          <div className="space-y-1">
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 transition-all duration-300"
                style={{ width: `${getPercentage()}%` }}
              />
            </div>
            <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold font-mono">
              <span>ՀԱՐՑ {currentIndex + 1} / {
                activeGame === 1 ? game1Items.length :
                activeGame === 2 ? game2Items.length :
                activeGame === 3 ? game3Items.length :
                activeGame === 4 ? game4Items.length :
                activeGame === 5 ? game5Items.length : game6Items.length
              }</span>
              {currentStreak > 1 && (
                <span className="text-orange-600 flex items-center space-x-0.5 animate-pulse bg-orange-50 border border-orange-150 px-1.5 py-0.5 rounded-sm font-mono text-[9px]">
                  <Flame className="w-3 h-3 fill-orange-550 text-orange-600" />
                  <span>STREAK: {currentStreak}</span>
                </span>
              )}
            </div>
          </div>

          {/* GAME COMPLETION / GAME OVER BLOCK */}
          {isGameFinished || hearts <= 0 ? (
            <div className="text-center py-6 space-y-6">
              <div className="mx-auto w-14 h-14 bg-gradient-to-tr from-amber-500 to-amber-300 rounded-xl flex items-center justify-center text-white shadow-xs">
                {hearts > 0 ? <Trophy className="w-7 h-7" /> : <XCircle className="w-7 h-7 text-white" />}
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900">
                  {hearts > 0 ? "Ամանորյա Փառահեղ Ավարտ!" : "Խաղն Ավարտվեց!"}
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  {hearts > 0
                    ? `Շնորհավորում ենք: Դուք հաջողությամբ յուրացրեցիք այս խաղը և հավաքեցիք ${score} միավոր:`
                    : "Մի՛ հուսահատվեք: Կրկին կարդացեք տեսությունը և փորձեք նորից:"}
                </p>
              </div>

              {/* High Score Celebration */}
              <div className="inline-flex flex-col items-center bg-slate-50 border border-slate-200 rounded-lg p-4 min-w-[200px] space-y-1">
                <span className="text-[9px] font-bold font-mono uppercase text-slate-400">Վաստակած Միավորներ</span>
                <span className="text-2xl font-bold text-slate-800 font-mono">+{score}</span>
                {currentStreak > 2 && (
                  <div className="text-[10px] font-bold text-orange-600 font-mono">
                    Streak Bonus: +{currentStreak * 5}
                  </div>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  id="btn-restart-finished"
                  onClick={() => startNewGame(activeGame)}
                  className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs transition-colors inline-flex items-center justify-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Կրկին խաղալ</span>
                </button>
                <button
                  id="btn-quit-finished"
                  onClick={() => {
                    sounds.playClick();
                    setActiveGame(null);
                  }}
                  className="px-5 py-2 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-colors cursor-pointer"
                >
                  Ցանկ
                </button>
              </div>
            </div>
          ) : (
            /* GAMEPLAY MODES PANEL */
            <div className="space-y-5">
              {/* Question Screen */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-250 relative space-y-2 overflow-hidden">
                {/* Clock indicator for Game 6 */}
                {activeGame === 6 && (
                  <div className="absolute top-2.5 right-2.5 flex items-center space-x-1 px-2 py-0.5 bg-orange-100 border border-orange-200 text-orange-700 font-mono text-[10px] font-bold rounded">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{timeLeft} վրկ</span>
                  </div>
                )}

                <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider font-mono">
                  {activeGame === 2 ? "Միացրու Դերանունները" : activeGame === 3 ? "Փոխակերպիր Հրամանը" : activeGame === 4 ? "Գտիր Ճիշտ Շեշտը" : activeGame === 5 ? "Վերլուծիր կոնտեքստը" : "Թարգմանիր"}
                </span>

                <h4 className="text-sm font-bold text-slate-950 leading-relaxed pr-24">
                  {activeGame === 1 && game1Items[currentIndex].armenian}
                  {activeGame === 2 && (
                    <span className="font-mono text-sm bg-teal-50 text-teal-800 px-3 py-1 rounded border border-teal-200 inline-block mt-1">
                      {game2Items[currentIndex].input}
                    </span>
                  )}
                  {activeGame === 3 && (
                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-400 font-bold uppercase font-mono">Դրական հրամայական՝</div>
                      <div className="font-mono text-sm font-bold text-blue-700 bg-blue-50 border border-blue-200/50 px-2 py-1 rounded inline-block">
                        {game3Items[currentIndex].positiveForm}
                      </div>
                      <div className="text-xs text-slate-500 italic mt-1 font-medium">
                        ({game3Items[currentIndex].armenian})
                      </div>
                    </div>
                  )}
                  {activeGame === 4 && (
                    <div className="space-y-1">
                      <div className="text-[10px] text-slate-400 font-bold uppercase font-mono">Տրված է՝</div>
                      <div className="text-xs font-semibold text-slate-800">{game4Items[currentIndex].armenian}</div>
                    </div>
                  )}
                  {activeGame === 5 && (
                    <div className="space-y-2">
                      <div className="font-mono text-xs bg-sky-50 text-sky-800 p-2 rounded border border-sky-100 font-semibold">
                        {game5Items[currentIndex].context}
                      </div>
                      <div className="text-xs text-slate-700 font-medium leading-relaxed">
                        {game5Items[currentIndex].question}
                      </div>
                    </div>
                  )}
                  {activeGame === 6 && (
                    <div className="space-y-2">
                      <div className="text-slate-800 font-bold text-xs leading-relaxed">
                        {game6Items[currentIndex].question}
                      </div>
                    </div>
                  )}
                </h4>
              </div>

              {/* Dynamic Game Modes Inputs */}
              {/* GAME 1: ORDER BLOCK MIXER */}
              {activeGame === 1 && (
                <div className="space-y-4">
                  {/* Selected Answer Slot */}
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 min-h-[60px] flex flex-wrap gap-2 items-center justify-center relative">
                    {selectedAnswers.length === 0 ? (
                      <span className="text-[11px] text-slate-400 font-medium italic">
                        Սեղմիր ներքևի բառերին հաջորդականությամբ
                      </span>
                    ) : (
                      selectedAnswers.map((word, index) => (
                        <button
                          key={index}
                          id={`sel-block-${index}`}
                          onClick={() => handleBlockClick(word)}
                          className="px-3 py-1 bg-blue-600 text-white font-mono font-bold text-xs rounded hover:bg-rose-600 border border-blue-600 hover:border-rose-600 shadow-xs transition-all animate-fade-in cursor-pointer"
                        >
                          {word}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Word Block Pools */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {game1Items[currentIndex].blocks.map((word) => {
                      const isSelected = selectedAnswers.includes(word);
                      return (
                        <button
                          key={word}
                          id={`pool-block-${word}`}
                          onClick={() => handleBlockClick(word)}
                          disabled={isSelected}
                          className={`px-3 py-1.5 rounded text-xs font-mono font-bold border transition-all duration-150 ${
                            isSelected
                              ? "bg-slate-100 text-slate-300 border-slate-200 pointer-events-none"
                              : "bg-white text-slate-750 hover:text-blue-600 border border-slate-200 hover:border-blue-400 shadow-xs cursor-pointer active:scale-95"
                          }`}
                        >
                          {word}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* GAME 2: MORPHER MULTIPLE CHOICE */}
              {activeGame === 2 && (
                <div className="grid grid-cols-1 gap-1.5">
                  {game2Items[currentIndex].options.map((opt) => {
                    const isSelected = selectedChoice === opt;
                    const isCorrect = opt === game2Items[currentIndex].correctAnswer;
                    return (
                      <button
                        key={opt}
                        id={`mor-opt-${opt}`}
                        onClick={() => verifyMultipleChoice(opt)}
                        disabled={feedback?.isAnswered}
                        className={`w-full text-left p-3 rounded-lg font-mono text-xs font-bold border transition-all ${
                          feedback?.isAnswered
                            ? isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                              : isSelected
                              ? "bg-rose-50 border-rose-300 text-rose-800"
                              : "bg-slate-50 border-slate-150 text-slate-400"
                            : "bg-white hover:bg-slate-55 hover:bg-slate-50/70 border-slate-200 hover:border-blue-400 text-slate-800 cursor-pointer"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* GAME 3: POS -> NEG TRANSFORMER */}
              {activeGame === 3 && (
                <div className="grid grid-cols-1 gap-1.5">
                  {game3Items[currentIndex].options.map((opt) => {
                    const isSelected = selectedChoice === opt;
                    const isCorrect = opt === game3Items[currentIndex].correctAnswer;
                    return (
                      <button
                        key={opt}
                        id={`trans-opt-${opt}`}
                        onClick={() => verifyMultipleChoice(opt)}
                        disabled={feedback?.isAnswered}
                        className={`w-full text-left p-3 rounded-lg font-mono text-xs font-bold border transition-all ${
                          feedback?.isAnswered
                            ? isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                              : isSelected
                              ? "bg-rose-50 border-rose-300 text-rose-800"
                              : "bg-slate-50 border-slate-150 text-slate-400"
                            : "bg-white hover:bg-slate-50/70 border-slate-200 hover:border-blue-400 text-slate-800 cursor-pointer"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* GAME 4: ACCENT DETECTIVE */}
              {activeGame === 4 && (
                <div className="grid grid-cols-1 gap-1.5">
                  {game4Items[currentIndex].options.map((opt) => {
                    const isSelected = selectedChoice === opt;
                    const isCorrect = opt === game4Items[currentIndex].correctAnswer;
                    return (
                      <button
                        key={opt}
                        id={`acc-opt-${opt}`}
                        onClick={() => verifyMultipleChoice(opt)}
                        disabled={feedback?.isAnswered}
                        className={`w-full text-left p-3 rounded-lg font-mono text-xs font-bold border transition-all ${
                          feedback?.isAnswered
                            ? isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                              : isSelected
                              ? "bg-rose-50 border-rose-300 text-rose-800"
                              : "bg-slate-50 border-slate-150 text-slate-400"
                            : "bg-white hover:bg-slate-50/75 border-slate-200 hover:border-blue-400 text-slate-700 cursor-pointer"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* GAME 5: CONTEXT RESOLVER */}
              {activeGame === 5 && (
                <div className="grid grid-cols-1 gap-1.5">
                  {game5Items[currentIndex].options.map((opt) => {
                    const isSelected = selectedChoice === opt;
                    const isCorrect = opt === game5Items[currentIndex].correctAnswer;
                    return (
                      <button
                        key={opt}
                        id={`cont-opt-${opt}`}
                        onClick={() => verifyMultipleChoice(opt)}
                        disabled={feedback?.isAnswered}
                        className={`w-full text-left p-3 rounded-lg text-xs border font-medium transition-all ${
                          feedback?.isAnswered
                            ? isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                              : isSelected
                              ? "bg-rose-50 border-rose-300 text-rose-800"
                              : "bg-slate-50 border-slate-150 text-slate-400"
                            : "bg-white hover:bg-slate-50 border-slate-200 hover:border-blue-400 text-slate-850 cursor-pointer"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* GAME 6: ARENA QUIZ */}
              {activeGame === 6 && (
                <div className="grid grid-cols-1 gap-1.5">
                  {game6Items[currentIndex].options.map((opt) => {
                    const isSelected = selectedChoice === opt;
                    const isCorrect = opt === game6Items[currentIndex].correctAnswer;
                    return (
                      <button
                        key={opt}
                        id={`quiz-opt-${opt}`}
                        onClick={() => verifyMultipleChoice(opt)}
                        disabled={feedback?.isAnswered}
                        className={`w-full text-left p-3 rounded-lg text-xs border font-medium transition-all ${
                          feedback?.isAnswered
                            ? isCorrect
                              ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                              : isSelected
                              ? "bg-rose-50 border-rose-300 text-rose-800"
                              : "bg-slate-50 border-slate-150 text-slate-400"
                            : "bg-white hover:bg-slate-50 border-slate-200 hover:border-blue-400 text-slate-850 cursor-pointer"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* HELP & ANSWER FEEDBACK POPUP SECTION */}
              <div className="space-y-4 pt-1">
                {/* Visual feedback notice */}
                {feedback?.isAnswered && (
                  <div
                    className={`p-4 rounded-lg border text-xs leading-relaxed space-y-2.5 animate-fade-in ${
                      feedback.isCorrect
                        ? "bg-emerald-50/70 border-emerald-200 text-emerald-800"
                        : "bg-rose-50/70 border-rose-200 text-rose-800"
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold uppercase tracking-wider text-[10px]">
                      {feedback.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>ՃԻՇՏ Է! (+10 Միավոր)</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          <span>ՍԽԱԼ Է (Կորցրեցիք 1 կյանք)</span>
                        </>
                      )}
                    </div>
                    {/* Add spanish pronunciation block readout */}
                    {feedback.isCorrect && (
                      <div className="flex items-center space-x-2 italic font-mono bg-emerald-100/30 border border-emerald-250/20 px-2 py-0.5 rounded-sm w-fit text-[11px]">
                        <span>Արտասանություն՝</span>
                        <button
                          id="btn-pronounce-feedback"
                          onClick={() => {
                            if (activeGame === 1) speakSpanish(game1Items[currentIndex].displaySequence);
                            else if (activeGame === 3) speakSpanish(game3Items[currentIndex].correctAnswer);
                            else if (activeGame === 4) speakSpanish(game4Items[currentIndex].correctAnswer);
                          }}
                          className="hover:underline flex items-center space-x-1 font-bold text-blue-700 cursor-pointer"
                        >
                          <span>🔉 Լսել</span>
                        </button>
                      </div>
                    )}
                    <p className="font-medium text-slate-650 mt-1">
                      {activeGame === 1 && game1Items[currentIndex].tip}
                      {activeGame === 2 && game2Items[currentIndex].explanation}
                      {activeGame === 3 && game3Items[currentIndex].explanation}
                      {activeGame === 4 && game4Items[currentIndex].explanation}
                      {activeGame === 5 && game5Items[currentIndex].explanation}
                      {activeGame === 6 && game6Items[currentIndex].explanation}
                    </p>
                  </div>
                )}

                {/* Primary Action Buttons: Help and Verify/Next */}
                <div className="flex gap-2">
                  {!feedback?.isAnswered && activeGame === 1 && (
                    <button
                      id="btn-verify-g1"
                      onClick={verifyGame1}
                      disabled={selectedAnswers.length === 0}
                      className={`flex-1 py-2 text-white font-bold rounded-lg text-xs shadow-xs transition-colors cursor-pointer ${
                        selectedAnswers.length === 0
                          ? "bg-slate-100 border border-slate-200 cursor-not-allowed text-slate-400"
                          : "bg-blue-600 border border-blue-600 hover:bg-blue-700"
                      }`}
                    >
                      Ստուգել
                    </button>
                  )}

                  {feedback?.isAnswered && (
                    <button
                      id="btn-next-question"
                      onClick={nextQuestion}
                      className="flex-1 py-2 bg-slate-900 border border-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center space-x-1 shadow-xs cursor-pointer"
                    >
                      <span>Շարունակել</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}

                  {!feedback?.isAnswered && (
                    <button
                      id="btn-toggle-hint"
                      onClick={() => {
                        sounds.playClick();
                        setShowHint(!showHint);
                      }}
                      className="px-4 py-2 bg-amber-50 hover:bg-amber-100/70 text-amber-800 font-bold rounded-lg text-xs transition-colors border border-amber-200/70 flex items-center space-x-1 shrink-0 cursor-pointer"
                    >
                      <HelpCircle className="w-4 h-4" />
                      <span>{showHint ? "Ծածկել հուշումը" : "Հուշում"}</span>
                    </button>
                  )}
                </div>

                {/* Hint Details Panel */}
                {showHint && !feedback?.isAnswered && (
                  <div className="p-3 bg-amber-50/50 border border-amber-200 rounded-lg text-[11px] text-amber-900 leading-relaxed animate-fade-in flex items-start space-x-2 font-medium">
                    <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="block font-bold mb-0.5">Կանոնի Օգնություն՝</strong>
                      {activeGame === 1 && game1Items[currentIndex].tip}
                      {activeGame === 2 && "Երբ le-ն կամ les-ը գալիս է lo-ից կամ la-ից առաջ, այն վերափոխվում է SE-ի։"}
                      {activeGame === 3 && "Դրական հրամայականում դերանունները կպչում են վերջում, իսկ բացասականում (No -ով սկսվող) դրանք դրվում են բայից առաջ, առանձին։"}
                      {activeGame === 4 && "Դերանունները կպչելիս երկարացնում են բառը: Բնական շեշտի վայրը պահելու համար ավելացվում է գրավոր շեշտ (á, í, ó):"}
                      {activeGame === 5 && "Փորձեք հիշել՝ 'se'-ն փոխարինում է անուղղակի դերանվանը (ում՝ Carlos-ին, երեխաներին), իսկ 'lo/la/los'-ը ուղղակի դերանվանը (ինչը՝ գիրքը, գրքերը)։"}
                      {activeGame === 6 && "Այս հարցը ամփոփում է ողջ քերականական կանոնները: Ուշադիր կարդացեք բոլոր տարբերակները:"}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
