import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Type,
} from 'lucide-react';
import type { BookItem } from '../data/books';
import { BookCoverArtwork } from './Illustrations';

interface BookReaderProps {
  book: BookItem;
  isSaved: boolean;
  progress: number;
  onToggleSave: (bookId: string) => void;
  onUpdateProgress: (bookId: string, progress: number) => void;
  onBack: () => void;
}

type PaperTheme = 'cream' | 'mist' | 'night';
type FontScale = 'sm' | 'md' | 'lg';

export function BookReader({
  book,
  isSaved,
  progress,
  onToggleSave,
  onUpdateProgress,
  onBack,
}: BookReaderProps) {
  const [mode, setMode] = useState<'detail' | 'read'>('detail');
  const [sectionIdx, setSectionIdx] = useState(0);
  const [paperTheme, setPaperTheme] = useState<PaperTheme>('cream');
  const [fontScale, setFontScale] = useState<FontScale>('md');

  const currentSection = book.sections[sectionIdx] ?? book.sections[0];

  const handleOpenReader = () => {
    setMode('read');
    if (progress < 25) {
      onUpdateProgress(book.id, 25);
    }
  };

  const handleNextSection = () => {
    if (sectionIdx < book.sections.length - 1) {
      const next = sectionIdx + 1;
      setSectionIdx(next);
      const pct = Math.round(((next + 1) / book.sections.length) * 100);
      onUpdateProgress(book.id, Math.max(progress, pct));
    } else {
      onUpdateProgress(book.id, 100);
    }
  };

  const paperStyles: Record<PaperTheme, string> = {
    cream: 'bg-[#FAF5EB] text-[#2A1B0E] border-[#E6DAC6]',
    mist: 'bg-[#EEF5F4] text-[#172826] border-[#D2E2E0]',
    night: 'bg-[#1D1712] text-[#F5EDE2] border-[#382C21]',
  };

  const fontSizeClasses: Record<FontScale, string> = {
    sm: 'text-[15px] leading-7',
    md: 'text-[17px] leading-8',
    lg: 'text-[19px] leading-9',
  };

  if (mode === 'read') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto px-4 sm:px-6 py-6 pb-24"
      >
        {/* Reader Controls Top Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={() => setMode('detail')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2A1B0E] hover:text-[#A66A1E] transition-colors min-h-[44px] pr-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Book Details</span>
          </button>

          <div className="flex items-center gap-2">
            {/* Paper theme segmented buttons */}
            <div className="flex items-center bg-white/80 rounded-xl p-1 gap-1 border border-[#2A1B0E]/10">
              {(['cream', 'mist', 'night'] as PaperTheme[]).map((theme) => (
                <button
                  key={theme}
                  type="button"
                  onClick={() => setPaperTheme(theme)}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-semibold capitalize transition-colors cursor-pointer ${
                    paperTheme === theme
                      ? 'bg-[#A66A1E] text-white'
                      : 'text-[#4A321F] hover:bg-[#E6F0EF]'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>

            {/* Font size toggle */}
            <button
              type="button"
              onClick={() =>
                setFontScale((prev) =>
                  prev === 'sm' ? 'md' : prev === 'md' ? 'lg' : 'sm'
                )
              }
              aria-label="Cycle text size"
              className="min-h-[40px] min-w-[44px] px-3 rounded-xl bg-white/80 border border-[#2A1B0E]/10 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2A1B0E] hover:bg-white transition-colors cursor-pointer"
            >
              <Type className="w-3.5 h-3.5" />
              <span className="uppercase">{fontScale}</span>
            </button>
          </div>
        </div>

        {/* Reading Paper Card */}
        <article
          className={`rounded-3xl border p-6 sm:p-10 shadow-sm transition-colors duration-200 ${paperStyles[paperTheme]}`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs opacity-70 mb-3">
            <span>{book.title}</span>
            <span aria-hidden="true">·</span>
            <span>
              Section {sectionIdx + 1} of {book.sections.length}
            </span>
            <span aria-hidden="true">·</span>
            <span>{currentSection.readMinutes} min read</span>
          </div>

          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance mb-6">
            {currentSection.title}
          </h2>

          <div className={`space-y-5 ${fontSizeClasses[fontScale]}`}>
            {currentSection.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Section Navigation Footer */}
          <div className="mt-10 pt-6 border-t border-current/10 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              disabled={sectionIdx === 0}
              onClick={() => setSectionIdx((i) => Math.max(0, i - 1))}
              className="min-h-[44px] px-4 py-2 rounded-xl border border-current/20 text-sm font-semibold inline-flex items-center gap-1.5 disabled:opacity-35 hover:bg-current/5 transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <span className="text-xs font-semibold tabular-nums opacity-75">
              Progress: {progress}%
            </span>

            <button
              type="button"
              onClick={handleNextSection}
              className="min-h-[44px] px-5 py-2 rounded-xl bg-[#A66A1E] text-white text-sm font-semibold inline-flex items-center gap-1.5 hover:bg-[#875312] transition-colors cursor-pointer"
            >
              {sectionIdx < book.sections.length - 1 ? (
                <>
                  <span>Next Section</span>
                  <ChevronRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark Finished</span>
                </>
              )}
            </button>
          </div>
        </article>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24"
    >
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#2A1B0E] hover:text-[#A66A1E] transition-colors min-h-[44px] pr-3 mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Library</span>
      </button>

      <div className="bg-white/85 rounded-3xl p-6 sm:p-10 shadow-sm border border-[#2A1B0E]/8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-4 max-w-[240px] mx-auto md:mx-0 w-full">
          <div className="group">
            <div className="book-cover-3d rounded-r-xl rounded-l-[4px]">
              <BookCoverArtwork book={book} />
            </div>
          </div>
        </div>

        <div className="md:col-span-8 space-y-5">
          <div className="space-y-2">
            {/* Clean unboxed metadata per zero-pill discipline */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#6B4423]">
              <span>{book.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{book.year}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{book.pages} pages</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{book.rating} / 5 rating</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#2A1B0E] leading-tight text-balance">
              {book.title}
            </h1>
            <p className="text-base font-semibold text-[#A66A1E]">
              By {book.author}
            </p>
          </div>

          <p className="text-[15px] text-[#3F2A18] leading-relaxed">
            {book.synopsis}
          </p>

          {/* Progress indicator */}
          <div className="space-y-1.5 max-w-md">
            <div className="flex items-center justify-between text-xs font-semibold text-[#6B4423]">
              <span>Reading Companion Progress</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-[#E6F0EF] overflow-hidden">
              <div
                className="h-full bg-[#A66A1E] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleOpenReader}
              className="min-h-[46px] px-7 py-2.5 rounded-full bg-[#A66A1E] text-white font-semibold text-sm inline-flex items-center gap-2 hover:bg-[#875312] transition-colors shadow-sm cursor-pointer"
            >
              <BookOpen className="w-4 h-4" />
              <span>{progress > 0 ? 'Continue Reading' : 'Start Reading'}</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onToggleSave(book.id)}
              className={`min-h-[46px] px-6 py-2.5 rounded-full border-2 font-semibold text-sm inline-flex items-center gap-2 transition-colors cursor-pointer ${
                isSaved
                  ? 'border-[#2A1B0E] bg-[#2A1B0E] text-white'
                  : 'border-[#A66A1E]/40 text-[#2A1B0E] hover:border-[#A66A1E]'
              }`}
            >
              {isSaved ? (
                <>
                  <BookmarkCheck className="w-4 h-4 text-[#FBBF24]" />
                  <span>Saved to Shelf</span>
                </>
              ) : (
                <>
                  <Bookmark className="w-4 h-4" />
                  <span>Save to Shelf</span>
                </>
              )}
            </motion.button>
          </div>

          {/* Sections list */}
          <div className="pt-4 border-t border-[#2A1B0E]/10 space-y-2.5">
            <h3 className="text-sm font-bold text-[#2A1B0E]">
              Included Reader Guides
            </h3>
            <div className="divide-y divide-[#2A1B0E]/10">
              {book.sections.map((sec, idx) => (
                <button
                  key={sec.title}
                  type="button"
                  onClick={() => {
                    setSectionIdx(idx);
                    setMode('read');
                  }}
                  className="w-full min-h-[52px] py-3 flex items-center justify-between gap-4 text-left hover:bg-[#E6F0EF]/60 px-3 -mx-3 rounded-xl transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#2A1B0E]">
                      {sec.title}
                    </p>
                    <p className="text-xs text-[#6B4423] tabular-nums">
                      {sec.readMinutes} min read
                    </p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#A66A1E] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
