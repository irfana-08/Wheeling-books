import React from 'react';
import { motion } from 'motion/react';
import type { BookItem } from '../data/books';

/**
 * Hand-drawn style stacked books illustration inspired by the reference signup screen.
 * Includes subtle interactive hover lift on the individual book spines.
 */
export function VintageBookStack({ className = '' }: { className?: string }) {
  return (
    <motion.svg
      viewBox="0 0 280 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      aria-hidden="true"
    >
      {/* Subtle ground shadow */}
      <ellipse cx="148" cy="176" rx="108" ry="12" fill="#2A1B0E" fillOpacity="0.12" />

      {/* Bottom stacked book - deep olive/slate */}
      <g>
        <path
          d="M78 148 L216 142 L222 162 L84 168 Z"
          fill="#556B52"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M84 168 L222 162 L212 174 L74 180 Z"
          fill="#F4EBD9"
          stroke="#2A1B0E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M96 154 L132 152 M146 151 L156 151" stroke="#E5D5B5" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 2nd from bottom - warm ochre/yellow */}
      <g>
        <path
          d="M64 128 L204 123 L208 143 L68 148 Z"
          fill="#D49A3A"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M204 123 L222 132 L220 150 L208 143 Z"
          fill="#EFE2C6"
          stroke="#2A1B0E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M82 136 L142 134" stroke="#FFF4D6" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 3rd from bottom - sage green thick volume */}
      <g>
        <path
          d="M72 103 L212 100 L215 123 L75 126 Z"
          fill="#70946E"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M212 100 L228 110 L227 130 L215 123 Z"
          fill="#F5EEDB"
          stroke="#2A1B0E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect x="115" y="106" width="54" height="12" rx="2" fill="#E8C988" stroke="#2A1B0E" strokeWidth="1.6" />
      </g>

      {/* 4th from bottom - terracotta red */}
      <g>
        <path
          d="M66 84 L198 81 L201 100 L69 103 Z"
          fill="#BC4B2B"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M198 81 L216 90 L215 108 L201 100 Z"
          fill="#F7EFE0"
          stroke="#2A1B0E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="96" cy="92" r="4" fill="#F2C14E" stroke="#2A1B0E" strokeWidth="1.5" />
        <path d="M112 92 L176 90" stroke="#F2C14E" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* 5th from bottom - forest & amber spine */}
      <g>
        <path
          d="M76 62 L206 60 L209 81 L79 83 Z"
          fill="#2D524A"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M206 60 L223 70 L222 89 L209 81 Z"
          fill="#F4ECD8"
          stroke="#2A1B0E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M98 64 L98 81 M110 64 L110 81 M172 63 L172 80" stroke="#E5B95C" strokeWidth="2.4" />
      </g>

      {/* Top book - tilted burgundy hardcover */}
      <g>
        <path
          d="M92 38 L210 34 L214 58 L96 62 Z"
          fill="#8E2D24"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M92 38 L116 26 L226 24 L210 34 Z"
          fill="#A93C31"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M210 34 L226 24 L226 48 L214 58 Z"
          fill="#F5EEDB"
          stroke="#2A1B0E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M116 49 L188 46" stroke="#F2C14E" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Foreground leaning crimson book (like the red book resting at the bottom-left in inspo!) */}
      <g>
        <path
          d="M28 156 L84 140 L144 166 L88 186 Z"
          fill="#A63428"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M28 156 L88 186 L88 196 L28 166 Z"
          fill="#7D231A"
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M88 186 L144 166 L144 176 L88 196 Z"
          fill="#F4EBD9"
          stroke="#2A1B0E"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M98 186 L138 171" stroke="#B8A98E" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M56 158 L98 175" stroke="#E5B95C" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </motion.svg>
  );
}

/**
 * Hand-drawn spiral notebook sketch (top-right corner detail from inspo).
 */
