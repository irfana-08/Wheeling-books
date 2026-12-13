import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Compass,
  LogOut,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import {
  BOOKS_CATALOG,
  type BookCategory,
  type BookItem,
  type UserAccount,
} from '../data/books';
import { BookCoverArtwork } from './Illustrations';
import { BookReader } from './BookReader';

type AppTab = 'discover' | 'harry-potter' | 'shelf' | 'account';

interface LibraryAppProps {
  user: UserAccount;
  onToggleSaveBook: (bookId: string) => void;
  onUpdateProgress: (bookId: string, progress: number) => void;
  onSignOut: () => void;
}

const CATEGORIES: ('All' | BookCategory)[] = [
  'All',
  'Harry Potter',
  'Fantasy',
  'Sci-Fi & Classics',
  'Self-Growth',
];

export function LibraryApp({
  user,
  onToggleSaveBook,
  onUpdateProgress,
  onSignOut,
}: LibraryAppProps) {
  const [activeTab, setActiveTab] = useState<AppTab>('discover');
  const [categoryFilter, setCategoryFilter] = useState<'All' | BookCategory>(
    'All'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOOKS_CATALOG.filter((book) => {
      if (activeTab === 'harry-potter' && book.category !== 'Harry Potter') {
        return false;
      }
      if (activeTab === 'shelf' && !user.savedBookIds.includes(book.id)) {
        return false;
      }
      if (
        activeTab === 'discover' &&
        categoryFilter !== 'All' &&
        book.category !== categoryFilter
      ) {
        return false;
      }
      if (q) {
        return (
          book.title.toLowerCase().includes(q) ||
          book.author.toLowerCase().includes(q) ||
          book.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeTab, categoryFilter, searchQuery, user.savedBookIds]);

  const featuredBook = BOOKS_CATALOG[0]; // Harry Potter and the Philosopher's Stone

  const handleTabSwitch = (tab: AppTab) => {
    setSelectedBook(null);
    setActiveTab(tab);
  };

  return (
    <div className="min-h-[100dvh] bg-[#E6F0EF] text-[#2A1B0E] flex flex-col">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#E6F0EF]/92 backdrop-blur-md border-b border-[#2A1B0E]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleTabSwitch('discover')}
            className="font-display text-xl font-extrabold tracking-tight text-[#A66A1E] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Wheeling Books
          </button>

          {/* Zone 2: Clean Text Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#4A321F]">
            <button
              type="button"
              onClick={() => handleTabSwitch('discover')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'discover' && !selectedBook
                  ? 'border-[#A66A1E] text-[#2A1B0E] font-semibold'
                  : 'border-transparent hover:text-[#2A1B0E]'
              }`}
            >
              Discover
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('harry-potter')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'harry-potter' && !selectedBook
                  ? 'border-[#A66A1E] text-[#2A1B0E] font-semibold'
                  : 'border-transparent hover:text-[#2A1B0E]'
              }`}
            >
              Harry Potter
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('shelf')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'shelf' && !selectedBook
                  ? 'border-[#A66A1E] text-[#2A1B0E] font-semibold'
                  : 'border-transparent hover:text-[#2A1B0E]'
              }`}
            >
              My Shelf ({user.savedBookIds.length})
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('account')}
              className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                activeTab === 'account' && !selectedBook
                  ? 'border-[#A66A1E] text-[#2A1B0E] font-semibold'
                  : 'border-transparent hover:text-[#2A1B0E]'
              }`}
            >
              Account
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-[40px] px-4 py-2 rounded-full bg-[#A66A1E] text-white text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#875312] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full">
        <AnimatePresence mode="wait">
          {selectedBook ? (
            <BookReader
              key={selectedBook.id}
              book={selectedBook}
              isSaved={user.savedBookIds.includes(selectedBook.id)}
              progress={user.readingProgress[selectedBook.id] ?? 0}
              onToggleSave={onToggleSaveBook}
              onUpdateProgress={onUpdateProgress}
              onBack={() => setSelectedBook(null)}
            />
          ) : activeTab === 'account' ? (
            <motion.section
              key="account"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl mx-auto px-4 sm:px-6 py-8 pb-24 space-y-6"
            >
              <div className="bg-white/85 rounded-3xl p-6 sm:p-8 shadow-sm border border-[#2A1B0E]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#A66A1E] text-white font-display text-2xl font-extrabold flex items-center justify-center shrink-0">
                    {user.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <h1 className="font-display text-2xl font-extrabold text-[#2A1B0E]">
                      {user.name}
                    </h1>
                    <p className="text-sm text-[#6B4423]">
                      @{user.username} · {user.email}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onSignOut}
                  className="min-h-[44px] px-5 py-2.5 rounded-full border-2 border-[#A66A1E] text-[#875312] font-semibold text-sm hover:bg-[#A66A1E] hover:text-white transition-colors cursor-pointer"
                >
                  Switch Account
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-white/80 rounded-2xl p-5 border border-[#2A1B0E]/8">
                  <p className="text-xs font-medium text-[#6B4423]">
                    Daily Reading Goal
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-[#2A1B0E]">
                    {user.dailyGoalMinutes} min
                  </p>
                </div>
                <div className="bg-white/80 rounded-2xl p-5 border border-[#2A1B0E]/8">
                  <p className="text-xs font-medium text-[#6B4423]">
                    Saved on Shelf
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-[#2A1B0E]">
                    {user.savedBookIds.length} books
                  </p>
                </div>
                <div className="bg-white/80 rounded-2xl p-5 border border-[#2A1B0E]/8">
                  <p className="text-xs font-medium text-[#6B4423]">
                    Books Started
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-[#2A1B0E]">
                    {Object.keys(user.readingProgress).length} titles
                  </p>
                </div>
              </div>

              <div className="bg-white/80 rounded-3xl p-6 border border-[#2A1B0E]/8 space-y-3">
                <h2 className="font-display text-lg font-bold text-[#2A1B0E]">
                  Preferred Genres
                </h2>
                <p className="text-sm text-[#4A321F]">
                  {user.favoriteGenres.join(' · ')}
                </p>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8 pb-24 space-y-8"
            >
              {/* Welcome & Featured Banner (on Discover tab) */}
              {activeTab === 'discover' && !searchQuery && (
                <div className="rounded-3xl bg-[#A66A1E] text-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-md">
                  <div className="lg:col-span-8 space-y-4">
                    <p className="text-xs font-semibold text-[#FCE5D2]">
                      Welcome back, {user.name} · @{user.username}
                    </p>
                    <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-balance">
                      Continue your journey through the Harry Potter saga &amp;
                      popular favorites
                    </h1>
                    <p className="text-sm sm:text-base text-[#FCE5D2] max-w-2xl leading-relaxed">
                      Pick any hardcover below to explore reader guides, save it
                      to your shelf, and track your daily {user.dailyGoalMinutes}
                      -minute reading goal.
                    </p>
                    <div className="pt-1 flex flex-wrap items-center gap-3">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedBook(featuredBook)}
                        className="min-h-[44px] px-6 py-2.5 rounded-full bg-white text-[#875312] font-bold text-sm inline-flex items-center gap-2 hover:bg-[#FCE5D2] transition-colors cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Read Philosopher&apos;s Stone</span>
                      </motion.button>
                      <button
                        type="button"
                        onClick={() => handleTabSwitch('harry-potter')}
                        className="min-h-[44px] px-5 py-2.5 rounded-full border border-white/60 text-white font-semibold text-sm hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        View All Harry Potter
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex justify-center lg:justify-end">
                    <div
                      onClick={() => setSelectedBook(featuredBook)}
                      className="w-40 sm:w-44 group cursor-pointer"
                    >
                      <div className="book-cover-3d rounded-r-xl rounded-l-[4px]">
                        <BookCoverArtwork book={featuredBook} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Search & Category Controls */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-extrabold text-[#2A1B0E]">
                    {activeTab === 'harry-potter'
                      ? 'The Harry Potter Collection'
                      : activeTab === 'shelf'
                        ? 'Your Saved Reading Shelf'
                        : 'Popular Books & Series'}
                  </h2>
                  <p className="text-sm text-[#6B4423]">
                    {filteredBooks.length} titles ready to open
                  </p>
                </div>

                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-[#6B4423] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search title or author..."
                    aria-label="Search books"
                    className="w-full h-11 rounded-full bg-white pl-10 pr-4 text-sm text-[#2A1B0E] placeholder:text-[#8E7560] border border-[#2A1B0E]/10 focus:outline-none focus:ring-2 focus:ring-[#A66A1E]"
                  />
                </div>
              </div>

              {activeTab === 'discover' && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {CATEGORIES.map((cat) => {
                    const active = categoryFilter === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategoryFilter(cat)}
                        className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#2A1B0E] text-white'
                            : 'bg-white/80 text-[#4A321F] hover:bg-white'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Book Grid */}
              {filteredBooks.length === 0 ? (
                <div className="bg-white/75 rounded-3xl p-10 text-center space-y-3 border border-[#2A1B0E]/8">
                  <p className="font-display text-xl font-bold text-[#2A1B0E]">
                    No books match this filter yet
                  </p>
                  <p className="text-sm text-[#6B4423]">
                    {activeTab === 'shelf'
                      ? 'Bookmark any book from Discover to add it to your reading shelf.'
                      : 'Try clearing your search or choosing another category.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setCategoryFilter('All');
                      setActiveTab('discover');
                    }}
                    className="min-h-[44px] px-6 py-2 rounded-full bg-[#A66A1E] text-white text-sm font-semibold hover:bg-[#875312] transition-colors cursor-pointer"
                  >
                    Browse All Books
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 sm:gap-6">
                  {filteredBooks.map((book) => {
                    const isSaved = user.savedBookIds.includes(book.id);
                    const pct = user.readingProgress[book.id] ?? 0;

                    return (
                      <motion.div
                        key={book.id}
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="group flex flex-col"
                      >
                        <div className="relative">
                          <button
                            type="button"
                            onClick={() => setSelectedBook(book)}
                            className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A66A1E] rounded-xl"
                          >
                            <div className="book-cover-3d rounded-r-xl rounded-l-[4px]">
                              <BookCoverArtwork book={book} />
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleSaveBook(book.id)}
                            aria-label={
                              isSaved
                                ? `Remove ${book.title} from shelf`
                                : `Save ${book.title} to shelf`
                            }
                            className="absolute top-2 right-2 w-10 h-10 rounded-full bg-white/90 text-[#2A1B0E] flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                          >
                            {isSaved ? (
                              <BookmarkCheck className="w-4 h-4 text-[#A66A1E]" />
                            ) : (
                              <Bookmark className="w-4 h-4" />
                            )}
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedBook(book)}
                          className="mt-3 text-left space-y-1 cursor-pointer"
                        >
                          <h3 className="font-display text-sm font-bold text-[#2A1B0E] leading-snug line-clamp-2 group-hover:text-[#A66A1E] transition-colors">
                            {book.title}
                          </h3>
                          <p className="text-xs text-[#6B4423] truncate">
                            {book.author} · {book.rating}
                            {pct > 0 ? ` · ${pct}%` : ''}
                          </p>
                        </button>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Mobile Bottom Navigation Bar (Thumb Zone, <= 15% viewport height) */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F8F6F2]/95 backdrop-blur-md border-t border-[#2A1B0E]/10"
      >
        <div className="grid grid-cols-4 h-16 items-center">
          <button
            type="button"
            onClick={() => handleTabSwitch('discover')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'discover' ? 'text-[#A66A1E]' : 'text-[#6B4423]'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[11px] font-semibold">Discover</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabSwitch('harry-potter')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'harry-potter'
                ? 'text-[#A66A1E]'
                : 'text-[#6B4423]'
            }`}
          >
            <Sparkles className="w-5 h-5" />
            <span className="text-[11px] font-semibold">Hogwarts</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabSwitch('shelf')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'shelf' ? 'text-[#A66A1E]' : 'text-[#6B4423]'
            }`}
          >
            <Bookmark className="w-5 h-5" />
            <span className="text-[11px] font-semibold">Shelf</span>
          </button>

          <button
            type="button"
            onClick={() => handleTabSwitch('account')}
            className={`h-full flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
              activeTab === 'account' ? 'text-[#A66A1E]' : 'text-[#6B4423]'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[11px] font-semibold">Account</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
