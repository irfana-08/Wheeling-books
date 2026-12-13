import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { DEFAULT_TEST_USER, type UserAccount } from './data/books';
import { AuthFlow } from './components/AuthFlow';
import { LibraryApp } from './components/LibraryApp';

const STORAGE_ACCOUNTS_KEY = 'wheeling_books_accounts_v1';
const STORAGE_ACTIVE_USER_KEY = 'wheeling_books_active_username_v1';

function loadInitialAccounts(): UserAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_ACCOUNTS_KEY);
    if (!raw) {
      return [DEFAULT_TEST_USER];
    }
    const parsed = JSON.parse(raw) as UserAccount[];
    const hasDefault = parsed.some(
      (a) => a.username.toLowerCase() === DEFAULT_TEST_USER.username
    );
    return hasDefault ? parsed : [DEFAULT_TEST_USER, ...parsed];
  } catch {
    return [DEFAULT_TEST_USER];
  }
}

export default function App() {
  const [accounts, setAccounts] = useState<UserAccount[]>(loadInitialAccounts);
  const [activeUsername, setActiveUsername] = useState<string | null>(() => {
    try {
      return localStorage.getItem(STORAGE_ACTIVE_USER_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      // Ignore storage quota errors
    }
  }, [accounts]);

  useEffect(() => {
    try {
      if (activeUsername) {
        localStorage.setItem(STORAGE_ACTIVE_USER_KEY, activeUsername);
      } else {
        localStorage.removeItem(STORAGE_ACTIVE_USER_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [activeUsername]);

  const activeUser = activeUsername
    ? accounts.find(
        (acc) => acc.username.toLowerCase() === activeUsername.toLowerCase()
      ) ?? null
    : null;

  const handleCreateAccount = (newAccount: UserAccount) => {
    setAccounts((prev) => [...prev, newAccount]);
    setActiveUsername(newAccount.username);
  };

  const handleSignInSuccess = (account: UserAccount) => {
    setActiveUsername(account.username);
  };

  const handleSignOut = () => {
    setActiveUsername(null);
  };

  const handleToggleSaveBook = (bookId: string) => {
    if (!activeUser) return;
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.username !== activeUser.username) return acc;
        const exists = acc.savedBookIds.includes(bookId);
        return {
          ...acc,
          savedBookIds: exists
            ? acc.savedBookIds.filter((id) => id !== bookId)
            : [...acc.savedBookIds, bookId],
        };
      })
    );
  };

  const handleUpdateProgress = (bookId: string, progress: number) => {
    if (!activeUser) return;
    setAccounts((prev) =>
      prev.map((acc) => {
        if (acc.username !== activeUser.username) return acc;
        return {
          ...acc,
          readingProgress: {
            ...acc.readingProgress,
            [bookId]: progress,
          },
        };
      })
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence mode="wait">
        {activeUser ? (
          <motion.div
            key="library"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <LibraryApp
              user={activeUser}
              onToggleSaveBook={handleToggleSaveBook}
              onUpdateProgress={handleUpdateProgress}
              onSignOut={handleSignOut}
            />
          </motion.div>
        ) : (
          <motion.div
            key="auth"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <AuthFlow
              accounts={accounts}
              onSignInSuccess={handleSignInSuccess}
              onCreateAccount={handleCreateAccount}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
