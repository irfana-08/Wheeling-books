import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import {
  BOOKS_CATALOG,
  DAILY_GOAL_OPTIONS,
  GENRE_OPTIONS,
  type UserAccount,
} from '../data/books';
import {
  BookCoverArtwork,
  OpenBookDoodle,
  SpiralNotebookDoodle,
  VintageBookStack,
} from './Illustrations';

export type AuthScreen =
  | 'signup-details'
  | 'signup-preferences'
  | 'signin'
  | 'forgot-password';

interface AuthFlowProps {
  accounts: UserAccount[];
  onSignInSuccess: (account: UserAccount) => void;
  onCreateAccount: (account: UserAccount) => void;
}

const PREVIEW_BOOK_IDS = ['hp-1', 'hp-3', 'hobbit', 'dune'];

export function AuthFlow({
  accounts,
  onSignInSuccess,
  onCreateAccount,
}: AuthFlowProps) {
  const [screen, setScreen] = useState<AuthScreen>('signup-details');
  const [direction, setDirection] = useState<1 | -1>(1);

  // Sign Up state
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showSignupPw, setShowSignupPw] = useState(false);
  const [selectedGenres, setSelectedGenres] = useState<string[]>([
    'Harry Potter',
    'Fantasy & Magic',
  ]);
  const [dailyGoal, setDailyGoal] = useState<number>(30);

  // Sign In state
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Forgot Password state
  const [resetIdentifier, setResetIdentifier] = useState('');
  const [resetSent, setResetSent] = useState(false);

  // Feedback
  const [errorMsg, setErrorMsg] = useState('');

  const navigateTo = (next: AuthScreen, dir: 1 | -1 = 1) => {
    setErrorMsg('');
    setDirection(dir);
    setScreen(next);
  };

  const toggleGenre = (genre: string) => {
    setSelectedGenres((prev) =>
      prev.includes(genre) ? prev.filter((g) => g !== genre) : [...prev, genre]
    );
  };

  const handleSignupStep1 = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedUser = username.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedUser || !trimmedEmail || !password) {
      setErrorMsg('Please fill in your name, username, email, and password.');
      return;
    }
    if (trimmedUser.length < 3) {
      setErrorMsg('Username must be at least 3 characters.');
      return;
    }
    if (!trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }
    const exists = accounts.some(
      (acc) =>
        acc.username.toLowerCase() === trimmedUser.toLowerCase() ||
        acc.email.toLowerCase() === trimmedEmail.toLowerCase()
    );
    if (exists) {
      setErrorMsg(
        'That username or email is already registered. Try signing in instead.'
      );
      return;
    }

    navigateTo('signup-preferences', 1);
  };

  const handleCompleteSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedGenres.length === 0) {
      setErrorMsg('Pick at least one reading genre to personalize your shelf.');
      return;
    }

    const newAccount: UserAccount = {
      name: name.trim() || 'Reader',
      username: username.trim(),
      email: email.trim(),
      password,
      favoriteGenres: selectedGenres,
      dailyGoalMinutes: dailyGoal,
      savedBookIds: ['hp-1', 'hobbit'],
      readingProgress: { 'hp-1': 10 },
    };

    onCreateAccount(newAccount);
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const id = loginIdentifier.trim().toLowerCase();
    if (!id || !loginPassword) {
      setErrorMsg('Enter both your username (or email) and password.');
      return;
    }

    const matched = accounts.find(
      (acc) =>
        (acc.username.toLowerCase() === id || acc.email.toLowerCase() === id) &&
        acc.password === loginPassword
    );

    if (!matched) {
      setErrorMsg(
        'Incorrect username or password. Try test user irfan08 with hello123*.'
      );
      return;
    }

    onSignInSuccess(matched);
  };

  const handleFillTestAccount = () => {
    setErrorMsg('');
    setLoginIdentifier('irfan08');
    setLoginPassword('hello123*');
    if (screen !== 'signin') {
      navigateTo('signin', 1);
    }
  };

  const handleResetSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetIdentifier.trim()) {
      setErrorMsg('Please enter your username or email address.');
      return;
    }
    setErrorMsg('');
    setResetSent(true);
  };

  const previewBooks = BOOKS_CATALOG.filter((b) =>
    PREVIEW_BOOK_IDS.includes(b.id)
  );

  const flowSteps: { id: AuthScreen; label: string }[] = [
    { id: 'signup-details', label: '1. Sign Up' },
    { id: 'signup-preferences', label: '2. Preferences' },
    { id: 'signin', label: '3. Sign In' },
    { id: 'forgot-password', label: '4. Reset' },
  ];

  const passwordHasLength = password.length >= 6;
  const passwordHasNumberOrSymbol = /[0-9*!@#$%^&?]/.test(password);

  return (
    <div className="min-h-[100dvh] bg-[#E6F0EF] text-[#2A1B0E] flex flex-col">
      {/* Main Split Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Desktop Editorial & Preview Column */}
        <section className="hidden lg:flex lg:col-span-6 flex-col justify-between space-y-8 pr-4">
          <div className="space-y-5">
            <div className="flex items-center gap-3 text-sm font-medium text-[#6B4423]">
              <span>Mobile Reading Companion</span>
              <span aria-hidden="true">·</span>
              <span>Harry Potter &amp; Classics</span>
            </div>

            <h1 className="font-display text-5xl font-extrabold tracking-tight text-[#2A1B0E] leading-[1.08] text-balance">
              Every chapter begins on{' '}
              <span className="text-[#A66A1E] underline decoration-[#2A1B0E]/20 decoration-4 underline-offset-8">
                Wheeling Books
              </span>
            </h1>

            <p className="text-base text-[#4A321F] leading-relaxed max-w-xl">
              Create your reader account, choose your favorite worlds, and pick
              up right where you left off across the Harry Potter saga and
              timeless bestsellers.
            </p>
          </div>

          {/* Connected Screen Flow Switcher */}
          <div className="space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#6B4423]">
              Connected Signup Flow Screens
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {flowSteps.map((step) => {
                const isActive = screen === step.id;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => {
                      if (step.id === 'signup-preferences' && !name.trim()) {
                        setName('Irfan');
                        setUsername('reader08');
                        setEmail('reader@wheelingbooks.app');
                        setPassword('hello123*');
                      }
                      setResetSent(false);
                      navigateTo(step.id, 1);
                    }}
                    className={`min-h-[40px] px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#A66A1E] text-white shadow-sm'
                        : 'bg-white/75 text-[#4A321F] hover:bg-white hover:shadow-xs'
                    }`}
                  >
                    {step.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Books Shelf Preview */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-[#2A1B0E]">
                Included in Your Library
              </p>
              <button
                type="button"
                onClick={handleFillTestAccount}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A66A1E] hover:text-[#7D4D10] transition-colors cursor-pointer"
              >
                <UserCheck className="w-4 h-4" />
                <span>Quick test: irfan08</span>
              </button>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {previewBooks.map((book) => (
                <div
                  key={book.id}
                  className="group cursor-pointer"
                  onClick={handleFillTestAccount}
                  title={`Sign in to read ${book.title}`}
                >
                  <div className="book-cover-3d rounded-r-xl rounded-l-[4px]">
                    <BookCoverArtwork book={book} compact />
                  </div>
                  <p className="mt-2 text-xs font-semibold text-[#2A1B0E] truncate">
                    {book.title}
                  </p>
                  <p className="text-[11px] text-[#6B4423] truncate">
                    {book.author}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Mobile App Screen Frame (Inspired by Image 2) */}
        <section className="lg:col-span-6 flex flex-col items-center justify-center w-full">
          <div className="w-full max-w-[420px] rounded-[36px] bg-[#E6F0EF] shadow-[0_24px_60px_-15px_rgba(42,27,14,0.22)] border-[6px] border-[#F8F6F2] overflow-hidden flex flex-col relative">
            {/* Top Mint Sky Header (Matches Inspo #2) */}
            <div className="relative pt-6 px-6 pb-2 bg-[#E6F0EF] select-none">
              {/* Top-left three brown-to-sand dots */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8D5817]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#BD936B]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D7C4B0]" />
                </div>

                {/* Mobile quick test shortcut */}
                <button
                  type="button"
                  onClick={handleFillTestAccount}
                  className="text-xs font-semibold text-[#875312] hover:text-[#2A1B0E] underline underline-offset-2 transition-colors cursor-pointer min-h-[32px] px-1"
                >
                  Demo: irfan08
                </button>
              </div>

              {/* Spiral Notebook Doodle in Top Right */}
              <SpiralNotebookDoodle className="w-12 h-14 absolute top-3 right-3 pointer-events-none opacity-90" />

              {/* Brand Title */}
              <div className="mt-2 text-center relative z-10">
                <div className="inline-block">
                  <span className="font-display text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#A66A1E]">
                    WHEELING BOOKS
                  </span>
                  <div className="h-[3px] w-full bg-[#2A1B0E] rounded-full mt-0.5" />
                </div>
                <p className="mt-1.5 text-sm font-bold text-[#1E140B] tracking-tight">
                  Welcome to
                </p>
              </div>

              {/* Constellation doodle left */}
              <svg
                viewBox="0 0 40 24"
                className="w-9 h-6 absolute left-4 top-28 text-[#2A1B0E] opacity-75 pointer-events-none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 16 L14 14 L22 6 L28 18 L35 12"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                <circle cx="4" cy="16" r="2" fill="#E6F0EF" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="14" cy="14" r="2" fill="#E6F0EF" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="22" cy="6" r="2" fill="#E6F0EF" stroke="currentColor" strokeWidth="1.2" />
                <circle cx="28" cy="18" r="2" fill="#E6F0EF" stroke="currentColor" strokeWidth="1.2" />
              </svg>

              {/* Central Stacked Vintage Books Illustration */}
              <div className="relative z-10 -mb-7 flex justify-center">
                <VintageBookStack className="w-[225px] h-[160px]" />
              </div>
            </div>

            {/* Bottom Warm Ochre Sheet (Matches Inspo #2) */}
            <div className="relative bg-[#A66A1E] text-white rounded-t-[32px] pt-8 pb-7 px-6 sm:px-8 flex-1 shadow-[inset_0_2px_0_rgba(255,255,255,0.12)]">
              {/* Small Open Book Sketch on Upper Right */}
              <OpenBookDoodle className="w-12 h-10 absolute -top-2 right-5 pointer-events-none" />

              <AnimatePresence mode="wait" initial={false}>
                {screen === 'signup-details' && (
                  <motion.form
                    key="signup-details"
                    onSubmit={handleSignupStep1}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-3.5"
                    noValidate
                  >
                    <div className="flex items-baseline justify-between">
                      <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
                        Sign Up
                      </h2>
                      <span className="text-xs font-medium text-[#FCE5D2]">
                        Step 1 of 2
                      </span>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-2xl bg-[#2A1B0E]/85 text-[#FDE68A] px-4 py-2.5 text-xs font-medium leading-snug"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="space-y-1">
                      <label
                        htmlFor="signup-name"
                        className="block text-sm font-medium text-white pl-1"
                      >
                        Name
                      </label>
                      <input
                        id="signup-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Irfan Rahman"
                        className="w-full h-11 rounded-full bg-[#EEC7AC] px-5 text-sm font-medium text-[#4D290D] placeholder:text-[#965C32] focus:outline-none focus:bg-[#F6D9C4] focus:ring-2 focus:ring-white/80 transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="signup-username"
                        className="block text-sm font-medium text-white pl-1"
                      >
                        Username
                      </label>
                      <input
                        id="signup-username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="irfan08"
                        autoComplete="username"
                        className="w-full h-11 rounded-full bg-[#EEC7AC] px-5 text-sm font-medium text-[#4D290D] placeholder:text-[#965C32] focus:outline-none focus:bg-[#F6D9C4] focus:ring-2 focus:ring-white/80 transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="signup-email"
                        className="block text-sm font-medium text-white pl-1"
                      >
                        Email
                      </label>
                      <input
                        id="signup-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="irfan08@wheelingbooks.app"
                        autoComplete="email"
                        className="w-full h-11 rounded-full bg-[#EEC7AC] px-5 text-sm font-medium text-[#4D290D] placeholder:text-[#965C32] focus:outline-none focus:bg-[#F6D9C4] focus:ring-2 focus:ring-white/80 transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="signup-password"
                        className="block text-sm font-medium text-white pl-1"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="signup-password"
                          type={showSignupPw ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••"
                          autoComplete="new-password"
                          className="w-full h-11 rounded-full bg-[#EEC7AC] pl-5 pr-12 text-sm font-medium text-[#4D290D] placeholder:text-[#965C32] focus:outline-none focus:bg-[#F6D9C4] focus:ring-2 focus:ring-white/80 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowSignupPw((v) => !v)}
                          aria-label={
                            showSignupPw ? 'Hide password' : 'Show password'
                          }
                          className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#6B3B16] hover:text-[#2A1B0E] transition-colors cursor-pointer"
                        >
                          {showSignupPw ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      {password.length > 0 && (
                        <div className="flex items-center gap-3 pt-1 pl-2 text-[11px] text-[#FCE5D2]">
                          <span className="inline-flex items-center gap-1">
                            <Check
                              className={`w-3 h-3 ${
                                passwordHasLength
                                  ? 'text-[#D9F99D]'
                                  : 'opacity-40'
                              }`}
                            />
                            6+ characters
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Check
                              className={`w-3 h-3 ${
                                passwordHasNumberOrSymbol
                                  ? 'text-[#D9F99D]'
                                  : 'opacity-40'
                              }`}
                            />
                            Number or symbol
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="pt-2 flex justify-center">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="min-w-[148px] min-h-[44px] px-7 py-2.5 rounded-full border-2 border-white text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-white hover:text-[#875312] transition-colors cursor-pointer"
                      >
                        <span>Next</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>

                    <p className="text-center text-xs text-[#FCE5D2] pt-1">
                      Already have an account?{' '}
                      <button
                        type="button"
                        onClick={() => navigateTo('signin', 1)}
                        className="font-bold text-white hover:underline underline-offset-4 cursor-pointer min-h-[32px] px-1"
                      >
                        Sign in
                      </button>
                    </p>
                  </motion.form>
                )}

                {screen === 'signup-preferences' && (
                  <motion.form
                    key="signup-preferences"
                    onSubmit={handleCompleteSignup}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => navigateTo('signup-details', -1)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCE5D2] hover:text-white transition-colors min-h-[40px] pr-2 cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back</span>
                      </button>
                      <span className="text-xs font-medium text-[#FCE5D2]">
                        Step 2 of 2
                      </span>
                    </div>

                    <div>
                      <h2 className="font-display text-2xl font-extrabold tracking-tight text-white">
                        Tailor Your Shelf
                      </h2>
                      <p className="text-xs text-[#FCE5D2] mt-0.5">
                        Pick your favorite genres and daily reading rhythm.
                      </p>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-2xl bg-[#2A1B0E]/85 text-[#FDE68A] px-4 py-2 text-xs font-medium"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-white">
                        Favorite Genres
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {GENRE_OPTIONS.map((genre) => {
                          const active = selectedGenres.includes(genre);
                          return (
                            <button
                              key={genre}
                              type="button"
                              onClick={() => toggleGenre(genre)}
                              className={`min-h-[42px] px-3 py-2 rounded-2xl text-xs font-semibold text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#2A1B0E] text-white shadow-sm'
                                  : 'bg-[#EEC7AC] text-[#4D290D] hover:bg-[#F6D9C4]'
                              }`}
                            >
                              <span className="truncate">{genre}</span>
                              {active && (
                                <Check className="w-3.5 h-3.5 shrink-0 text-[#FBBF24]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-white">
                        Daily Reading Goal
                      </p>
                      <div className="grid grid-cols-3 gap-2">
                        {DAILY_GOAL_OPTIONS.map((opt) => {
                          const active = dailyGoal === opt.minutes;
                          return (
                            <button
                              key={opt.minutes}
                              type="button"
                              onClick={() => setDailyGoal(opt.minutes)}
                              className={`min-h-[48px] px-2 py-2 rounded-2xl text-center transition-all cursor-pointer ${
                                active
                                  ? 'bg-white text-[#875312] font-bold shadow-sm'
                                  : 'bg-[#8E5713] text-[#FCE5D2] hover:bg-[#7A4A0F]'
                              }`}
                            >
                              <div className="text-xs font-bold tabular-nums">
                                {opt.minutes}m
                              </div>
                              <div className="text-[10px] opacity-85 truncate">
                                per day
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="pt-2 flex justify-center">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full min-h-[46px] px-6 py-2.5 rounded-full bg-white text-[#875312] font-bold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#FCE5D2] transition-colors cursor-pointer shadow-md"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Finish &amp; Enter Library</span>
                      </motion.button>
                    </div>
                  </motion.form>
                )}

                {screen === 'signin' && (
                  <motion.form
                    key="signin"
                    onSubmit={handleSignIn}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                    noValidate
                  >
                    <div className="flex items-baseline justify-between">
                      <h2 className="font-display text-3xl font-extrabold tracking-tight text-white">
                        Sign In
                      </h2>
                      <button
                        type="button"
                        onClick={handleFillTestAccount}
                        className="text-xs font-semibold text-[#FDE68A] hover:text-white underline underline-offset-2 cursor-pointer"
                      >
                        Use irfan08
                      </button>
                    </div>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-2xl bg-[#2A1B0E]/85 text-[#FDE68A] px-4 py-2.5 text-xs font-medium leading-snug"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="space-y-1">
                      <label
                        htmlFor="signin-id"
                        className="block text-sm font-medium text-white pl-1"
                      >
                        Username or Email
                      </label>
                      <input
                        id="signin-id"
                        type="text"
                        value={loginIdentifier}
                        onChange={(e) => setLoginIdentifier(e.target.value)}
                        placeholder="irfan08"
                        autoComplete="username"
                        className="w-full h-11 rounded-full bg-[#EEC7AC] px-5 text-sm font-medium text-[#4D290D] placeholder:text-[#965C32] focus:outline-none focus:bg-[#F6D9C4] focus:ring-2 focus:ring-white/80 transition-all"
                      />
                    </div>

                    <div className="space-y-1">
                      <label
                        htmlFor="signin-password"
                        className="block text-sm font-medium text-white pl-1"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="signin-password"
                          type={showLoginPw ? 'text' : 'password'}
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="••••••"
                          autoComplete="current-password"
                          className="w-full h-11 rounded-full bg-[#EEC7AC] pl-5 pr-12 text-sm font-medium text-[#4D290D] placeholder:text-[#965C32] focus:outline-none focus:bg-[#F6D9C4] focus:ring-2 focus:ring-white/80 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPw((v) => !v)}
                          aria-label={
                            showLoginPw ? 'Hide password' : 'Show password'
                          }
                          className="absolute right-1 top-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] flex items-center justify-center text-[#6B3B16] hover:text-[#2A1B0E] transition-colors cursor-pointer"
                        >
                          {showLoginPw ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs pt-0.5">
                      <label className="inline-flex items-center gap-2 text-[#FCE5D2] cursor-pointer min-h-[36px]">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-4 h-4 rounded accent-[#2A1B0E] cursor-pointer"
                        />
                        <span>Keep me signed in</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          setResetSent(false);
                          navigateTo('forgot-password', 1);
                        }}
                        className="font-semibold text-white hover:underline underline-offset-4 cursor-pointer min-h-[36px]"
                      >
                        Forgot password?
                      </button>
                    </div>

                    <div className="pt-2 flex justify-center">
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="min-w-[160px] min-h-[44px] px-7 py-2.5 rounded-full border-2 border-white text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-white hover:text-[#875312] transition-colors cursor-pointer"
                      >
                        <span>Sign In</span>
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>

                    <div className="rounded-2xl bg-[#8E5713]/75 px-4 py-2.5 text-[11px] text-[#FCE5D2] flex items-center justify-between gap-2">
                      <span>
                        Test credentials:{' '}
                        <strong className="text-white">irfan08</strong> /{' '}
                        <strong className="text-white">hello123*</strong>
                      </span>
                      <button
                        type="button"
                        onClick={handleFillTestAccount}
                        className="font-bold text-[#FDE68A] hover:underline shrink-0 cursor-pointer"
                      >
                        Autofill
                      </button>
                    </div>

                    <p className="text-center text-xs text-[#FCE5D2]">
                      New to Wheeling Books?{' '}
                      <button
                        type="button"
                        onClick={() => navigateTo('signup-details', -1)}
                        className="font-bold text-white hover:underline underline-offset-4 cursor-pointer min-h-[32px] px-1"
                      >
                        Sign up
                      </button>
                    </p>
                  </motion.form>
                )}

                {screen === 'forgot-password' && (
                  <motion.form
                    key="forgot-password"
                    onSubmit={handleResetSubmit}
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="space-y-4"
                  >
                    <button
                      type="button"
                      onClick={() => navigateTo('signin', -1)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FCE5D2] hover:text-white transition-colors min-h-[40px] pr-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back to Sign In</span>
                    </button>

                    <div className="flex items-center gap-2.5">
                      <KeyRound className="w-6 h-6 text-[#FDE68A]" />
                      <h2 className="font-display text-2xl font-extrabold tracking-tight text-white">
                        Reset Password
                      </h2>
                    </div>

                    <p className="text-xs text-[#FCE5D2] leading-relaxed">
                      Enter your Wheeling Books username or email and we will
                      send a recovery link right away.
                    </p>

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-2xl bg-[#2A1B0E]/85 text-[#FDE68A] px-4 py-2 text-xs font-medium"
                      >
                        {errorMsg}
                      </div>
                    )}

                    {resetSent ? (
                      <div className="rounded-2xl bg-[#2A1B0E]/85 text-white p-4 space-y-2">
                        <p className="text-sm font-semibold text-[#D9F99D]">
                          Recovery link prepared
                        </p>
                        <p className="text-xs text-[#FCE5D2] leading-relaxed">
                          If an account matches{' '}
                          <span className="font-semibold text-white">
                            {resetIdentifier}
                          </span>
                          , check your inbox. For the demo account, your
                          password remains{' '}
                          <span className="font-semibold text-white">
                            hello123*
                          </span>
                          .
                        </p>
                        <button
                          type="button"
                          onClick={() => navigateTo('signin', -1)}
                          className="mt-2 min-h-[40px] px-5 py-2 rounded-full bg-white text-[#875312] text-xs font-bold hover:bg-[#FCE5D2] transition-colors cursor-pointer"
                        >
                          Return to Sign In
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1">
                          <label
                            htmlFor="reset-id"
                            className="block text-sm font-medium text-white pl-1"
                          >
                            Username or Email
                          </label>
                          <input
                            id="reset-id"
                            type="text"
                            value={resetIdentifier}
                            onChange={(e) => setResetIdentifier(e.target.value)}
                            placeholder="irfan08"
                            className="w-full h-11 rounded-full bg-[#EEC7AC] px-5 text-sm font-medium text-[#4D290D] placeholder:text-[#965C32] focus:outline-none focus:bg-[#F6D9C4] focus:ring-2 focus:ring-white/80 transition-all"
                          />
                        </div>

                        <div className="pt-2 flex justify-center">
                          <motion.button
                            type="submit"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            className="min-w-[180px] min-h-[44px] px-7 py-2.5 rounded-full border-2 border-white text-white font-semibold text-sm hover:bg-white hover:text-[#875312] transition-colors cursor-pointer"
                          >
                            Send Reset Link
                          </motion.button>
                        </div>
                      </>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Flow Quick Switcher beneath card */}
          <div className="mt-5 flex lg:hidden flex-wrap items-center justify-center gap-2">
            {flowSteps.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => {
                  if (step.id === 'signup-preferences' && !name.trim()) {
                    setName('Irfan');
                    setUsername('reader08');
                    setEmail('reader@wheelingbooks.app');
                    setPassword('hello123*');
                  }
                  setResetSent(false);
                  navigateTo(step.id, 1);
                }}
                className={`min-h-[38px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  screen === step.id
                    ? 'bg-[#A66A1E] text-white'
                    : 'bg-white/80 text-[#4A321F]'
                }`}
              >
                {step.label}
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
