import React, { useState, useEffect } from "react";
import { sounds } from "./sound";
import TheoryPanel from "./TheoryPanel";
import GamesSuite from "./GamesSuite";
import { motion } from "motion/react";
import {
  BookOpen,
  Gamepad2,
  Volume2,
  VolumeX,
  Flame,
  Trophy,
  GraduationCap,
  Sparkles,
  RotateCcw,
  Compass,
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"theory" | "games">("theory");
  const [currentStreak, setCurrentStreak] = useState(0);
  const [totalScore, setTotalScore] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [rankInfo, setRankInfo] = useState({ title: "Սկսնակ", badge: "🌱" });
  const [forcedGameId, setForcedGameId] = useState<number | null>(null);

  // Load scores and streaks from localStorage
  useEffect(() => {
    try {
      const storedScore = localStorage.getItem("spanish_double_score");
      const storedStreak = localStorage.getItem("spanish_double_streak");
      const storedMute = localStorage.getItem("spanish_double_mute");

      if (storedScore) setTotalScore(parseInt(storedScore, 10));
      if (storedStreak) setCurrentStreak(parseInt(storedStreak, 10));
      if (storedMute) {
        const muted = storedMute === "true";
        setIsMuted(muted);
        if (muted) sounds.toggleMute();
      }
    } catch (e) {
      console.warn("Storage access not allowed in this environment", e);
    }
  }, []);

  // Update Rank based on total score
  useEffect(() => {
    if (totalScore >= 300) {
      setRankInfo({ title: "Իմպերատիվի Վարպետ (Imperative Master)", badge: "👑" });
    } else if (totalScore >= 180) {
      setRankInfo({ title: "Շեշտադրման Փորձագետ (Accent Expert)", badge: "🕵️‍♂️" });
    } else if (totalScore >= 80) {
      setRankInfo({ title: "Դերանունների Գիտնական (Pronoun Scholar)", badge: "📚" });
    } else {
      setRankInfo({ title: "Իսպաներենի Սկսնակ (Spanish Novice)", badge: "🌱" });
    }
  }, [totalScore]);

  const handleMuteToggle = () => {
    const nextMuted = sounds.toggleMute();
    setIsMuted(nextMuted);
    sounds.playClick();
    try {
      localStorage.setItem("spanish_double_mute", String(nextMuted));
    } catch (_) {}
  };

  const incrementStreak = () => {
    const nextStreak = currentStreak + 1;
    setCurrentStreak(nextStreak);
    try {
      localStorage.setItem("spanish_double_streak", String(nextStreak));
    } catch (_) {}
  };

  const resetStreak = () => {
    setCurrentStreak(0);
    try {
      localStorage.setItem("spanish_double_streak", "0");
    } catch (_) {}
  };

  const addScore = (points: number) => {
    const nextScore = totalScore + points;
    setTotalScore(nextScore);
    try {
      localStorage.setItem("spanish_double_score", String(nextScore));
    } catch (_) {}
  };

  const resetAllProgress = () => {
    sounds.playClick();
    if (confirm("Ցանկանո՞ւմ եք զրոյացնել ողջ առաջընթացը և միավորները:")) {
      setTotalScore(0);
      setCurrentStreak(0);
      try {
        localStorage.setItem("spanish_double_score", "0");
        localStorage.setItem("spanish_double_streak", "0");
      } catch (_) {}
      sounds.playFailure();
    }
  };

  const handleQuickPlay = (gameId: number) => {
    setForcedGameId(gameId);
    setActiveTab("games");
    sounds.playUpgrade();
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans pb-16 selection:bg-blue-100 selection:text-blue-900">
      {/* HEADER SECTION */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 backdrop-blur-md bg-white/95 shadow-xs">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm font-bold text-xl font-display">
              Es
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight text-slate-800 flex items-center gap-1.5">
                <span>Իսպաներեն. Imperativo + 2 Դերանուն</span>
              </h1>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">
                me/te/le/nos/os/les + lo/la/los/las
              </p>
            </div>
          </div>

          {/* Quick Stats Dashboard */}
          <div className="flex items-center space-x-4">
            {/* XP Score Badge */}
            <div className="bg-white border border-slate-200 rounded-lg px-3 py-1 flex items-center space-x-2 shadow-xs">
              <Trophy className="w-4 h-4 text-amber-500" />
              <div className="text-left font-mono leading-none">
                <span className="text-[9px] text-slate-400 block font-bold uppercase">Միավորներ</span>
                <span className="text-xs font-bold text-slate-700">{totalScore} XP</span>
              </div>
            </div>

            {/* Streak Counter */}
            <div className="bg-white border border-slate-200 rounded-lg px-3 py-1 flex items-center space-x-2 shadow-xs">
              <Flame className="w-4 h-4 text-orange-500 fill-orange-50" />
              <div className="text-left font-mono leading-none">
                <span className="text-[9px] text-slate-400 block font-bold uppercase">Կրակ</span>
                <span className="text-xs font-bold text-slate-700">{currentStreak}</span>
              </div>
            </div>

            {/* Sound Control */}
            <button
              id="sound-toggle-btn"
              onClick={handleMuteToggle}
              title={isMuted ? "Միացնել ձայնը" : "Անջատել ձայնը"}
              className={`p-2 rounded-lg border transition-all cursor-pointer ${
                isMuted
                  ? "bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100"
                  : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* DASHBOARD HERO CARDS SECTION */}
      <main className="max-w-6xl mx-auto px-6 mt-8 space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-stretch justify-between gap-6 overflow-hidden relative"
        >
          {/* Rank Badge Indicator */}
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4.5">
            <div className="text-4xl bg-slate-50 border border-slate-200 w-16 h-16 rounded-xl flex items-center justify-center shadow-inner shrink-0">
              {rankInfo.badge}
            </div>
            <div className="text-center sm:text-left space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest font-mono">Ձեր Կոչումը</span>
              <h2 className="text-lg font-bold text-slate-850">{rankInfo.title}</h2>
              <p className="text-xs text-slate-500">
                Կատարեք վարժություններ և ուղղեք ձեր կոչումը Իմպերատիվի Վարպետության:
              </p>
            </div>
          </div>

          <div className="border-t md:border-t-0 md:border-l border-slate-150 pt-6 md:pt-0 md:pl-6 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
            <div className="text-center sm:text-left">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Արագ Գործողություններ</div>
              <div className="flex gap-2 mt-2">
                <button
                  id="reset-progress-btn"
                  onClick={resetAllProgress}
                  className="px-3.5 py-2 bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-200 text-xs font-semibold text-slate-500 hover:text-rose-600 rounded-lg transition-all cursor-pointer flex items-center space-x-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Զրոյացնել Միավորները</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* INTERACTIVE NAVIGATION TAB ROW */}
        <div className="flex border-b border-slate-200 gap-6">
          <button
            id="tab-theory-btn"
            onClick={() => {
              sounds.playClick();
              setActiveTab("theory");
            }}
            className={`pb-3 px-1 font-medium text-sm transition-all focus:outline-hidden relative cursor-pointer ${
              activeTab === "theory"
                ? "text-blue-600 font-bold border-b-2 border-blue-600"
                : "text-slate-500 hover:text-blue-600"
            }`}
          >
            <span className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4" />
              <span>Ամբողջ Տեսությունը (Theory Book)</span>
            </span>
          </button>

          <button
            id="tab-games-btn"
            onClick={() => {
              sounds.playClick();
              setActiveTab("games");
            }}
            className={`pb-3 px-1 font-medium text-sm transition-all focus:outline-hidden relative cursor-pointer ${
              activeTab === "games"
                ? "text-blue-600 font-bold border-b-2 border-blue-600"
                : "text-slate-500 hover:text-blue-600"
            }`}
          >
            <span className="flex items-center space-x-2">
              <Gamepad2 className="w-4 h-4" />
              <span>🎮 6 Ինտերակտիվ Խաղեր (Games Room)</span>
            </span>
          </button>
        </div>

        {/* Dynamic Panel Mounting */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="min-h-[400px]"
        >
          {activeTab === "theory" ? (
            <TheoryPanel onQuickPlay={handleQuickPlay} />
          ) : (
            <GamesSuite
              currentStreak={currentStreak}
              onIncrementStreak={incrementStreak}
              onResetStreak={resetStreak}
              onAddScore={addScore}
              forcedGameId={forcedGameId}
              clearForcedGameId={() => setForcedGameId(null)}
            />
          )}
        </motion.div>
      </main>
    </div>
  );
}
