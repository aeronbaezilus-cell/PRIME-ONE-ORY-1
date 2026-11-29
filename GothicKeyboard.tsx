/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ArrowUp, Delete, Search, ChevronDown } from 'lucide-react';
import { triggerHaptic } from '../services/audioEngine';

interface GothicKeyboardProps {
  onInsert: (text: string) => void;
  onBackspace: () => void;
  onSubmitSearch: () => void;
  onClose: () => void;
}

const LETTER_ROWS = [
  [
    { key: 'q', num: '1' },
    { key: 'w', num: '2' },
    { key: 'e', num: '3' },
    { key: 'r', num: '4' },
    { key: 't', num: '5' },
    { key: 'y', num: '6' },
    { key: 'u', num: '7' },
    { key: 'i', num: '8' },
    { key: 'o', num: '9' },
    { key: 'p', num: '0' },
  ],
  [
    { key: 'a', num: '' },
    { key: 's', num: '' },
    { key: 'd', num: '' },
    { key: 'f', num: '' },
    { key: 'g', num: '' },
    { key: 'h', num: '' },
    { key: 'j', num: '' },
    { key: 'k', num: '' },
    { key: 'l', num: '' },
  ],
  [
    { key: 'z', num: '' },
    { key: 'x', num: '' },
    { key: 'c', num: '' },
    { key: 'v', num: '' },
    { key: 'b', num: '' },
    { key: 'n', num: '' },
    { key: 'm', num: '' },
  ],
];

const SYMBOL_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
  ['-', '/', ':', ';', '(', ')', '&', '@', '"'],
  ["'", '?', '!', '#', '+', '*', '='],
];

