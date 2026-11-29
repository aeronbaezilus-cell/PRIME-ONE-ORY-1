import React, { useState, useMemo, useRef } from 'react';
import {
  Plus,
  Search,
  ArrowLeft,
  Play,
  Trash2,
  ChevronRight,
} from 'lucide-react';
import { Track, Playlist } from '../types/music';
import { triggerHaptic } from '../services/audioEngine';
import { TrackListItem } from './TrackListItem';
import { PredictiveBackContainer, PredictiveBackHandle } from './PredictiveBackContainer';
import { FastScroller } from './FastScroller';
import { useDragPick } from '../hooks/useDragPick';
import { SmartPickBar, SmartPickBatchActions } from './SmartPickBar';
import {
  EngravedNoteIcon,
  EngravedHeartIcon,
  EngravedClockPlusIcon,
  EngravedClockPlayIcon,
  EngravedFlameIcon,
  EngravedBanSealIcon,
  EngravedPlaylistIcon,
} from './MedievalIcons';

interface PlaylistsLibraryViewProps {
  tracks: Track[];
  playlists: Playlist[];
  currentTrack: Track | null;
  isPlaying: boolean;
  playbackProgress: number;
  showWaveforms: boolean;
  canUploadToDrive: boolean;
  onSelectTrack: (track: Track) => void;
  onPlayList: (tracks: Track[]) => void;
  onCreatePlaylist: (name: string) => void;
  onDeletePlaylist: (id: string) => void;
  onToggleFavorite: (trackId: string) => void;
  onEditTags: (track: Track) => void;
  onAddToQueue: (track: Track) => void;
  onAddToPlaylist: (playlistId: string, trackId: string) => void;
  onUploadToDrive?: (track: Track) => void;
  onDeleteLocal?: (trackId: string) => void;
  batchActions?: SmartPickBatchActions;
}

type SmartBucket =
  | { kind: 'smart'; id: 'all' | 'favorites' | 'recent_added' | 'recent_played' | 'most_played' | 'not_played'; label: string }
  | { kind: 'playlist'; id: string; label: string };

