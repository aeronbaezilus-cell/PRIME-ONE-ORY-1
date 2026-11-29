/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  CheckSquare,
  X,
  Play,
  ListPlus,
  ListMusic,
  Heart,
  Trash2,
  User,
  Disc,
  Plus,
  GripVertical,
} from 'lucide-react';
import { Playlist, Track } from '../types/music';
import { triggerHaptic } from '../services/audioEngine';

export interface SmartPickBatchActions {
  onPlayTracks: (tracks: Track[]) => void;
  onQueueTracks: (tracks: Track[]) => void;
  onAddTracksToPlaylist: (playlistId: string, trackIds: string[]) => void;
  onFavoriteTracks: (trackIds: string[]) => void;
  onDeleteTracks: (trackIds: string[]) => void;
}

interface SmartPickBarProps {
  pickedCount: number;
  totalCount: number;
  playlists: Playlist[];
  hasLocalInPicked: boolean;
  onClose: () => void;
  onPickDozen: () => void;
  onPickSameArtist: () => void;
  onPickSameAlbum: () => void;
  onPickAll: () => void;
  onClear: () => void;
  onPlayPicked: () => void;
  onQueuePicked: () => void;
  onAddPickedToPlaylist: (playlistId: string) => void;
  onFavoritePicked: () => void;
  onDeletePicked: () => void;
}

export const SmartPickBar: React.FC<SmartPickBarProps> = ({
  pickedCount,
  totalCount,
  playlists,
  hasLocalInPicked,
  onClose,
  onPickDozen,
  onPickSameArtist,
  onPickSameAlbum,
  onPickAll,
  onClear,
  onPlayPicked,
  onQueuePicked,
  onAddPickedToPlaylist,
  onFavoritePicked,
  onDeletePicked,
}) => {
  const [playlistMenuOpen, setPlaylistMenuOpen] = useState(false);

  return (
    <div className="space-y-2">
      {/* Top Smart Pick Helper Banner */}
      <div className="p-2.5 rounded-xl stone-panel border border-[#d4a853]/55 shadow-lg space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="stone-panel-active px-2 py-1 rounded-lg text-[#f7e7be] text-xs font-extrabold tabular-nums flex items-center gap-1">
              <CheckSquare className="w-3.5 h-3.5 text-[#d4a853]" />
              <span>{pickedCount} picked</span>
            </span>
            <span className="text-[11px] text-[#cdb999] truncate flex items-center gap-1">
              <GripVertical className="w-3.5 h-3.5 text-[#d4a853] flex-shrink-0" />
              <span>Drag finger down left covers to sweep dozens</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setPlaylistMenuOpen(false);
              onClose();
            }}
            className="iron-crest-btn px-2.5 py-1 rounded-lg text-xs font-semibold text-[#f0d594] flex items-center gap-1 flex-shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>Done</span>
          </button>
        </div>

        {/* Smart Selection Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none">
          <button
            type="button"
            onClick={onPickDozen}
            className="stone-panel-active px-2.5 py-1 rounded-lg text-[#f7e7be] text-[11px] font-bold flex items-center gap-1 whitespace-nowrap active:scale-95 transition"
          >
            <Plus className="w-3 h-3 text-[#d4a853]" />
            <span>+12 Dozen</span>
          </button>

          <button
            type="button"
            onClick={onPickSameArtist}
            disabled={pickedCount === 0}
            className="iron-crest-btn px-2.5 py-1 rounded-lg disabled:opacity-40 text-[#e7c888] text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap"
          >
            <User className="w-3 h-3 text-[#d4a853]" />
            <span>Same Artist</span>
          </button>

          <button
            type="button"
            onClick={onPickSameAlbum}
            disabled={pickedCount === 0}
            className="iron-crest-btn px-2.5 py-1 rounded-lg disabled:opacity-40 text-[#e7c888] text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap"
          >
            <Disc className="w-3 h-3 text-[#d4a853]" />
            <span>Same Album</span>
          </button>

          <button
            type="button"
            onClick={onPickAll}
            disabled={totalCount === 0}
            className="iron-crest-btn px-2.5 py-1 rounded-lg text-[#e7c888] text-[11px] font-semibold whitespace-nowrap"
          >
            All ({totalCount})
          </button>

          {pickedCount > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="iron-crest-btn px-2.5 py-1 rounded-lg text-[#a69274] hover:text-white text-[11px] font-semibold whitespace-nowrap"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Floating Bottom Batch Action Bar */}
      {pickedCount > 0 && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-xl">
          {playlistMenuOpen && playlists.length > 0 && (
            <div className="mb-2 mx-auto max-w-xs rounded-xl stone-panel border border-[#5c4935] shadow-2xl p-2 space-y-1">
              <div className="px-2.5 py-1 font-medieval text-[10px] font-bold uppercase tracking-wider text-[#d4a853]">
                Add {pickedCount} tracks to playlist
              </div>
              <div className="max-h-44 overflow-y-auto space-y-1">
                {playlists.map((pl) => (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => {
                      triggerHaptic(15);
                      setPlaylistMenuOpen(false);
                      onAddPickedToPlaylist(pl.id);
                    }}
                    className="w-full px-3 py-2 rounded-lg hover:bg-[#d4a853]/15 text-left text-xs font-semibold text-[#f5ebd6] flex items-center justify-between"
                  >
                    <span className="truncate">{pl.name}</span>
                    <span className="text-[10px] font-mono text-[#a69274]">{pl.trackIds.length}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="rounded-xl stone-panel border border-[#d4a853]/60 shadow-2xl px-2 py-2 flex items-center justify-around gap-1">
            <button
              type="button"
              onClick={() => {
                triggerHaptic(15);
                onPlayPicked();
              }}
              className="stone-panel-active flex-1 py-2 px-2 rounded-lg text-[#f7e7be] text-xs font-extrabold flex items-center justify-center gap-1 active:scale-95 transition"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(12);
                onQueuePicked();
              }}
              className="iron-crest-btn flex-1 py-2 px-2 rounded-lg text-[#e7c888] text-xs font-semibold flex items-center justify-center gap-1 active:scale-95 transition"
            >
              <ListPlus className="w-3.5 h-3.5 text-[#d4a853]" />
              <span>Queue</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                setPlaylistMenuOpen((p) => !p);
              }}
              className="iron-crest-btn flex-1 py-2 px-2 rounded-lg text-[#e7c888] text-xs font-semibold flex items-center justify-center gap-1 active:scale-95 transition"
            >
              <ListMusic className="w-3.5 h-3.5 text-[#d4a853]" />
              <span>Playlist</span>
            </button>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(15);
                onFavoritePicked();
              }}
              className="iron-crest-btn py-2 px-2.5 rounded-lg text-red-400 text-xs font-semibold flex items-center justify-center active:scale-95 transition"
              title="Favorite picked songs"
              aria-label="Favorite picked songs"
            >
              <Heart className="w-4 h-4" />
            </button>

            {hasLocalInPicked && (
              <button
                type="button"
                onClick={() => {
                  triggerHaptic(20);
                  onDeletePicked();
                }}
                className="py-2 px-2.5 rounded-lg bg-red-950/75 border border-red-500/45 hover:bg-red-900/75 text-red-300 text-xs font-semibold flex items-center justify-center active:scale-95 transition"
                title="Delete picked local songs"
                aria-label="Delete picked local songs"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
