/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface IconProps {
  className?: string;
}

/* ------------------------------------------------------------------
   Top 9-Icon Medieval Navigation Glyphs
------------------------------------------------------------------- */

export const MedievalQueueIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4 6h12M4 10.5h12M4 15h8"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M18.5 9.5v6.8a2.1 2.1 0 1 1-1.5-2V11l4-1v2.2l-2.5.6"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="15.8" cy="16.4" r="1.6" fill="currentColor" opacity="0.35" />
  </svg>
);

export const MedievalPlayShieldIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="9.2" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="6.8" stroke="currentColor" strokeWidth="1" opacity="0.45" />
    <path
      d="M10.2 8.7l5.6 3.3-5.6 3.3V8.7z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

export const MedievalLibraryIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="4.5" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="M8.5 4.5v15" stroke="currentColor" strokeWidth="1.3" opacity="0.55" />
    <path
      d="M11.5 14.8V9.2l4.5-1v5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="10.8" cy="15.1" r="1.4" fill="currentColor" />
    <circle cx="15.2" cy="14" r="1.3" fill="currentColor" />
  </svg>
);

export const MedievalFolderIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3.5 7.5a2 2 0 0 1 2-2h4.2l1.8 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-10z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path d="M10 13.5h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    <circle cx="12" cy="13.5" r="1" fill="currentColor" />
  </svg>
);

export const MedievalArtistIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 3.5c-2.6 0-4.5 2-4.5 4.7 0 2.3 1.7 4.2 4.5 4.2s4.5-1.9 4.5-4.2C16.5 5.5 14.6 3.5 12 3.5z"
      stroke="currentColor"
      strokeWidth="1.8"
    />
    <path
      d="M5 19.5c.8-3.2 3.4-5 7-5s6.2 1.8 7 5"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M9.5 6.5L12 5l2.5 1.5" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
  </svg>
);

export const MedievalTagIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 11.2V5.8a1.3 1.3 0 0 1 1.3-1.3h5.4a1.5 1.5 0 0 1 1.06.44l7.1 7.1a1.6 1.6 0 0 1 0 2.26l-5.1 5.1a1.6 1.6 0 0 1-2.26 0l-7.1-7.1a1.5 1.5 0 0 1-.4-1.1z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <circle cx="8.6" cy="8.6" r="1.4" fill="currentColor" />
  </svg>
);

export const MedievalAlbumIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="8.8" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="5.5" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.5" />
    <circle cx="12" cy="12" r="2.2" stroke="currentColor" strokeWidth="1.8" fill="currentColor" fillOpacity="0.25" />
  </svg>
);

export const MedievalSearchIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="10.8" cy="10.8" r="6.3" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="10.8" cy="10.8" r="4" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
    <path
      d="M15.6 15.6L20 20"
      stroke="currentColor"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
  </svg>
);

/* ------------------------------------------------------------------
   Music Library & Playlist Engraved Bronze Symbols
------------------------------------------------------------------- */

export const EngravedNoteIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M9.5 16.5V6.2l8-1.8v10.2"
      stroke="#d4a853"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9.5 9.2l8-1.8" stroke="#f0d594" strokeWidth="1.4" opacity="0.8" />
    <ellipse cx="7.4" cy="17.2" rx="2.7" ry="2.1" fill="#d4a853" stroke="#7d5b22" strokeWidth="1" />
    <ellipse cx="15.4" cy="15.3" rx="2.6" ry="2" fill="#d4a853" stroke="#7d5b22" strokeWidth="1" />
  </svg>
);

export const EngravedHeartIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12 20.2s-7.2-4.6-8.4-9C2.7 7.8 5 4.8 8.3 4.8c1.7 0 3.1.9 3.7 2.1.6-1.2 2-2.1 3.7-2.1 3.3 0 5.6 3 4.7 6.4-1.2 4.4-8.4 9-8.4 9z"
      fill="#7c1d23"
      fillOpacity="0.65"
      stroke="#d4a853"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
  </svg>
);

export const EngravedClockPlusIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="11.5" cy="12" r="7.8" stroke="#d4a853" strokeWidth="1.8" />
    <path d="M11.5 8v4l2.8 1.5" stroke="#f0d594" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="18" cy="17.5" r="3.6" fill="#1a161d" stroke="#d4a853" strokeWidth="1.3" />
    <path d="M18 15.8v3.4M16.3 17.5h3.4" stroke="#f0d594" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const EngravedClockPlayIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M4.5 11.8a7.6 7.6 0 1 1 2.2 5.4"
      stroke="#d4a853"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    <path d="M12 8.2v3.9l2.6 1.5" stroke="#f0d594" strokeWidth="1.7" strokeLinecap="round" />
    <circle cx="17.8" cy="17.4" r="3.6" fill="#1a161d" stroke="#d4a853" strokeWidth="1.3" />
    <path d="M16.8 15.7l2.8 1.7-2.8 1.7v-3.4z" fill="#f0d594" />
  </svg>
);

export const EngravedFlameIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M12.4 3.4c.5 3.3-2 4.7-2 7.2 0 1.4.8 2.4 2 2.9-.2-2 1-3.3 2.4-4.5 1.8 1.6 3.2 3.8 3.2 6.5a6 6 0 1 1-12 0c0-3.2 2.2-6 4.4-8.4.8-.9 1.6-2.1 2-3.7z"
      fill="#b45309"
      fillOpacity="0.45"
      stroke="#d4a853"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
  </svg>
);

export const EngravedBanSealIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <circle cx="12" cy="12" r="8.2" stroke="#a68d60" strokeWidth="1.8" />
    <circle cx="12" cy="12" r="5.6" stroke="#a68d60" strokeWidth="0.9" opacity="0.45" />
    <path d="M6.4 6.4l11.2 11.2" stroke="#d4a853" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

export const EngravedPlaylistIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    <rect
      x="3"
      y="4.5"
      width="18"
      height="15"
      rx="2.5"
      fill="#151218"
      stroke="#5b4a36"
      strokeWidth="1.4"
    />
    <path
      d="M7 9h10M7 12h10M7 15h6.5"
      stroke="#e2be76"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
    <circle cx="16.5" cy="15" r="1.25" fill="#d4a853" />
  </svg>
);