export function SpiralNotebookDoodle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="14"
        y="8"
        width="42"
        height="54"
        rx="4"
        transform="rotate(-7 14 8)"
        fill="#FFFFFF"
        fillOpacity="0.65"
        stroke="#2A1B0E"
        strokeWidth="2.2"
      />
      <rect
        x="24"
        y="19"
        width="22"
        height="14"
        rx="1.5"
        transform="rotate(-7 24 19)"
        stroke="#2A1B0E"
        strokeWidth="1.8"
      />
      {[16, 24, 32, 40, 48, 55].map((y, idx) => (
        <path
          key={idx}
          d={`M8 ${y} C12 ${y - 3}, 18 ${y - 2}, 20 ${y}`}
          stroke="#2A1B0E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/**
 * Hand-drawn small open book resting on the ochre sheet corner (from inspo).
 */
export function OpenBookDoodle({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M8 14 C18 10, 28 14, 32 20 C38 12, 48 10, 56 14 L50 42 C42 38, 34 40, 30 46 C26 39, 16 38, 6 42 Z"
        fill="#C88732"
        stroke="#2A1B0E"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M32 20 L30 46" stroke="#2A1B0E" strokeWidth="2" strokeLinecap="round" />
      <path d="M14 21 Q21 20 26 24 M13 27 Q20 26 25 30 M12 33 Q19 32 24 36" stroke="#2A1B0E" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M38 23 Q44 19 50 20 M37 29 Q43 25 49 26 M36 35 Q42 31 48 32" stroke="#2A1B0E" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Custom illustrated hardcover SVG book cover for each catalog book.
 * Provides crisp typography, spine bevel, and motif artwork with zero external URLs.
 */
export function BookCoverArtwork({
  book,
  compact = false,
}: {
  book: BookItem;
  compact?: boolean;
}) {
  const { coverBg, coverAccent, spineColor, inkColor } = book.palette;

  const renderMotif = () => {
    switch (book.coverMotif) {
      case 'lightning':
        return (
          <g>
            <circle cx="80" cy="84" r="24" stroke={coverAccent} strokeWidth="1.6" strokeOpacity="0.45" />
            <path
              d="M85 60 L71 84 H82 L75 108 L92 80 H81 Z"
              fill={coverAccent}
            />
          </g>
        );
      case 'chamber':
        return (
          <g>
            <circle cx="80" cy="84" r="24" stroke={coverAccent} strokeWidth="2" />
            <path
              d="M66 84 C66 72, 94 72, 94 84 C94 96, 66 96, 66 84 Z"
              stroke={coverAccent}
              strokeWidth="2"
              fill="none"
            />
            <circle cx="80" cy="84" r="5" fill={coverAccent} />
          </g>
        );
      case 'stag':
        return (
          <g>
            <circle cx="80" cy="84" r="26" fill={coverAccent} fillOpacity="0.16" />
            <path
              d="M80 62 V106 M66 70 L80 82 L94 70 M62 82 L80 90 L98 82"
              stroke={coverAccent}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </g>
        );
      case 'goblet':
        return (
          <g>
            <path
              d="M64 64 H96 L90 82 C88 88, 72 88, 70 82 Z"
              fill={coverAccent}
              fillOpacity="0.88"
            />
            <path d="M80 86 V102 M68 104 H92" stroke={coverAccent} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M80 54 C84 58, 84 62, 80 64 C76 62, 76 58, 80 54 Z" fill="#FDE68A" />
          </g>
        );
      case 'ring':
        return (
          <g>
            <circle cx="80" cy="84" r="22" stroke={coverAccent} strokeWidth="4.5" />
            <path d="M56 108 Q80 94 104 108" stroke={coverAccent} strokeWidth="1.8" fill="none" />
          </g>
        );
      case 'dune':
        return (
          <g>
            <circle cx="94" cy="68" r="10" fill={coverAccent} />
            <path d="M40 104 Q72 82 112 98 L128 108 H40 Z" fill={coverAccent} fillOpacity="0.82" />
            <path d="M36 112 Q84 96 128 112" stroke={inkColor} strokeOpacity="0.35" strokeWidth="1.5" />
          </g>
        );
      case 'habits':
        return (
          <g>
            <rect x="58" y="90" width="10" height="16" rx="2" fill={coverAccent} fillOpacity="0.5" />
            <rect x="74" y="80" width="10" height="26" rx="2" fill={coverAccent} fillOpacity="0.75" />
            <rect x="90" y="66" width="10" height="40" rx="2" fill={coverAccent} />
          </g>
        );
      case 'alchemist':
        return (
          <g>
            <circle cx="80" cy="84" r="18" stroke={coverAccent} strokeWidth="2.2" />
            <polygon points="80,62 98,96 62,96" stroke={coverAccent} strokeWidth="2" fill="none" />
          </g>
        );
      case 'clock':
        return (
          <g>
            <circle cx="80" cy="84" r="22" stroke={coverAccent} strokeWidth="2.4" />
            <path d="M80 70 V84 L90 90" stroke={coverAccent} strokeWidth="2.4" strokeLinecap="round" />
          </g>
        );
      case 'trident':
        return (
          <g>
            <path
              d="M80 60 V106 M66 68 V80 C66 86, 94 86, 94 80 V68"
              stroke={coverAccent}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </g>
        );
    }
  };

  return (
    <div
      className="relative w-full aspect-[3/4] rounded-r-xl rounded-l-[4px] overflow-hidden select-none shadow-md"
      style={{ backgroundColor: coverBg, color: inkColor }}
    >
      {/* Left spine groove */}
      <div
        className="absolute inset-y-0 left-0 w-3.5"
        style={{ backgroundColor: spineColor }}
      />
      <div className="absolute inset-y-0 left-3.5 w-px bg-white/15" />

      {/* Decorative framed border */}
      <div
        className="absolute inset-2.5 left-5 rounded-sm border pointer-events-none"
        style={{ borderColor: `${coverAccent}44` }}
      />

      {/* Central SVG emblem */}
      <svg
        viewBox="0 0 160 150"
        className="w-full h-[56%] mt-2"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {renderMotif()}
      </svg>

      {/* Cover Typography */}
      <div
        className={`absolute inset-x-0 bottom-0 pl-6 pr-3 pb-3 flex flex-col justify-end ${
          compact ? 'pt-2' : 'pt-4'
        }`}
      >
        <p
          className={`font-display font-bold leading-tight line-clamp-2 ${
            compact ? 'text-[11px]' : 'text-sm'
          }`}
          style={{ color: inkColor }}
        >
          {book.title}
        </p>
        <p
          className={`mt-1 truncate opacity-80 ${
            compact ? 'text-[9px]' : 'text-[11px]'
          }`}
          style={{ color: coverAccent }}
        >
          {book.author}
        </p>
      </div>
    </div>
  );
}
