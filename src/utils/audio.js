// src/utils/audio.js
// Unified Alice voice (ElevenLabs) + Web Audio tactile effects engine.
// Supports BOTH:
//   - narrate(segmentsArray, { onSegmentStart, shouldContinue }) (array of { text, style })
//   - narrate(singleString, restart) (legacy/ref_g8 string form)
// Static .mp3 files in audioMap.js load instantaneously with zero latency;
// unmapped strings fall back to ElevenLabs Alice API if VITE_ELEVENLABS_API_KEY is set.

import { audioMap } from './audioMap.js';
import { VOICE_ID, VOICE_MODEL, VOICE_SETTINGS } from '../config/audio.config.js';

const BASE_URL = import.meta.env.BASE_URL || '/';

let _currentAudio = null;
let _isMuted = false;
let _playbackSession = 0;
const _elevenLabsCache = new Map();

export function setMuted(muted) {
  _isMuted = Boolean(muted);
  if (_isMuted) {
    stopAudio();
  }
}

export function isMuted() {
  return _isMuted;
}

export function isAudioMuted() {
  return _isMuted;
}

/**
 * Resolve a playable URL for a narration segment ({ text, style } or string).
 * 1. Exact match in audioMap → static .mp3 asset.
 * 2. Dynamic ElevenLabs request (cached in-memory) if API key present.
 * 3. null → caller skips silently (no robotic browser TTS fallback).
 */
export async function getAudioUrl(segmentOrText) {
  const segment = typeof segmentOrText === 'string' ? { text: segmentOrText } : segmentOrText;
  const { text, style = 'statement' } = segment || {};
  if (!text) return null;

  // 1. Static pre-generated asset
  if (audioMap[text]) {
    const path = audioMap[text];
    return path.startsWith('http') ? path : `${BASE_URL}${path.replace(/^\//, '')}`;
  }

  const cacheKey = `${style}::${text}`;
  if (_elevenLabsCache.has(cacheKey)) {
    return _elevenLabsCache.get(cacheKey);
  }

  // 2. Dynamic generation via ElevenLabs (requires API key)
  const apiKey = import.meta.env?.VITE_ELEVENLABS_API_KEY;
  if (!apiKey) return null;

  try {
    const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': apiKey,
        },
        body: JSON.stringify({
          text,
          model_id: VOICE_MODEL,
          voice_settings: settings,
        }),
      }
    );

    if (!response.ok) return null;

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    _elevenLabsCache.set(cacheKey, url);
    return url;
  } catch {
    return null;
  }
}

/**
 * Hard-stop any currently playing narration and invalidate in-flight queues.
 */
export function stopAudio() {
  _playbackSession += 1;
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.onended = null;
    _currentAudio.onerror = null;
    _currentAudio.src = '';
    _currentAudio = null;
  }
}

export const stopNarration = stopAudio;

/**
 * Play a single narration segment.
 */
export async function speak(segmentOrText) {
  if (_isMuted) return;
  const sessionId = _playbackSession;
  const url = await getAudioUrl(segmentOrText);
  if (!url || sessionId !== _playbackSession || _isMuted) return;

  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio = null;
  }

  return new Promise((resolve) => {
    const audio = new Audio(url);
    _currentAudio = audio;
    audio.onended = () => {
      if (_currentAudio === audio) _currentAudio = null;
      resolve();
    };
    audio.onerror = () => {
      if (_currentAudio === audio) _currentAudio = null;
      resolve();
    };
    audio.play().catch(() => {
      if (_currentAudio === audio) _currentAudio = null;
      resolve();
    });
  });
}

/**
 * Play a sequence of narration segments back-to-back, preloading
 * segment i+1 while segment i plays.
 */
export async function narrate(segmentsOrText, optionsOrRestart = {}) {
  const segments = Array.isArray(segmentsOrText)
    ? segmentsOrText
    : segmentsOrText
    ? [typeof segmentsOrText === 'string' ? { text: segmentsOrText, style: 'statement' } : segmentsOrText]
    : [];

  if (segments.length === 0 || _isMuted) return;

  const opts = typeof optionsOrRestart === 'object' && optionsOrRestart !== null ? optionsOrRestart : {};
  const restart = typeof optionsOrRestart === 'boolean' ? optionsOrRestart : true;

  if (restart) {
    stopAudio();
  }

  const sessionId = _playbackSession;
  const { onSegmentStart, shouldContinue } = opts;

  let nextUrlPromise = getAudioUrl(segments[0]);

  for (let i = 0; i < segments.length; i++) {
    if (sessionId !== _playbackSession) return;
    if (shouldContinue && !shouldContinue()) return;
    if (_isMuted) return;

    const url = await nextUrlPromise;
    if (sessionId !== _playbackSession) return;
    if (shouldContinue && !shouldContinue()) return;

    if (i + 1 < segments.length) {
      nextUrlPromise = getAudioUrl(segments[i + 1]);
    }

    if (onSegmentStart) onSegmentStart(i, segments[i]);
    if (!url) continue;

    await new Promise((resolve) => {
      if (_currentAudio) {
        _currentAudio.pause();
        _currentAudio = null;
      }
      const audio = new Audio(url);
      _currentAudio = audio;
      audio.onended = () => {
        if (_currentAudio === audio) _currentAudio = null;
        resolve();
      };
      audio.onerror = () => {
        if (_currentAudio === audio) _currentAudio = null;
        resolve();
      };
      audio.play().catch(() => {
        if (_currentAudio === audio) _currentAudio = null;
        resolve();
      });
    });
  }
}

export function preloadNarration(segment) {
  return getAudioUrl(segment);
}

// ── Lightweight Web Audio API sound effects ───────────────────────────────
let _audioCtx = null;
function getCtx() {
  if (!_audioCtx && typeof window !== 'undefined') {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) _audioCtx = new AC();
  }
  if (_audioCtx && _audioCtx.state === 'suspended') {
    _audioCtx.resume().catch(() => {});
  }
  return _audioCtx;
}

function tone(freq, dur, type = 'sine', vol = 0.16) {
  if (_isMuted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch {
    // Ignore audio context blocked
  }
}

export const playClickSound = () => tone(560, 0.05, 'sine', 0.08);
export const playCorrectChime = () => {
  tone(523.25, 0.1, 'triangle', 0.14);
  setTimeout(() => tone(659.25, 0.12, 'triangle', 0.14), 80);
  setTimeout(() => tone(783.99, 0.18, 'triangle', 0.14), 160);
};

export const sounds = {
  click: playClickSound,
  correct: playCorrectChime,
  wrong: () => tone(190, 0.22, 'sawtooth', 0.12),
  streak: () => {
    tone(659.25, 0.1, 'triangle', 0.14);
    setTimeout(() => tone(880, 0.18, 'triangle', 0.14), 80);
  },
  badge: () => {
    tone(523.25, 0.12, 'triangle', 0.14);
    setTimeout(() => tone(659.25, 0.12, 'triangle', 0.14), 100);
    setTimeout(() => tone(880, 0.22, 'triangle', 0.16), 200);
  },
};