export const GothicKeyboard: React.FC<GothicKeyboardProps> = ({
  onInsert,
  onBackspace,
  onSubmitSearch,
  onClose,
}) => {
  const [shiftActive, setShiftActive] = useState(false);
  const [numbersMode, setNumbersMode] = useState(false);

  const handleKeyPress = (ch: string) => {
    triggerHaptic(8);
    const output = !numbersMode && shiftActive ? ch.toUpperCase() : ch;
    onInsert(output);
    if (shiftActive) setShiftActive(false);
  };

  return (
    <div
      role="region"
      aria-label="Gothic Search Keyboard"
      className="mt-3 rounded-2xl border border-[#4a3c2f] bg-gradient-to-b from-[#171319]/98 via-[#100e13]/99 to-[#08070a] p-2 sm:p-2.5 shadow-[inset_0_1px_0_rgba(235,200,130,0.16),0_16px_38px_rgba(0,0,0,0.85)] select-none"
    >
      {/* Subtle top iron bar with quick collapse */}
      <div className="flex items-center justify-between px-1 pb-1.5 mb-1.5 border-b border-[#342b24]">
        <span className="font-medieval text-[10px] tracking-widest uppercase text-[#c9a259]">
          Gothic Keystone
        </span>
        <button
          type="button"
          onClick={() => {
            triggerHaptic(8);
            onClose();
          }}
          className="px-2 py-0.5 rounded-md text-[10px] font-semibold text-stone-300 hover:text-[#f0d594] hover:bg-white/5 flex items-center gap-1"
          aria-label="Hide Gothic Keyboard"
        >
          <span>Hide</span>
          <ChevronDown className="w-3.5 h-3.5" />
        </button>
      </div>

      {!numbersMode ? (
        <div className="space-y-1.5">
          {/* Row 1 */}
          <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
            {LETTER_ROWS[0].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleKeyPress(item.key)}
                className="relative h-11 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] shadow-[inset_0_1px_0_rgba(244,226,184,0.15),0_2px_4px_rgba(0,0,0,0.75)] active:translate-y-0.5 active:border-[#d4a853] flex items-center justify-center transition"
              >
                <span className="font-medieval text-[15px] font-semibold text-[#f3e6c8]">
                  {shiftActive ? item.key.toUpperCase() : item.key}
                </span>
                <span className="absolute top-0.5 right-1 text-[8px] font-mono text-[#9c8763]">
                  {item.num}
                </span>
              </button>
            ))}
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-9 gap-1 sm:gap-1.5 px-3 sm:px-5">
            {LETTER_ROWS[1].map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => handleKeyPress(item.key)}
                className="h-11 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] shadow-[inset_0_1px_0_rgba(244,226,184,0.15),0_2px_4px_rgba(0,0,0,0.75)] active:translate-y-0.5 active:border-[#d4a853] flex items-center justify-center transition"
              >
                <span className="font-medieval text-[15px] font-semibold text-[#f3e6c8]">
                  {shiftActive ? item.key.toUpperCase() : item.key}
                </span>
              </button>
            ))}
          </div>

          {/* Row 3 */}
          <div className="flex items-center gap-1 sm:gap-1.5">
            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                setShiftActive((p) => !p);
              }}
              aria-label="Toggle Shift"
              className={`h-11 px-3 sm:px-4 rounded-lg border shadow-[0_2px_4px_rgba(0,0,0,0.75)] active:translate-y-0.5 flex items-center justify-center transition flex-shrink-0 ${
                shiftActive
                  ? 'bg-gradient-to-b from-[#7a1922] to-[#3f0c11] border-[#d4a853] text-[#f7e7be]'
                  : 'bg-gradient-to-b from-[#2a2124] to-[#161114] border-[#5f3535] text-[#e2be76]'
              }`}
            >
              <ArrowUp className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-7 gap-1 sm:gap-1.5 flex-1">
              {LETTER_ROWS[2].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => handleKeyPress(item.key)}
                  className="h-11 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] shadow-[inset_0_1px_0_rgba(244,226,184,0.15),0_2px_4px_rgba(0,0,0,0.75)] active:translate-y-0.5 active:border-[#d4a853] flex items-center justify-center transition"
                >
                  <span className="font-medieval text-[15px] font-semibold text-[#f3e6c8]">
                    {shiftActive ? item.key.toUpperCase() : item.key}
                  </span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                onBackspace();
              }}
              aria-label="Backspace"
              className="h-11 px-3 sm:px-4 rounded-lg bg-gradient-to-b from-[#4f171d] to-[#240a0e] border border-[#96363c] text-[#f3e6c8] shadow-[inset_0_1px_0_rgba(244,226,184,0.12),0_2px_4px_rgba(0,0,0,0.75)] active:translate-y-0.5 flex items-center justify-center transition flex-shrink-0"
            >
              <Delete className="w-4 h-4 text-[#e7c888]" />
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-1.5">
          <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
            {SYMBOL_ROWS[0].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => handleKeyPress(ch)}
                className="h-11 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] active:translate-y-0.5 flex items-center justify-center font-medieval text-[15px] font-semibold text-[#f3e6c8]"
              >
                {ch}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-9 gap-1 sm:gap-1.5 px-3 sm:px-5">
            {SYMBOL_ROWS[1].map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => handleKeyPress(ch)}
                className="h-11 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] active:translate-y-0.5 flex items-center justify-center font-medieval text-[15px] font-semibold text-[#f3e6c8]"
              >
                {ch}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 sm:gap-1.5">
            <div className="grid grid-cols-7 gap-1 sm:gap-1.5 flex-1">
              {SYMBOL_ROWS[2].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => handleKeyPress(ch)}
                  className="h-11 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] active:translate-y-0.5 flex items-center justify-center font-medieval text-[15px] font-semibold text-[#f3e6c8]"
                >
                  {ch}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                triggerHaptic(10);
                onBackspace();
              }}
              aria-label="Backspace"
              className="h-11 px-3.5 rounded-lg bg-gradient-to-b from-[#4f171d] to-[#240a0e] border border-[#96363c] text-[#f3e6c8] active:translate-y-0.5 flex items-center justify-center"
            >
              <Delete className="w-4 h-4 text-[#e7c888]" />
            </button>
          </div>
        </div>
      )}

      {/* Row 4: ?123 | , | Spacebar | . | Search Keystone */}
      <div className="mt-1.5 flex items-center gap-1 sm:gap-1.5">
        <button
          type="button"
          onClick={() => {
            triggerHaptic(10);
            setNumbersMode((p) => !p);
          }}
          className="h-11 px-3 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#4a3c2f] font-medieval text-xs font-bold text-[#d4a853] active:translate-y-0.5 flex items-center justify-center flex-shrink-0"
        >
          {numbersMode ? 'ABC' : '?123'}
        </button>

        <button
          type="button"
          onClick={() => handleKeyPress(',')}
          className="h-11 w-9 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] font-medieval text-base text-[#e7c888] active:translate-y-0.5 flex items-center justify-center flex-shrink-0"
          aria-label="Comma"
        >
          ,
        </button>

        <button
          type="button"
          onClick={() => handleKeyPress(' ')}
          className="h-11 flex-1 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#4a3c2f] shadow-[inset_0_1px_0_rgba(244,226,184,0.14)] active:translate-y-0.5 flex items-center justify-center font-medieval text-[11px] tracking-[0.22em] text-[#cdb17c]"
        >
          EN · PRIME
        </button>

        <button
          type="button"
          onClick={() => handleKeyPress('.')}
          className="h-11 w-9 rounded-lg bg-gradient-to-b from-[#231e25] to-[#131016] border border-[#473b2f] font-medieval text-base text-[#e7c888] active:translate-y-0.5 flex items-center justify-center flex-shrink-0"
          aria-label="Period"
        >
          .
        </button>

        <button
          type="button"
          onClick={() => {
            triggerHaptic(15);
            onSubmitSearch();
          }}
          aria-label="Search Library"
          className="h-11 px-4 rounded-lg bg-gradient-to-b from-[#8b1b24] to-[#470d12] border border-[#d4a853]/80 text-[#f7e7be] shadow-[inset_0_1px_0_rgba(247,231,190,0.28),0_0_10px_rgba(158,28,36,0.5)] active:translate-y-0.5 flex items-center justify-center flex-shrink-0"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
