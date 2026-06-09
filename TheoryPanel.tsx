import React, { useState } from "react";
import { theoryChapters, TheoryChapter } from "./theoryData";
import { sounds } from "./sound";
import { BookOpen, Search, Volume2, Sparkles, ArrowRight, HelpCircle } from "lucide-react";

interface TheoryPanelProps {
  onQuickPlay: (gameId: number) => void;
}

export default function TheoryPanel({ onQuickPlay }: TheoryPanelProps) {
  const [activeChapterId, setActiveChapterId] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("Բոլորը");

  // Filter keys for easy browsing
  const tags = ["Բոլորը", "Դերանուններ", "Հերթականություն", "se-կանոն", "Շեշտադրում", "Բայեր"];

  const getTagForChapter = (chapter: TheoryChapter): string => {
    if (chapter.id === 1 || chapter.id === 10) return "Դերանուններ";
    if (chapter.id === 2 || chapter.id === 11) return "Հերթականություն";
    if (chapter.id === 3 || chapter.id === 4) return "se-կանոն";
    if (chapter.id === 5 || chapter.id === 12) return "Շեշտադրում";
    if (chapter.id === 6 || chapter.id === 7 || chapter.id === 8 || chapter.id === 9) return "Բայեր";
    return "Բոլորը";
  };

  const speakSpanish = (text: string) => {
    sounds.playClick();
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      // Extract only Spanish words
      const cleanedText = text.replace(/[^a-zA-ZáéíóúüñÁÉÍÓÚÜÑ\s]/g, "").trim();
      const utterance = new SpeechSynthesisUtterance(cleanedText);
      utterance.lang = "es-ES";
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("Speech synthesis is not supported in this browser.");
    }
  };

  const filteredChapters = theoryChapters.filter((ch) => {
    const tag = getTagForChapter(ch);
    const matchesTag = selectedTag === "Բոլորը" || tag === selectedTag;
    const matchesSearch =
      ch.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ch.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ch.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTag && matchesSearch;
  });

  const activeChapter = theoryChapters.find((ch) => ch.id === activeChapterId) || theoryChapters[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT COLUMN: NAVIGATION & SEARCH (5 cols) */}
      <div className="lg:col-span-5 space-y-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Փնտրել տեսության մեջ..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800"
            />
          </div>

          {/* Tag Selector */}
          <div className="flex flex-wrap gap-1">
            {tags.map((tag) => (
              <button
                key={tag}
                id={`tag-btn-${tag}`}
                onClick={() => {
                  sounds.playClick();
                  setSelectedTag(tag);
                }}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors duration-150 cursor-pointer ${
                  selectedTag === tag
                    ? "bg-blue-600 text-white"
                    : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Chapters List */}
        <div className="bg-white rounded-lg p-4 shadow-sm border border-slate-200 space-y-2 max-h-[500px] overflow-y-auto custom-scrollbar">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">
            Դասեր ({filteredChapters.length})
          </h3>
          {filteredChapters.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-sm">Ոչինչ չի գտնվել:</div>
          ) : (
            filteredChapters.map((ch) => (
              <button
                key={ch.id}
                id={`chapter-item-${ch.id}`}
                onClick={() => {
                  sounds.playClick();
                  setActiveChapterId(ch.id);
                }}
                className={`w-full text-left p-3 rounded-lg transition-all duration-200 flex items-start space-x-3 group cursor-pointer ${
                  activeChapterId === ch.id
                    ? "bg-blue-50/70 border-l-4 border-blue-600 pl-2 text-blue-900"
                    : "hover:bg-slate-50 border-l-4 border-transparent pl-2 text-slate-700"
                }`}
              >
                <div
                  className={`p-1.5 rounded-md shrink-0 ${
                    activeChapterId === ch.id ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h4 className="font-bold text-sm line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {ch.title}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">{ch.description}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: CHAPTER CONTENT & VIEWER (7 cols) */}
      <div className="lg:col-span-7 bg-white rounded-lg p-6 shadow-sm border border-slate-200 min-h-[500px] flex flex-col justify-between">
        <div className="space-y-6">
          {/* Header */}
          <div className="border-b border-slate-200 pb-4">
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-sm uppercase tracking-wider">
                  Դաս {activeChapter.id}
                </span>
                <h2 className="text-lg font-bold text-slate-900 mt-2.5 leading-tight">{activeChapter.title}</h2>
              </div>
              <button
                id="chapter-play-shortcut"
                onClick={() => {
                  // Connect chapter to specific game, or default to general quiz (Game 6)
                  let targetGame = 6;
                  if (activeChapter.id === 1 || activeChapter.id === 2 || activeChapter.id === 11) targetGame = 1;
                  else if (activeChapter.id === 3 || activeChapter.id === 4) targetGame = 2;
                  else if (activeChapter.id === 6 || activeChapter.id === 7) targetGame = 3;
                  else if (activeChapter.id === 5 || activeChapter.id === 12) targetGame = 4;
                  else if (activeChapter.id === 10) targetGame = 5;
                  
                  onQuickPlay(targetGame);
                }}
                className="inline-flex items-center space-x-1 px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 rounded-md text-xs font-semibold border border-emerald-200 transition-all duration-200 hover:shadow-xs cursor-pointer"
              >
                <span>Խաղալ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-2 italic font-medium">{activeChapter.description}</p>
          </div>

          {/* Lesson Content Render */}
          <div className="prose prose-slate max-w-none text-slate-700 text-xs leading-relaxed space-y-4">
            {activeChapter.content.split("\n\n").map((para, idx) => {
              // Standard rendering of items
              if (para.startsWith("* ")) {
                return (
                  <ul key={idx} className="list-disc pl-5 space-y-1 my-2">
                    {para.split("\n").map((li, liIdx) => (
                      <li key={liIdx} className="text-slate-600">
                        {li.replace("* ", "")}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="whitespace-pre-line my-2">
                  {para.split("**").map((text, partIdx) => {
                    // Highlight bold tokens nicely
                    if (partIdx % 2 === 1) {
                      return (
                        <strong key={partIdx} className="text-slate-950 font-bold bg-amber-50 px-1 rounded-xs border border-amber-200">
                          {text}
                        </strong>
                      );
                    }
                    return text;
                  })}
                </p>
              );
            })}
          </div>

          {/* Pronoun Table Component Helper (Section 1) */}
          {activeChapter.pronounTable && (
            <div className="overflow-x-auto border border-slate-200 rounded-lg mt-4">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-3 font-semibold text-slate-600 uppercase text-[10px] tracking-wider">Իսպաներեն</th>
                    <th className="p-3 font-semibold text-slate-600 uppercase text-[10px] tracking-wider">Հայերեն</th>
                    <th className="p-3 font-semibold text-slate-600 uppercase text-[10px] tracking-wider">Տեսակ</th>
                    <th className="p-3 font-semibold text-slate-600 uppercase text-[10px] tracking-wider">Հարց</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeChapter.pronounTable.map((p, i) => (
                    <tr key={i} className="hover:bg-slate-50 transition-colors">
                      <td className="p-3">
                        <button
                          id={`pron-speak-${p.pronoun}`}
                          onClick={() => speakSpanish(p.pronoun)}
                          className="font-mono text-blue-600 font-bold hover:underline inline-flex items-center space-x-1 cursor-pointer"
                        >
                          <span className={`px-2 py-0.5 rounded-xs text-[11px] border ${p.type === "indirect" ? "bg-cyan-50 border-cyan-200 text-cyan-800" : "bg-rose-50 border-rose-200 text-rose-800"}`}>
                            {p.pronoun}
                          </span>
                          <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                      </td>
                      <td className="p-3 text-slate-700 font-medium">{p.armenian}</td>
                      <td className="p-3">
                        <span className={`inline-block px-2 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider ${
                          p.type === "indirect" ? "bg-emerald-100 text-emerald-800" : "bg-purple-100 text-purple-800"
                        }`}>
                          {p.type === "indirect" ? "Անուղղակի (IOP)" : "Ուղիղ (DOP)"}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400 italic font-mono text-[10px]">{p.question}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Accent Breakdown (Beautiful visual helper for Section 1, 4, 5, 9) */}
          {activeChapter.examples && activeChapter.examples[0]?.breakdown && (
            <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 mt-4 space-y-4">
              <div className="flex items-center space-x-2 text-blue-700">
                <Sparkles className="w-4 h-4" />
                <h4 className="text-[10px] font-bold uppercase tracking-widest">Բառի Կազմության Գծապատկեր</h4>
              </div>
              
              <div className="flex flex-col md:flex-row items-center justify-around gap-4 py-2 border-y border-slate-200/65 my-1">
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 block mb-1 font-bold uppercase font-mono">Բայ / Verb</span>
                  <span className="px-3 py-1 bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold rounded-md font-mono">
                    {activeChapter.examples[0].breakdown.verb}
                  </span>
                </div>
                <span className="text-slate-400 font-black">+</span>
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 block mb-1 font-bold uppercase font-mono">Ինձ (IOP)</span>
                  <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-md font-mono">
                    {activeChapter.examples[0].breakdown.indirect}
                  </span>
                </div>
                <span className="text-slate-400 font-black">+</span>
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 block mb-1 font-bold uppercase font-mono">Դա (DOP)</span>
                  <span className="px-3 py-1 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold rounded-md font-mono">
                    {activeChapter.examples[0].breakdown.direct}
                  </span>
                </div>
                <span className="text-slate-400 font-black">=</span>
                <div className="text-center">
                  <span className="text-[10px] text-slate-400 block mb-1 font-bold uppercase font-mono">Արդյունք</span>
                  <button
                    id="speak-visual-breakdown"
                    onClick={() => speakSpanish(activeChapter.examples![0].spanish)}
                    className="px-3.5 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-md shadow-xs hover:bg-blue-700 transition-colors font-mono inline-flex items-center space-x-1.5 cursor-pointer"
                  >
                    <span>{activeChapter.examples[0].spanish}</span>
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-xs text-slate-600 text-center font-medium">
                Թարգմանություն՝ <strong className="text-slate-800 border-b border-dashed border-slate-300 pb-0.5">{activeChapter.examples[0].breakdown.meaning || activeChapter.examples[0].armenian}</strong>
              </div>
            </div>
          )}

          {/* Key Accent Rules List (Section 3, 12, etc.) */}
          {activeChapter.keyRules && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
              {activeChapter.keyRules.map((kr, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-50 border border-slate-200 flex items-start space-x-2.5">
                  <span className="mt-1.5 h-2 w-2 rounded-full bg-blue-500 shrink-0" />
                  <div>
                    <button
                      id={`kr-speak-${idx}`}
                      onClick={() => speakSpanish(kr.rule)}
                      className="font-mono text-xs font-bold text-blue-700 hover:underline text-left flex items-center space-x-1 cursor-pointer"
                    >
                      <span>{kr.rule}</span>
                      <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                    <p className="text-xs text-slate-500 mt-1 font-medium">{kr.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Positive vs Negative Comparison Tables (Section 7) */}
          {activeChapter.comparisonTable && (
            <div className="overflow-x-auto border border-slate-200 rounded-lg mt-4">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="p-3 font-semibold text-blue-900 bg-blue-50/50 uppercase text-[10px] tracking-wider">Դրական (Affirmative)</th>
                    <th className="p-3 font-semibold text-slate-600 bg-blue-50/10 uppercase text-[10px] tracking-wider">Հայերեն</th>
                    <th className="p-3 font-semibold text-rose-900 bg-rose-50/50 uppercase text-[10px] tracking-wider">Բացասական (Negative)</th>
                    <th className="p-3 font-semibold text-slate-600 bg-rose-50/10 uppercase text-[10px] tracking-wider">Հայերեն</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {activeChapter.comparisonTable.map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/70">
                      {/* Positive */}
                      <td className="p-3">
                        <button
                          id={`comp-speak-pos-${i}`}
                          onClick={() => speakSpanish(row.positive)}
                          className="text-blue-600 hover:underline inline-flex items-center space-x-1 text-left font-bold cursor-pointer"
                        >
                          <span>{row.positive}</span>
                          <Volume2 className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                      </td>
                      <td className="p-3 text-slate-700 font-sans font-medium text-xs">{row.posArmenian}</td>
                      {/* Negative */}
                      <td className="p-3">
                        <button
                          id={`comp-speak-neg-${i}`}
                          onClick={() => speakSpanish(row.negative)}
                          className="text-rose-600 hover:underline inline-flex items-center space-x-1 text-left font-bold cursor-pointer"
                        >
                          <span>{row.negative}</span>
                          <Volume2 className="w-3.5 h-3.5 text-slate-350" />
                        </button>
                      </td>
                      <td className="p-3 text-slate-500 font-sans text-xs">{row.negArmenian}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Simple Examples (standard rendering) */}
          {activeChapter.examples && !activeChapter.examples[0]?.breakdown && (
            <div className="space-y-2 mt-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 font-mono">Օրինակներ</h4>
              <div className="space-y-2">
                {activeChapter.examples.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors flex justify-between items-center"
                  >
                    <div className="space-y-0.5">
                      <button
                        id={`ex-speak-${idx}`}
                        onClick={() => speakSpanish(item.spanish)}
                        className="font-mono font-bold text-sm text-blue-700 hover:underline inline-flex items-center space-x-1.5 text-left cursor-pointer"
                      >
                        <span>{item.spanish}</span>
                        <Volume2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      </button>
                      <p className="text-xs text-slate-600 font-medium">{item.armenian}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer info help */}
        <div className="border-t border-slate-200 pt-4 mt-6 flex flex-col md:flex-row items-center justify-between text-[10px] text-slate-400 gap-2 font-medium">
          <span className="flex items-center space-x-1">
            <HelpCircle className="w-3.5 h-3.5 text-slate-300" />
            <span>Կարող եք սեղմել ցանկացած իսպաներեն բառ լսելու համար։</span>
          </span>
          <span>Իսպաներենի քերականական մոդուլ</span>
        </div>
      </div>
    </div>
  );
}