export const PlaylistsLibraryView: React.FC<PlaylistsLibraryViewProps> = React.memo(({
  tracks,
  playlists,
  currentTrack,
  isPlaying,
  playbackProgress,
  showWaveforms,
  canUploadToDrive,
  onSelectTrack,
  onPlayList,
  onCreatePlaylist,
  onDeletePlaylist,
  onToggleFavorite,
  onEditTags,
  onAddToQueue,
  onAddToPlaylist,
  onUploadToDrive,
  onDeleteLocal,
  batchActions,
}) => {
  const [activeBucket, setActiveBucket] = useState<SmartBucket | null>(null);
  const [playlistSearch, setPlaylistSearch] = useState('');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newName, setNewName] = useState('');
  const backHandleRef = useRef<PredictiveBackHandle | null>(null);

  const smartLists = useMemo(() => {
    const favorites = tracks.filter((t) => t.isFavorite);
    const recentlyAdded = [...tracks].sort((a, b) => (b.dateAdded || 0) - (a.dateAdded || 0));
    const recentlyPlayed = [...tracks]
      .filter((t) => Boolean(t.lastPlayedAt))
      .sort((a, b) => (b.lastPlayedAt || 0) - (a.lastPlayedAt || 0));
    const mostPlayed = [...tracks]
      .filter((t) => (t.playCount || 0) > 0)
      .sort((a, b) => (b.playCount || 0) - (a.playCount || 0));
    const notPlayed = tracks.filter((t) => !t.playCount || t.playCount === 0);

    return {
      all: tracks,
      favorites,
      recent_added: recentlyAdded,
      recent_played: recentlyPlayed,
      most_played: mostPlayed,
      not_played: notPlayed,
    };
  }, [tracks]);

  const filteredPlaylists = useMemo(() => {
    const q = playlistSearch.trim().toLowerCase();
    if (!q) return playlists;
    return playlists.filter((p) => p.name.toLowerCase().includes(q));
  }, [playlists, playlistSearch]);

  const bucketTracks = useMemo(() => {
    if (!activeBucket) return [];
    let list: Track[] = [];
    if (activeBucket.kind === 'smart') {
      list = smartLists[activeBucket.id] || [];
    } else {
      const pl = playlists.find((p) => p.id === activeBucket.id);
      list = pl
        ? pl.trackIds
            .map((id) => tracks.find((t) => t.id === id))
            .filter((t): t is Track => Boolean(t))
        : [];
    }
    const q = playlistSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.artist.toLowerCase().includes(q) ||
        t.album.toLowerCase().includes(q)
    );
  }, [activeBucket, smartLists, playlists, tracks, playlistSearch]);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    triggerHaptic(20);
    onCreatePlaylist(newName.trim());
    setNewName('');
    setShowCreateForm(false);
  };

  const SMART_ROWS: {
    id: 'all' | 'favorites' | 'recent_added' | 'recent_played' | 'most_played' | 'not_played';
    label: string;
    count: number;
    icon: React.FC<{ className?: string }>;
  }[] = [
    { id: 'all', label: 'All songs', count: smartLists.all.length, icon: EngravedNoteIcon },
    { id: 'favorites', label: 'Favorites', count: smartLists.favorites.length, icon: EngravedHeartIcon },
    { id: 'recent_added', label: 'Recently added', count: smartLists.recent_added.length, icon: EngravedClockPlusIcon },
    { id: 'recent_played', label: 'Recently played', count: smartLists.recent_played.length, icon: EngravedClockPlayIcon },
    { id: 'most_played', label: 'Most played', count: smartLists.most_played.length, icon: EngravedFlameIcon },
    { id: 'not_played', label: 'Not played', count: smartLists.not_played.length, icon: EngravedBanSealIcon },
  ];

  const dragPick = useDragPick({ tracks: bucketTracks });

  const handleCloseBucket = () => {
    dragPick.exitPickMode();
    setActiveBucket(null);
    setPlaylistSearch('');
  };

  const rootScreen = (
    <div className="flex flex-col min-h-[68vh]">
      {/* Medieval Stone Smart Categories Panel */}
      <div className="stone-panel rounded-xl overflow-hidden divide-y divide-[#2e261f]">
        {SMART_ROWS.map((row) => {
          const Icon = row.icon;
          return (
            <button
              key={row.id}
              type="button"
              onClick={() => {
                triggerHaptic(10);
                setActiveBucket({ kind: 'smart', id: row.id, label: row.label });
                setPlaylistSearch('');
              }}
              className="w-full px-3.5 py-3 hover:bg-[#d4a853]/[0.08] active:bg-[#8b1b24]/25 flex items-center justify-between transition text-left min-h-[50px]"
            >
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-lg iron-crest-btn flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <span className="text-[15px] font-medium text-[#f4ead1] tracking-wide">
                  {row.label}
                </span>
              </div>
              <span className="text-xs font-mono text-[#b89b67] tabular-nums">{row.count}</span>
            </button>
          );
        })}
      </div>

      {/* Ornate Iron Divider + Gold Engraved Heading */}
      <div className="my-3.5 flex items-center gap-3 px-1">
        <span className="font-medieval text-sm font-bold tracking-wider medieval-gold-text">
          Your playlists
        </span>
        <div className="flex-1 h-[1px] bg-gradient-to-r from-[#6c5534] via-[#3a2f26] to-transparent" />
        <span className="text-[11px] font-mono text-[#a38b61] tabular-nums">{playlists.length}</span>
      </div>

      {/* Engraved Playlist Stone Cards */}
      <div className="flex-1 space-y-2">
        {filteredPlaylists.map((pl) => (
          <button
            key={pl.id}
            type="button"
            onClick={() => {
              triggerHaptic(10);
              setActiveBucket({ kind: 'playlist', id: pl.id, label: pl.name });
              setPlaylistSearch('');
            }}
            className="w-full px-3.5 py-3 rounded-xl stone-panel hover:border-[#d4a853]/70 active:scale-[0.99] flex items-center justify-between transition text-left min-h-[52px] group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <EngravedPlaylistIcon className="w-6 h-6 flex-shrink-0" />
              <span className="font-medieval text-[14px] font-semibold text-[#ecd9ae] group-hover:text-[#fae8be] truncate tracking-wide">
                {pl.name}
              </span>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-xs font-mono text-[#b89b67] tabular-nums">
                {pl.trackIds.length}
              </span>
              <ChevronRight className="w-3.5 h-3.5 text-[#7c6642] group-hover:text-[#d4a853]" />
            </div>
          </button>
        ))}

        {showCreateForm ? (
          <form
            onSubmit={handleCreateSubmit}
            className="mt-2 p-3 rounded-xl stone-panel border-[#d4a853]/55 flex gap-2"
          >
            <input
              type="text"
              autoFocus
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Name new playlist..."
              className="flex-1 gothic-search-shell rounded-lg px-3 py-2 text-xs text-[#f5ebd4] placeholder-[#8f7b58] focus:outline-none"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-gradient-to-b from-[#d4a853] to-[#9b6e24] text-[#0c0a0d] font-medieval text-xs font-extrabold tracking-wide shadow-md"
            >
              Create
            </button>
          </form>
        ) : (
          <button
            type="button"
            onClick={() => {
              triggerHaptic(10);
              setShowCreateForm(true);
            }}
            className="mt-2 px-4 py-2.5 rounded-xl iron-crest-btn hover:border-[#d4a853]/70 text-xs font-medieval font-bold tracking-wide text-[#e7c888] inline-flex items-center gap-2 min-h-[44px] transition"
          >
            <Plus className="w-4 h-4 text-[#d4a853]" />
            <span>New playlist</span>
          </button>
        )}
      </div>

      {/* Bottom Gothic Playlist Search Bar */}
      <div className="mt-4 pt-3 border-t border-[#322921]">
        <div className="relative flex items-center gothic-search-shell rounded-xl px-1">
          <Search className="w-4 h-4 ml-2.5 text-[#b89b67] pointer-events-none flex-shrink-0" />
          <input
            type="text"
            value={playlistSearch}
            onChange={(e) => setPlaylistSearch(e.target.value)}
            placeholder="Search a playlist..."
            className="w-full bg-transparent py-2.5 px-2.5 text-xs text-[#f4ead1] placeholder-[#8e7b5a] focus:outline-none"
          />
          <ChevronRight className="w-4 h-4 mr-2 text-[#7d6846] flex-shrink-0" />
        </div>
      </div>
    </div>
  );

  const detailScreen = activeBucket ? (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#3a2f25]">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => {
              triggerHaptic(10);
              if (backHandleRef.current) {
                backHandleRef.current.triggerBack();
              } else {
                handleCloseBucket();
              }
            }}
            className="p-2 -ml-1 rounded-xl iron-crest-btn text-[#e7c888] min-w-[44px] min-h-[44px] flex items-center justify-center"
            aria-label="Back to Playlists"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h2 className="font-medieval text-base font-bold medieval-gold-text truncate">
              {activeBucket.label}
            </h2>
            <div className="text-[11px] font-mono text-[#b59c72] tabular-nums">
              {bucketTracks.length} songs
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {batchActions && bucketTracks.length > 0 && !dragPick.isPickMode && (
            <button
              type="button"
              onClick={dragPick.enterPickMode}
              className="px-2.5 py-2 rounded-xl iron-crest-btn text-xs font-semibold text-[#e7c888]"
            >
              Pick
            </button>
          )}
          {bucketTracks.length > 0 && (
            <button
              type="button"
              onClick={() => onPlayList(bucketTracks)}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-b from-[#d4a853] to-[#9b6e24] text-[#09080b] text-xs font-extrabold flex items-center gap-1.5 shadow-md"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Play All</span>
            </button>
          )}
          {activeBucket.kind === 'playlist' && playlists.length > 1 && (
            <button
              type="button"
              onClick={() => {
                onDeletePlaylist(activeBucket.id);
                setActiveBucket(null);
              }}
              className="p-2 rounded-xl iron-crest-btn hover:border-red-500/60 text-[#b89b67] hover:text-red-300"
              title="Delete playlist"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {dragPick.isPickMode && batchActions && (
        <SmartPickBar
          pickedCount={dragPick.pickedCount}
          totalCount={bucketTracks.length}
          playlists={playlists}
          hasLocalInPicked={bucketTracks.some((t) => dragPick.pickedIds.has(t.id) && t.isLocal)}
          onClose={dragPick.exitPickMode}
          onPickDozen={() => dragPick.pickDozen(12)}
          onPickSameArtist={dragPick.pickSameArtist}
          onPickSameAlbum={dragPick.pickSameAlbum}
          onPickAll={dragPick.pickAll}
          onClear={dragPick.clearPicked}
          onPlayPicked={() => {
            const sel = bucketTracks.filter((t) => dragPick.pickedIds.has(t.id));
            batchActions.onPlayTracks(sel);
            dragPick.exitPickMode();
          }}
          onQueuePicked={() => {
            const sel = bucketTracks.filter((t) => dragPick.pickedIds.has(t.id));
            batchActions.onQueueTracks(sel);
            dragPick.exitPickMode();
          }}
          onAddPickedToPlaylist={(plId) => {
            const ids = bucketTracks.filter((t) => dragPick.pickedIds.has(t.id)).map((t) => t.id);
            batchActions.onAddTracksToPlaylist(plId, ids);
            dragPick.exitPickMode();
          }}
          onFavoritePicked={() => {
            const ids = bucketTracks.filter((t) => dragPick.pickedIds.has(t.id)).map((t) => t.id);
            batchActions.onFavoriteTracks(ids);
            dragPick.exitPickMode();
          }}
          onDeletePicked={() => {
            const ids = bucketTracks
              .filter((t) => dragPick.pickedIds.has(t.id) && t.isLocal)
              .map((t) => t.id);
            batchActions.onDeleteTracks(ids);
            dragPick.exitPickMode();
          }}
        />
      )}

      <div className="relative flex items-center gothic-search-shell rounded-xl px-1">
        <Search className="w-4 h-4 ml-2.5 text-[#b89b67] pointer-events-none" />
        <input
          type="text"
          value={playlistSearch}
          onChange={(e) => setPlaylistSearch(e.target.value)}
          placeholder={`Search in ${activeBucket.label}...`}
          className="w-full bg-transparent py-2 px-2.5 text-xs text-[#f4ead1] placeholder-[#8e7b5a] focus:outline-none"
        />
      </div>

      <div className="space-y-2.5">
        {bucketTracks.length > 0 ? (
          bucketTracks.map((tr, idx) => (
            <TrackListItem
              key={tr.id}
              track={tr}
              isCurrent={currentTrack?.id === tr.id}
              isPlaying={isPlaying}
              playbackProgress={currentTrack?.id === tr.id ? playbackProgress : 0}
              showWaveforms={showWaveforms}
              playlists={playlists}
              canUploadToDrive={canUploadToDrive}
              pickIndex={batchActions ? idx : undefined}
              pickMode={dragPick.isPickMode}
              isPicked={dragPick.pickedIds.has(tr.id)}
              onTogglePick={dragPick.togglePick}
              onPickRailPointerDown={dragPick.handlePickRailPointerDown}
              onItemPointerDown={dragPick.handleItemPointerDown}
              onSelect={onSelectTrack}
              onToggleFavorite={onToggleFavorite}
              onEditTags={onEditTags}
              onAddToQueue={onAddToQueue}
              onAddToPlaylist={onAddToPlaylist}
              onUploadToDrive={onUploadToDrive}
              onDeleteLocal={onDeleteLocal}
            />
          ))
        ) : (
          <div className="py-12 text-center text-xs text-[#b59c72] stone-panel rounded-2xl">
            No tracks in this collection yet.
          </div>
        )}
      </div>
    </div>
  ) : null;

  return (
    <>
      <PredictiveBackContainer
        ref={backHandleRef}
        canGoBack={Boolean(activeBucket)}
        onBack={handleCloseBucket}
        backgroundContent={rootScreen}
        foregroundContent={detailScreen}
      />
      {activeBucket && (
        <FastScroller items={bucketTracks} getLabel={(t) => t.title} />
      )}
    </>
  );
});

PlaylistsLibraryView.displayName = 'PlaylistsLibraryView';
