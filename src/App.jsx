import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Trophy,
  Swords,
  Users,
  BarChart3,
  Plus,
  Play,
  RotateCcw,
  Lock,
  Unlock,
  ArrowRight,
  Crown,
  Gift,
  Pause,
  Trash2,
  Search,
  ArrowUp,
  ArrowDown,
  Coins,
  Upload,
  Shield,
  UserPlus,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Save,
  Download,
  Volume2,
  VolumeX,
  Ban,
  LogIn,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';

// ========================================================================
// CONFIGURACIÓN DE FIREBASE (GAMA DELTA LEAGUE)
// ========================================================================
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDvyexQuvabyOWXixQp37VHG2AGfrc-O7A',
  authDomain: 'gama-delta-league.firebaseapp.com',
  projectId: 'gama-delta-league',
  storageBucket: 'gama-delta-league.firebasestorage.app',
  messagingSenderId: '996544356681',
  appId: '1:996544356681:web:b33e68629ce7cf503d7a98',
  measurementId: 'G-KDSNHBRX56',
};

const INITIAL_ADMIN_EMAILS = ['santosortiz.oaao@gmail.com'].filter(Boolean);

let firebaseApp = null;
let auth = null;
let db = null;
try {
  firebaseApp = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
  auth = getAuth(firebaseApp);
  db = getFirestore(firebaseApp);
} catch {
  // Modo local si no hay SDK de Firebase
}

// ========================================================================
// CONSTANTES GLOBALES & TEMAS
// ========================================================================
const STORAGE_KEY = 'beyblade_x_league_v9_stable';

const THEMES = {
  red: {
    id: 'red',
    name: 'Negro & Rojo',
    accentHex: '#FF1E42',
    accentGlow: 'rgba(255, 30, 66, 0.28)',
    accentSoft: 'rgba(255, 30, 66, 0.14)',
    accentBorder: 'rgba(255, 30, 66, 0.45)',
    accentText: 'text-[#FF1E42]',
    primaryBtn:
      'bg-[#FF1E42] hover:bg-[#e01839] text-white shadow-[0_0_20px_rgba(255,30,66,0.35)]',
    badgeBg: 'bg-[#FF1E42]/15 text-[#FF1E42] border-[#FF1E42]/40',
    navActiveText: 'text-[#FF1E42]',
    cardBg: 'bg-[#0b0d12] border-white/[0.08]',
  },
  cyan: {
    id: 'cyan',
    name: 'Negro & Turquesa',
    accentHex: '#00F5FF',
    accentGlow: 'rgba(0, 245, 255, 0.26)',
    accentSoft: 'rgba(0, 245, 255, 0.12)',
    accentBorder: 'rgba(0, 245, 255, 0.45)',
    accentText: 'text-[#00F5FF]',
    primaryBtn:
      'bg-[#00F5FF] hover:bg-[#00dce6] text-black shadow-[0_0_20px_rgba(0,245,255,0.35)]',
    badgeBg: 'bg-[#00F5FF]/15 text-[#00F5FF] border-[#00F5FF]/40',
    navActiveText: 'text-[#00F5FF]',
    cardBg: 'bg-[#0b0d12] border-white/[0.08]',
  },
  yellow: {
    id: 'yellow',
    name: 'Negro & Amarillo',
    accentHex: '#FFE600',
    accentGlow: 'rgba(255, 230, 0, 0.24)',
    accentSoft: 'rgba(255, 230, 0, 0.12)',
    accentBorder: 'rgba(255, 230, 0, 0.45)',
    accentText: 'text-[#FFE600]',
    primaryBtn:
      'bg-[#FFE600] hover:bg-[#e6cf00] text-black shadow-[0_0_20px_rgba(255,230,0,0.32)]',
    badgeBg: 'bg-[#FFE600]/15 text-[#FFE600] border-[#FFE600]/40',
    navActiveText: 'text-[#FFE600]',
    cardBg: 'bg-[#0b0d12] border-white/[0.08]',
  },
  pink: {
    id: 'pink',
    name: 'Negro & Rosa',
    accentHex: '#FF2A9D',
    accentGlow: 'rgba(255, 42, 157, 0.26)',
    accentSoft: 'rgba(255, 42, 157, 0.12)',
    accentBorder: 'rgba(255, 42, 157, 0.45)',
    accentText: 'text-[#FF2A9D]',
    primaryBtn:
      'bg-[#FF2A9D] hover:bg-[#e02289] text-white shadow-[0_0_20px_rgba(255,42,157,0.35)]',
    badgeBg: 'bg-[#FF2A9D]/15 text-[#FF2A9D] border-[#FF2A9D]/40',
    navActiveText: 'text-[#FF2A9D]',
    cardBg: 'bg-[#0b0d12] border-white/[0.08]',
  },
  lime: {
    id: 'lime',
    name: 'Negro & Verde Fosfo',
    accentHex: '#7CFF00',
    accentGlow: 'rgba(124, 255, 0, 0.24)',
    accentSoft: 'rgba(124, 255, 0, 0.12)',
    accentBorder: 'rgba(124, 255, 0, 0.45)',
    accentText: 'text-[#7CFF00]',
    primaryBtn:
      'bg-[#7CFF00] hover:bg-[#6ee600] text-black shadow-[0_0_20px_rgba(124,255,0,0.32)]',
    badgeBg: 'bg-[#7CFF00]/15 text-[#7CFF00] border-[#7CFF00]/40',
    navActiveText: 'text-[#7CFF00]',
    cardBg: 'bg-[#0b0d12] border-white/[0.08]',
  },
};

const FINISH_POINTS = {
  spin: 1,
  over: 2,
  burst: 2,
  xtreme: 3,
  xzero: 3,
  auto: 1,
};

const BLADE_OPTIONS = [
  { name: 'Aero Pegasus', type: 'Attack', color: '#00F5D4' },
  { name: 'Phoenix Wing', type: 'Attack', color: '#FF2D46' },
  { name: 'Wizard Rod', type: 'Stamina', color: '#FFE600' },
  { name: 'Cobalt Dragoon', type: 'Attack', color: '#00E5FF' },
  { name: 'Dran Buster', type: 'Attack', color: '#2B6CFF' },
  { name: 'Silver Wolf', type: 'Stamina', color: '#CBD5E1' },
  { name: 'Shark Edge', type: 'Attack', color: '#A855F7' },
  { name: 'Knight Mail', type: 'Defense', color: '#22C55E' },
  { name: 'Impact Drake', type: 'Attack', color: '#38BDF8' },
  { name: 'Hells Scythe', type: 'Balance', color: '#F97316' },
  { name: 'Tyranno Beat', type: 'Attack', color: '#EF4444' },
  { name: 'Golem Rock', type: 'Defense', color: '#94A3B8' },
];

const BIT_OPTIONS = [
  { name: 'Level', type: 'Balance', color: '#06B6D4' },
  { name: 'Rush', type: 'Attack', color: '#FF5722' },
  { name: 'Flat', type: 'Attack', color: '#2563EB' },
  { name: 'Low Flat', type: 'Attack', color: '#7C3AED' },
  { name: 'Ball', type: 'Stamina', color: '#FACC15' },
  { name: 'Orb', type: 'Stamina', color: '#10B981' },
  { name: 'Hexa', type: 'Balance', color: '#EC4899' },
  { name: 'Point', type: 'Balance', color: '#F97316' },
  { name: 'Free Ball', type: 'Stamina', color: '#EAB308' },
  { name: 'Elevate', type: 'Balance', color: '#00F5FF' },
];

const DEFAULT_DECK = () => [
  { blade: 'Aero Pegasus', ratchet: '1-70', bit: 'Level' },
  { blade: 'Wizard Rod', ratchet: '9-60', bit: 'Ball' },
  { blade: 'Phoenix Wing', ratchet: '3-60', bit: 'Rush' },
];

function compressImageToDataUrl(file, maxWidth = 900, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

// ========================================================================
// UTILIDADES DE ELO, ESTILO DE JUEGO, GRUPOS & SUIZO
// ========================================================================
function computeEloDelta(winnerElo, loserElo, k = 32) {
  const expectedWinner = 1 / (1 + Math.pow(10, (loserElo - winnerElo) / 400));
  const delta = Math.max(8, Math.round(k * (1 - expectedWinner)));
  return { winnerDelta: delta, loserDelta: -delta };
}

function getPlaystyleBreakdown(player) {
  const spin = Number(player?.spin || 0);
  const over = Number(player?.over || 0);
  const burst = Number(player?.burst || 0);
  const xtreme = Number(player?.xtreme || 0);
  const xzero = Number(player?.xzero || 0);

  const atkRaw = burst * 2.0 + xtreme * 2.5 + xzero * 3.0 + over * 2 * 0.3;
  const defRaw = over * 2 * 0.35;
  const resRaw = spin * 1.0;
  const balRaw = over * 2 * 0.35 + (burst * 2.0 + xtreme * 2.5 + xzero * 3.0 + spin * 1.0) * 0.28;
  const total = Math.max(1, atkRaw + defRaw + resRaw + balRaw);

  const atk = Math.round((atkRaw / total) * 100);
  const def = Math.round((defRaw / total) * 100);
  const res = Math.round((resRaw / total) * 100);
  const bal = Math.max(0, 100 - atk - def - res);

  const entries = [
    { label: 'Ataque', pct: atk, color: '#EF4444' },
    { label: 'Defensa', pct: def, color: '#3B82F6' },
    { label: 'Resistencia', pct: res, color: '#22C55E' },
    { label: 'Balance', pct: bal, color: '#EAB308' },
  ];
  const dominant = [...entries].sort((a, b) => b.pct - a.pct)[0];
  return { entries, dominant };
}

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'B';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function computeGroupStandings(groupPlayerIds = [], groupMatches = [], playersMap = {}) {
  const stats = {};
  groupPlayerIds.forEach((id) => {
    stats[id] = {
      id,
      name: playersMap[id]?.name || 'Blader',
      pj: 0,
      wins: 0,
      losses: 0,
      pf: 0,
      pc: 0,
      diff: 0,
    };
  });

  groupMatches.forEach((m) => {
    if (m.status !== 'completed' || !m.winnerId) return;
    const p1 = m.player1Id;
    const p2 = m.player2Id;
    const s1 = Number(m.score1 ?? 0);
    const s2 = Number(m.score2 ?? 0);

    if (stats[p1]) {
      stats[p1].pj += 1;
      stats[p1].pf += s1;
      stats[p1].pc += s2;
      if (m.winnerId === p1) stats[p1].wins += 1;
      else stats[p1].losses += 1;
      stats[p1].diff = stats[p1].pf - stats[p1].pc;
    }
    if (stats[p2]) {
      stats[p2].pj += 1;
      stats[p2].pf += s2;
      stats[p2].pc += s1;
      if (m.winnerId === p2) stats[p2].wins += 1;
      else stats[p2].losses += 1;
      stats[p2].diff = stats[p2].pf - stats[p2].pc;
    }
  });

  return Object.values(stats).sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.diff !== a.diff) return b.diff - a.diff;
    if (b.pf !== a.pf) return b.pf - a.pf;
    return a.name.localeCompare(b.name);
  });
}

function computeSwissStandings(playerIds = [], swissMatches = [], playersMap = {}) {
  const stats = {};
  const opponents = {};
  playerIds.forEach((id) => {
    stats[id] = { id, name: playersMap[id]?.name || 'Blader', pj: 0, wins: 0, losses: 0, pf: 0, pc: 0, diff: 0, buchholz: 0 };
    opponents[id] = [];
  });
  swissMatches.forEach((m) => {
    if (m.status !== 'completed' || !m.winnerId) return;
    if (m.isBye && stats[m.player1Id]) {
      stats[m.player1Id].pj += 1;
      stats[m.player1Id].wins += 1;
      stats[m.player1Id].pf += 5;
      stats[m.player1Id].diff = stats[m.player1Id].pf - stats[m.player1Id].pc;
      return;
    }
    const p1 = m.player1Id;
    const p2 = m.player2Id;
    const s1 = Number(m.score1 ?? 0);
    const s2 = Number(m.score2 ?? 0);
    if (stats[p1] && stats[p2]) {
      opponents[p1].push(p2);
      opponents[p2].push(p1);
      stats[p1].pj += 1; stats[p1].pf += s1; stats[p1].pc += s2;
      stats[p2].pj += 1; stats[p2].pf += s2; stats[p2].pc += s1;
      if (m.winnerId === p1) { stats[p1].wins += 1; stats[p2].losses += 1; }
      else { stats[p2].wins += 1; stats[p1].losses += 1; }
      stats[p1].diff = stats[p1].pf - stats[p1].pc;
      stats[p2].diff = stats[p2].pf - stats[p2].pc;
    }
  });
  Object.keys(stats).forEach((id) => {
    stats[id].buchholz = opponents[id].reduce((sum, oppId) => sum + (stats[oppId]?.wins || 0), 0);
  });
  return Object.values(stats).sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.buchholz !== a.buchholz) return b.buchholz - a.buchholz;
    if (b.diff !== a.diff) return b.diff - a.diff;
    if (b.pf !== a.pf) return b.pf - a.pf;
    return a.name.localeCompare(b.name);
  });
}

function getSwissRecommendedRounds(playerCount) {
  if (playerCount <= 8) return 3;
  if (playerCount <= 16) return 4;
  if (playerCount <= 32) return 5;
  return 6;
}

function generateRoundRobinMatches(playerIds, groupLabel, tournamentId, stage = 'group') {
  const list = [...playerIds];
  if (list.length < 2) return [];
  if (list.length % 2 !== 0) list.push('__BYE__');

  const n = list.length;
  const rounds = n - 1;
  const matches = [];
  let idx = 1;

  for (let r = 0; r < rounds; r++) {
    const roundPairs = [];
    for (let i = 0; i < n / 2; i++) {
      const p1 = list[i];
      const p2 = list[n - 1 - i];
      if (p1 !== '__BYE__' && p2 !== '__BYE__') {
        roundPairs.push([p1, p2]);
      }
    }
    for (let k = roundPairs.length - 1; k > 0; k--) {
      const swapIdx = Math.floor(Math.random() * (k + 1));
      [roundPairs[k], roundPairs[swapIdx]] = [roundPairs[swapIdx], roundPairs[k]];
    }
    roundPairs.forEach(([player1Id, player2Id]) => {
      matches.push({
        id: `${tournamentId}_g${groupLabel}_${idx++}`,
        stage,
        group: groupLabel,
        roundLabel: stage === 'group' ? `GRUPO ${groupLabel}` : 'ROUND ROBIN',
        player1Id,
        player2Id,
        targetPoints: 5,
        setsToWin: 1,
        score1: 0,
        score2: 0,
        sets1: 0,
        sets2: 0,
        winnerId: null,
        status: 'pending',
      });
    });
    list.splice(1, 0, list.pop());
  }

  return matches;
}

function createRaffleAudioEngine() {
  let ctx = null;
  let lastImpactAt = 0;
  let lastKoAt = 0;

  const ensureCtx = () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  };

  const playImpact = (intensity = 0.6, heavy = false) => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      if (now - lastImpactAt < 0.045) return;
      lastImpactAt = now;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = heavy ? 'sawtooth' : 'triangle';
      const base = heavy ? 190 : 280;
      osc.frequency.setValueAtTime(base + intensity * 140, now);
      osc.frequency.exponentialRampToValueAtTime(heavy ? 48 : 95, now + (heavy ? 0.14 : 0.07));
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.08 * Math.min(1, intensity + 0.2), now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (heavy ? 0.15 : 0.08));
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + (heavy ? 0.16 : 0.09));
    } catch {
      // ignore
    }
  };

  const playBeastRoar = (beastColor, durationSec = 1.4) => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const dur = Math.max(1, durationSec);
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = beastColor === '#FF2D46' ? 'triangle' : 'sawtooth';
      osc.frequency.setValueAtTime(beastColor === '#FF2D46' ? 620 : 180, now);
      osc.frequency.linearRampToValueAtTime(beastColor === '#FF2D46' ? 920 : 90, now + dur);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.05);
    } catch {
      // ignore
    }
  };

  const playKnockout = () => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      if (now - lastKoAt < 0.12) return;
      lastKoAt = now;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(360, now);
      osc.frequency.exponentialRampToValueAtTime(64, now + 0.34);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.14, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.37);
    } catch {
      // ignore
    }
  };

  const playVictory = () => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        const start = now + idx * 0.09;
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.linearRampToValueAtTime(0.11, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.32);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(start);
        osc.stop(start + 0.34);
      });
    } catch {
      // ignore
    }
  };

  const playPirateArrg = () => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(86, now + 0.42);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + 0.48);
    } catch {
      // ignore
    }
  };

  return { playImpact, playKnockout, playVictory, playPirateArrg, playBeastRoar };
}

// ========================================================================
// COMPONENTES SVG
// ========================================================================
function BeybladeXLogo({ className = 'h-8 sm:h-10' }) {
  return (
    <svg viewBox="0 0 530 74" className={className} fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="BEYBLADE X">
      <g transform="translate(36, 7) scale(0.84)" fill="#FFFFFF">
        <path d="M6 16h34c9.5 0 15 3.6 15 9.2 0 4.1-2.8 6.8-7 7.6 5.2.9 8.5 3.8 8.5 8.4 0 6.3-5.8 10.3-15.8 10.3H6V16zm11.5 7.5v5.8H37c4.2 0 6.8-1 6.8-2.9 0-1.9-2.6-2.9-6.8-2.9H17.5zm0 13.1v7.4h21c4.5 0 7.2-1.2 7.2-3.7s-2.7-3.7-7.2-3.7h-21z" />
        <path d="M66 16h44v7.6H77.5v5.8H105v7.2H77.5v7.3H111v7.6H66V16z" />
        <path d="M118 16h13.8l14.7 15.6L161.2 16H175l-22.5 23.2v12.3h-12V39.2L118 16z" />
        <path d="M183 16h34c9.5 0 15 3.6 15 9.2 0 4.1-2.8 6.8-7 7.6 5.2.9 8.5 3.8 8.5 8.4 0 6.3-5.8 10.3-15.8 10.3h-34.7V16zm11.5 7.5v5.8H214c4.2 0 6.8-1 6.8-2.9 0-1.9-2.6-2.9-6.8-2.9h-19.5zm0 13.1v7.4h21c4.5 0 7.2-1.2 7.2-3.7s-2.7-3.7-7.2-3.7h-21z" />
        <path d="M243 16h11.5v27.9h29.5v7.6h-41V16z" />
        <path d="M312 16h13l24 35.5h-36l5-7.4h16.5l-13.5-20.1-19.5 27.5H287L312 16z" />
        <path d="M358 16h28c14.8 0 24.5 6.8 24.5 17.75S400.8 51.5 386 51.5h-28V16zm11.5 7.8v19.9h15.2c8.6 0 14-3.6 14-9.95s-5.4-9.95-14-9.95h-15.2z" />
        <path d="M419 16h44v7.6h-32.5v5.8H458v7.2h-27.5v7.3H464v7.6h-45V16z" />
      </g>
      <text x="426" y="64" textAnchor="end" fill="#FFFFFF" fontSize="10" fontWeight="700" letterSpacing="2.4" fontStyle="italic" opacity="0.94">
        ベイブレードエックス
      </text>
      <g transform="translate(470, 14)">
        <polygon points="-38,0 -17,0 2,16 21,0 42,0 16,22 42,44 21,44 2,28 -17,44 -38,44 -12,22" fill="#030406" stroke="#FFFFFF" strokeWidth="3.8" strokeLinejoin="miter" />
      </g>
    </svg>
  );
}

function GDLEmblem({ logoUrl, theme, size = 'md', onClick }) {
  const sizeCls = size === 'lg' ? 'w-24 h-24' : size === 'sm' ? 'w-9 h-9' : 'w-12 h-12';
  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative rounded-full flex items-center justify-center shrink-0 overflow-hidden transition hover:scale-105 ${sizeCls}`}
      style={{ background: '#04070b', boxShadow: `0 0 22px ${theme.accentGlow}` }}
      title="Gama Delta League"
    >
      {logoUrl ? (
        <img src={logoUrl} alt="GDL" className="w-full h-full object-cover" />
      ) : (
        <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="46" fill="#04070b" stroke={theme.accentHex} strokeWidth="2" />
          <circle cx="50" cy="50" r="39" fill="none" stroke={theme.accentHex} strokeWidth="2" strokeOpacity="0.95" />
          <path d="M50 18 L73 27 L73 53 C73 68 62 78 50 83 C38 78 27 68 27 53 L27 27 Z" fill="#070c12" stroke={theme.accentHex} strokeWidth="1.6" strokeLinejoin="round" />
          <text x="50" y="50" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900" letterSpacing="1">GDL</text>
          <text x="50" y="62" textAnchor="middle" fill={theme.accentHex} fontSize="7" fontWeight="800" letterSpacing="1.6">LEAGUE</text>
        </svg>
      )}
    </button>
  );
}

function BeybladeTypeLogo({ type, className = 'w-5 h-5', color = 'currentColor' }) {
  const t = (type || '').toLowerCase();
  if (t.includes('ataque') || t.includes('attack')) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="16" fill={color} />
        <g fill={color}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path key={deg} d="M50 26 C64 26 76 18 82 6 C72 22 66 32 58 36 Z" transform={`rotate(${deg} 50 50)`} />
          ))}
        </g>
        <circle cx="50" cy="50" r="24" stroke={color} strokeWidth="4" strokeDasharray="16 10" />
      </svg>
    );
  }
  if (t.includes('defensa') || t.includes('defense')) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="49" r="15" fill={color} />
        <g fill={color}>
          {[0, 120, 240].map((deg) => (
            <path key={deg} d="M50 10 L78 24 L74 42 L50 28 L34 36 L26 24 Z" transform={`rotate(${deg} 50 50)`} />
          ))}
        </g>
        <path d="M50 12 L84 26 C84 56 71 76 50 90 C29 76 16 56 16 26 Z" stroke={color} strokeWidth="6" strokeLinejoin="round" />
      </svg>
    );
  }
  if (t.includes('resistencia') || t.includes('stamina')) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="15" fill={color} />
        <circle cx="50" cy="50" r="26" stroke={color} strokeWidth="5" strokeOpacity="0.95" />
        <path d="M50 16 A34 34 0 0 1 84 50 M84 50 A34 34 0 0 1 50 84 M50 84 A34 34 0 0 1 16 50 M16 50 A34 34 0 0 1 50 16" stroke={color} strokeWidth="4.5" strokeLinecap="round" strokeDasharray="36 16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="14" fill={color} />
      <circle cx="50" cy="50" r="28" stroke={color} strokeWidth="4.5" strokeDasharray="30 28" />
      <circle cx="50" cy="18" r="9.5" fill={color} />
      <circle cx="22" cy="66" r="9.5" fill={color} />
      <circle cx="78" cy="66" r="9.5" fill={color} />
    </svg>
  );
}

function BeybladeXCoinSvg({ accentHex }) {
  return (
    <svg viewBox="0 0 140 140" className="w-32 h-32">
      <defs>
        <radialGradient id="bxCoinGrad" cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#3f3f46" />
          <stop offset="45%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#050608" />
        </radialGradient>
      </defs>
      <circle cx="70" cy="70" r="64" fill="url(#bxCoinGrad)" stroke={accentHex || '#FFFFFF'} strokeWidth="5" />
      <circle cx="70" cy="70" r="55" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="2" strokeDasharray="6 4" />
      <g transform="translate(38, 39)">
        <polygon points="0,0 19,0 32,20 45,0 64,0 41,31 64,62 45,62 32,42 19,62 0,62 23,31" fill="#07080b" stroke={accentHex || '#FFFFFF'} strokeWidth="4.5" strokeLinejoin="miter" />
      </g>
    </svg>
  );
}

function PlaystyleDonutChart({ player }) {
  const { entries, dominant } = getPlaystyleBreakdown(player);
  const r = 44;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  return (
    <div className="space-y-4">
      <div className="flex flex-col items-center">
        <div className="relative w-36 h-36">
          <svg viewBox="0 0 116 116" className="w-full h-full -rotate-90">
            <circle cx="58" cy="58" r={r} fill="none" stroke="#18181b" strokeWidth="14" />
            {entries.map((entry) => {
              const len = (entry.pct / 100) * circ;
              const currentOffset = offset;
              offset += len;
              return (
                <circle key={entry.label} cx="58" cy="58" r={r} fill="none" stroke={entry.color} strokeWidth="14" strokeDasharray={`${len} ${circ}`} strokeDashoffset={-currentOffset} />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[9px] font-bold uppercase text-zinc-400">ESTILO</span>
            <span className="text-xs font-black text-white">{dominant.label}</span>
            <span className="text-xs font-black" style={{ color: dominant.color }}>{dominant.pct}%</span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {entries.map((entry) => (
          <div key={entry.label} className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-zinc-300">{entry.label}</span>
              <span style={{ color: entry.color }}>{entry.pct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${entry.pct}%`, backgroundColor: entry.color }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function BeybladePartPreview({ bladeName, ratchetName, bitName }) {
  const blade = BLADE_OPTIONS.find((b) => b.name === bladeName) || BLADE_OPTIONS[0];
  const bit = BIT_OPTIONS.find((b) => b.name === bitName) || BIT_OPTIONS[0];
  return (
    <div className="grid grid-cols-3 gap-2 items-center text-center py-2">
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 6 C38 6 43 9 47 13 L50 11 C53 16 56 22 57 29 L55 31 C56 38 53 45 48 50 L49 52 C44 56 38 58 32 58 C24 58 17 54 12 48 L9 46 C7 40 6 34 7 28 L5 26 C7 18 13 11 21 8 L24 10 C27 7 29 6 32 6 Z" fill={blade.color} fillOpacity="0.18" stroke={blade.color} strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="14" fill="#090b0f" stroke={blade.color} strokeWidth="1.8" strokeOpacity="0.85" />
          <circle cx="32" cy="32" r="8" fill={blade.color} fillOpacity="0.3" stroke="#e4e4e7" strokeWidth="1.5" />
        </svg>
        <span className="text-[9px] font-black text-zinc-400 uppercase truncate max-w-full">{bladeName || 'BLADE'}</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M32 7 L38 11 C46 13 52 19 54 27 L57 38 L52 44 C48 51 41 55 32 55 C23 55 16 51 12 44 L7 38 L10 27 C12 19 18 13 26 11 Z" fill="#18181b" stroke="#a1a1aa" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="#e4e4e7" strokeWidth="1.6" strokeOpacity="0.8" />
          <circle cx="32" cy="32" r="7" fill="#090b0f" stroke="#a1a1aa" strokeWidth="1.6" />
        </svg>
        <span className="text-[9px] font-black text-zinc-400 uppercase truncate max-w-full">{ratchetName || 'RATCHET'}</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="25" y="8" width="14" height="11" rx="2" fill={bit.color} fillOpacity="0.35" stroke={bit.color} strokeWidth="1.8" />
          <rect x="14" y="27" width="36" height="6" rx="3" fill={bit.color} fillOpacity="0.4" stroke={bit.color} strokeWidth="1.8" />
          <path d="M22 33 H42 V44 C42 46 40 47 38 47 H26 C24 47 22 46 22 44 Z" fill={bit.color} fillOpacity="0.28" stroke={bit.color} strokeWidth="1.8" />
        </svg>
        <span className="text-[9px] font-black uppercase truncate max-w-full" style={{ color: bit.color }}>{bitName || 'BIT'}</span>
      </div>
    </div>
  );
}

// ========================================================================
// COMPONENTE PRINCIPAL
// ========================================================================
export default function BeybladeXLeagueManager() {
  const logoInputRef = useRef(null);
  const avatarInputRef = useRef(null);
  const newPhotoInputRef = useRef(null);
  const dashboardHeroInputRef = useRef(null);
  const banPhotoInputRef = useRef(null);
  const isRemoteSyncRef = useRef(false);
  const hasLoadedFromCloudRef = useRef(false);

  const [themeId, setThemeId] = useState('red');
  const [leagueLogo, setLeagueLogo] = useState('');
  const [dashboardHeroImage, setDashboardHeroImage] = useState('');
  const [championName, setChampionName] = useState('');
  const [championModalOpen, setChampionModalOpen] = useState(false);
  const [draftChampionName, setDraftChampionName] = useState('');
  const [draftChampionImage, setDraftChampionImage] = useState('');
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState('blader');
  const [players, setPlayers] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [history, setHistory] = useState([]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);

  // Bladers
  const [bladerSearch, setBladerSearch] = useState('');
  const [newEntityType, setNewEntityType] = useState('blader');
  const [newBladerName, setNewBladerName] = useState('');
  const [newBladerCombo, setNewBladerCombo] = useState('');
  const [newBladerPower, setNewBladerPower] = useState('');
  const [newBladerPhoto, setNewBladerPhoto] = useState('');
  const [selectedBladerId, setSelectedBladerId] = useState(null);
  const [editPowerVal, setEditPowerVal] = useState('');

  // Ranking
  const [sortConfig, setSortConfig] = useState({ key: 'elo', dir: 'desc' });
  const [rankingView, setRankingView] = useState('bladers');
  const [beySortConfig, setBeySortConfig] = useState({ key: 'totalPts', dir: 'desc' });
  const [rankingActionModal, setRankingActionModal] = useState(null);
  const longPressTimerRef = useRef(null);

  const startRankingLongPress = (payload) => {
    if (longPressTimerRef.current) clearTimeout(longPressTimerRef.current);
    longPressTimerRef.current = setTimeout(() => {
      setRankingActionModal(payload);
    }, 2000);
  };

  const cancelRankingLongPress = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
  };

  const handleResetBladerRanking = (playerId) => {
    const target = playersMap[playerId];
    setPlayers((prev) =>
      prev.map((p) =>
        p.id === playerId
          ? {
              ...p,
              elo: 1000,
              wins: 0,
              losses: 0,
              pf: 0,
              pc: 0,
              fouls: 0,
              spin: 0,
              over: 0,
              burst: 0,
              xtreme: 0,
              xzero: 0,
              auto: 0,
              beyStats: {},
            }
          : p
      )
    );
    setRankingActionModal(null);
    showToast(`Historial de ranking borrado para ${target?.name || 'el blader'}.`);
  };

  const handleResetSingleBeyRanking = (playerId, beyLabel) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== playerId) return p;
        const nextBeyStats = { ...(p.beyStats || {}) };
        delete nextBeyStats[beyLabel];
        return { ...p, beyStats: nextBeyStats };
      })
    );
    setRankingActionModal(null);
    showToast(`Historial borrado para ${beyLabel}.`);
  };

  // Torneos
  const [tournamentName, setTournamentName] = useState('Copa Gama Delta');
  const [tournamentFormat, setTournamentFormat] = useState('two-stage');
  const [tournamentSelectedIds, setTournamentSelectedIds] = useState([]);
  const [selectedTournamentId, setSelectedTournamentId] = useState(null);
  const [tournamentStageTab, setTournamentStageTab] = useState('A');
  const [rrStageTab, setRrStageTab] = useState('RR');
  const [swissStageTab, setSwissStageTab] = useState('R1');

  // Modo Juez
  const [judgeSession, setJudgeSession] = useState(null);
  const [coinFlipState, setCoinFlipState] = useState(null);

  // Gestión de roles
  const [roleManagerOpen, setRoleManagerOpen] = useState(false);
  const [roleEmailInput, setRoleEmailInput] = useState('');
  const [roleDraftValue, setRoleDraftValue] = useState('juez');
  const [roleDirectory, setRoleDirectory] = useState({});

  // Calendario
  const [calendarEvents, setCalendarEvents] = useState({});
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selectedCalDate, setSelectedCalDate] = useState('');
  const [calEventTime, setCalEventTime] = useState('17:00');
  const [calEventDesc, setCalEventDesc] = useState('');

  // Baneos
  const [banPhotoUrl, setBanPhotoUrl] = useState('');
  const [banVoteOptions, setBanVoteOptions] = useState([
    { id: 'ban_opt_1', name: 'Wizard Rod 9-60B', votes: 0 },
    { id: 'ban_opt_2', name: 'Aero Pegasus 1-70L', votes: 0 },
    { id: 'ban_opt_3', name: 'Phoenix Wing 3-60R', votes: 0 },
  ]);
  const [banDraftNames, setBanDraftNames] = useState([
    'Wizard Rod 9-60B',
    'Aero Pegasus 1-70L',
    'Phoenix Wing 3-60R',
  ]);
  const [banVotedIds, setBanVotedIds] = useState([]);

  // Sorteos
  const [raffleSelectedIds, setRaffleSelectedIds] = useState([]);
  const [raffleGuestName, setRaffleGuestName] = useState('');
  const [raffleGuests, setRaffleGuests] = useState([]);
  const [raffleRunning, setRaffleRunning] = useState(false);
  const [rafflePaused, setRafflePaused] = useState(false);
  const [raffleElapsed, setRaffleElapsed] = useState(0);
  const [raffleAliveCount, setRaffleAliveCount] = useState(0);
  const [raffleLastElim, setRaffleLastElim] = useState('—');
  const [raffleWinner, setRaffleWinner] = useState(null);
  const [raffleMuted, setRaffleMuted] = useState(false);
  const [raffleMode, setRaffleMode] = useState('battle');
  const [raffleFullscreen, setRaffleFullscreen] = useState(false);
  const [raffleFinalDuel, setRaffleFinalDuel] = useState(null);
  const raffleMutedRef = useRef(false);
  const raffleAudioRef = useRef(null);
  const raffleCanvasRef = useRef(null);
  const raceCanvasRef = useRef(null);
  const raceSimRef = useRef({ racers: [], meteors: [], boss: null, borzdran: null, bullets: [], sparks: [], floatingTexts: [], rafId: null, lastTime: 0, elapsed: 0, paused: false, cameraY: 0, finishY: 24000 });
  const raffleSimRef = useRef({ tops: [], sparks: [], shockwaves: [], floatingTexts: [], shake: 0, rafId: null, lastTime: 0, elapsed: 0, paused: false });

  const theme = THEMES[themeId] || THEMES.red;
  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const getRaffleAudio = () => {
    if (!raffleAudioRef.current) raffleAudioRef.current = createRaffleAudioEngine();
    return raffleAudioRef.current;
  };

  useEffect(() => {
    raffleMutedRef.current = raffleMuted;
  }, [raffleMuted]);

  // Persistencia localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.themeId && THEMES[parsed.themeId]) setThemeId(parsed.themeId);
        if (typeof parsed.leagueLogo === 'string') setLeagueLogo(parsed.leagueLogo);
        if (typeof parsed.dashboardHeroImage === 'string') setDashboardHeroImage(parsed.dashboardHeroImage);
        if (typeof parsed.championName === 'string') setChampionName(parsed.championName);
        if (typeof parsed.banPhotoUrl === 'string') setBanPhotoUrl(parsed.banPhotoUrl);
        if (Array.isArray(parsed.banVoteOptions) && parsed.banVoteOptions.length === 3) {
          setBanVoteOptions(parsed.banVoteOptions);
          setBanDraftNames(parsed.banVoteOptions.map((o) => o.name || ''));
        }
        if (Array.isArray(parsed.banVotedIds)) setBanVotedIds(parsed.banVotedIds);
        if (Array.isArray(parsed.players) && parsed.players.length > 0) setPlayers(parsed.players);
        if (Array.isArray(parsed.tournaments)) setTournaments(parsed.tournaments);
        if (Array.isArray(parsed.history)) setHistory(parsed.history);
        if (parsed.calendarEvents && typeof parsed.calendarEvents === 'object') setCalendarEvents(parsed.calendarEvents);
        if (parsed.roleDirectory && typeof parsed.roleDirectory === 'object') setRoleDirectory(parsed.roleDirectory);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          themeId,
          leagueLogo,
          dashboardHeroImage,
          championName,
          banPhotoUrl,
          banVoteOptions,
          banVotedIds,
          players,
          tournaments,
          history,
          calendarEvents,
          roleDirectory,
        })
      );
    } catch {
      // ignore
    }
  }, [themeId, leagueLogo, dashboardHeroImage, championName, banPhotoUrl, banVoteOptions, banVotedIds, players, tournaments, history, calendarEvents, roleDirectory]);

  // Sincronización en vivo con Firestore
  useEffect(() => {
    if (!db) return undefined;
    const unsubState = onSnapshot(
      doc(db, 'league_state', 'main'),
      (snap) => {
        hasLoadedFromCloudRef.current = true;
        if (!snap.exists()) return;
        const data = snap.data();
        isRemoteSyncRef.current = true;
        if (Array.isArray(data.players)) setPlayers(data.players);
        if (Array.isArray(data.tournaments)) setTournaments(data.tournaments);
        if (Array.isArray(data.history)) setHistory(data.history);
        if (typeof data.championName === 'string') setChampionName(data.championName);
        if (data.calendarEvents && typeof data.calendarEvents === 'object') setCalendarEvents(data.calendarEvents);
        if (data.roleDirectory && typeof data.roleDirectory === 'object') setRoleDirectory(data.roleDirectory);
        if (Array.isArray(data.banVoteOptions) && data.banVoteOptions.length === 3) {
          setBanVoteOptions(data.banVoteOptions);
          setBanDraftNames(data.banVoteOptions.map((o) => o.name || ''));
        }
        setTimeout(() => {
          isRemoteSyncRef.current = false;
        }, 120);
      },
      () => {}
    );

    const unsubChamp = onSnapshot(doc(db, 'league_media', 'champion_photo'), (snap) => {
      if (snap.exists() && snap.data()?.dataUrl) setDashboardHeroImage(snap.data().dataUrl);
    }, () => {});

    const unsubBan = onSnapshot(doc(db, 'league_media', 'banned_photo'), (snap) => {
      if (snap.exists() && snap.data()?.dataUrl) setBanPhotoUrl(snap.data().dataUrl);
    }, () => {});

    return () => {
      unsubState();
      unsubChamp();
      unsubBan();
    };
  }, [currentUser]);

  // Blindaje de guardado automático: nunca sobrescribe players: [] vacío
  useEffect(() => {
    if (!db || !currentUser || !hasLoadedFromCloudRef.current || isRemoteSyncRef.current) return undefined;
    if (players.length === 0 && tournaments.length === 0 && history.length === 0) return undefined;
    const timer = setTimeout(() => {
      const payload = {
        tournaments,
        history,
        championName,
        calendarEvents,
        roleDirectory,
        banVoteOptions,
        updatedAt: new Date().toISOString(),
      };
      if (players.length > 0) payload.players = players;
      setDoc(doc(db, 'league_state', 'main'), payload, { merge: true }).catch(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, [players, tournaments, history, championName, calendarEvents, roleDirectory, banVoteOptions, currentUser]);

  useEffect(() => {
    if (!auth || !db) return undefined;
    getRedirectResult(auth).then((res) => { if (res?.user) showToast('Sesión iniciada con Google'); }).catch(() => {});
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user || null);
      if (!user) {
        setUserRole('blader');
        return;
      }
      try {
        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        const emailKey = (user.email || '').toLowerCase();
        const isInitialAdmin = INITIAL_ADMIN_EMAILS.includes(emailKey);
        const localAssignedRole = emailKey ? roleDirectory[emailKey] : null;
        if (!snap.exists()) {
          const initialRole = isInitialAdmin ? 'admin' : localAssignedRole || 'blader';
          await setDoc(userRef, {
            uid: user.uid,
            email: user.email || '',
            displayName: user.displayName || 'Blader',
            photoURL: user.photoURL || '',
            role: initialRole,
            createdAt: new Date().toISOString(),
          });
          setUserRole(initialRole);
        } else {
          const data = snap.data();
          setUserRole(isInitialAdmin ? 'admin' : data.role || localAssignedRole || 'blader');
        }
      } catch {
        setUserRole('blader');
      }
    });
    return () => unsubscribe();
  }, [roleDirectory]);

  const handleGoogleSignIn = async () => {
    if (!auth) {
      showToast('Firebase no está disponible en este entorno');
      return;
    }
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
      showToast('Sesión iniciada con Google');
    } catch (err) {
      try {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });
        await signInWithRedirect(auth, provider);
      } catch (popupErr) {
        showToast(`No se pudo iniciar con Google (${popupErr?.code || err?.code || 'error'})`);
      }
    }
  };

  const handleSignOut = async () => {
    if (!auth) return;
    try {
      await signOut(auth);
      setUserRole('blader');
      showToast('Sesión cerrada');
    } catch {
      showToast('Error al cerrar sesión');
    }
  };

  const isAdmin = userRole === 'admin';
  const isJudgeOrAdmin = userRole === 'juez' || userRole === 'admin';

  const handleAssignUserRole = (e) => {
    e.preventDefault();
    if (!isAdmin) return showToast('Solo el Admin puede asignar rangos');
    const cleanEmail = roleEmailInput.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) return showToast('Ingresa un correo de Google válido');
    setRoleDirectory((prev) => ({ ...prev, [cleanEmail]: roleDraftValue }));
    if (currentUser?.email?.toLowerCase() === cleanEmail && !INITIAL_ADMIN_EMAILS.includes(cleanEmail)) {
      setUserRole(roleDraftValue);
    }
    setRoleEmailInput('');
    showToast(`Rango "${roleDraftValue.toUpperCase()}" asignado a ${cleanEmail}`);
  };

  const handleRemoveUserRole = (emailKey) => {
    if (!isAdmin) return;
    setRoleDirectory((prev) => {
      const next = { ...prev };
      delete next[emailKey];
      return next;
    });
    showToast(`Rango removido para ${emailKey}`);
  };

  const playersMap = useMemo(() => {
    const map = {};
    players.forEach((p) => { map[p.id] = p; });
    return map;
  }, [players]);

  const activeTournament = useMemo(
    () => tournaments.find((t) => t.id === selectedTournamentId) || tournaments[0] || null,
    [tournaments, selectedTournamentId]
  );

  // Handlers de Campeón, Logo y Bladers
  const handleExportData = () => {
    try {
      const blob = new Blob([JSON.stringify({ themeId, players, tournaments, history }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gama_delta_league_backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Respaldo JSON exportado');
    } catch {
      showToast('No se pudo exportar');
    }
  };

  const handleUploadLeagueLogo = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setLeagueLogo(String(reader.result || ''));
      showToast('Emblema GDL actualizado');
    };
    reader.readAsDataURL(file);
  };

  const handleOpenChampionModal = () => {
    setDraftChampionName(championName || '');
    setDraftChampionImage(dashboardHeroImage || '');
    setChampionModalOpen(true);
  };

  const handleUploadDashboardHero = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 900, 0.72);
      setDraftChampionImage(dataUrl);
    } catch {
      showToast('No se pudo procesar la foto');
    }
  };

  const handleSaveChampion = async (e) => {
    e.preventDefault();
    const cleanName = draftChampionName.trim();
    setDashboardHeroImage(draftChampionImage);
    setChampionName(cleanName);
    setChampionModalOpen(false);
    if (db && currentUser) {
      try {
        if (draftChampionImage) {
          await setDoc(doc(db, 'league_media', 'champion_photo'), { dataUrl: draftChampionImage, updatedAt: new Date().toISOString() });
        }
        await setDoc(doc(db, 'league_state', 'main'), { championName: cleanName, updatedAt: new Date().toISOString() }, { merge: true });
        showToast('¡Campeón guardado para todos en vivo!');
        return;
      } catch {
        showToast('Se guardó local, falló la nube');
        return;
      }
    }
    showToast('¡Campeón actualizado en el Dashboard!');
  };

  const handleUploadBladerAvatar = async (e, bladerId) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, 360, 0.72);
      setPlayers((prev) => prev.map((p) => (p.id === bladerId ? { ...p, avatarUrl: dataUrl } : p)));
      showToast('Foto de perfil actualizada');
    } catch {
      showToast('No se pudo subir la foto');
    }
  };

  const handleRegisterBlader = (e) => {
    e.preventDefault();
    const clean = newBladerName.trim();
    if (!clean) return;
    const isTeam = newEntityType === 'team';
    const nb = {
      id: `${isTeam ? 'team' : 'b'}_${Date.now()}`,
      name: clean,
      isTeam,
      combo: isTeam ? 'Equipo Oficial' : newBladerCombo.trim() || 'Combo por definir',
      lp: isTeam ? 0 : Number(newBladerPower) || 0,
      elo: 1000,
      wins: 0,
      losses: 0,
      pf: 0,
      pc: 0,
      fouls: 0,
      spin: 0,
      over: 0,
      burst: 0,
      xtreme: 0,
      xzero: 0,
      auto: 0,
      avatarUrl: newBladerPhoto,
      joinedAt: new Date().toLocaleDateString('es-MX'),
      deck: DEFAULT_DECK(),
    };
    setPlayers((prev) => [nb, ...prev]);
    setNewBladerName('');
    setNewBladerCombo('');
    setNewBladerPower('');
    setNewBladerPhoto('');
    showToast(`${isTeam ? 'Equipo' : 'Blader'} "${clean}" registrado en Gama Delta League.`);
  };

  const handleSaveBladerPower = (bladerId) => {
    const val = Number(editPowerVal) || 0;
    setPlayers((prev) => prev.map((p) => (p.id === bladerId ? { ...p, lp: val } : p)));
    showToast('Poder de lanzamiento guardado');
  };

  const handleDeleteBlader = (bladerId) => {
    setPlayers((prev) => prev.filter((p) => p.id !== bladerId));
    setSelectedBladerId(null);
    showToast('Blader eliminado del directorio');
  };

  const handleUpdateDeckSlot = (bladerId, slotIdx, field, value) => {
    setPlayers((prev) =>
      prev.map((p) => {
        if (p.id !== bladerId) return p;
        const deck = (p.deck || DEFAULT_DECK()).map((slot, idx) =>
          idx === slotIdx ? { ...slot, [field]: value } : slot
        );
        return { ...p, deck };
      })
    );
  };

  // ========================================================================
  // TORNEOS (DOS FASES / ROUND ROBIN / KO / DOBLE ELIM / SUIZO)
  // ========================================================================
  const handleCreateTournament = () => {
    if (!isJudgeOrAdmin) return showToast('Solo Admin o Juez pueden crear torneos');
    const selectedIds = players.filter((p) => tournamentSelectedIds.includes(p.id)).map((p) => p.id);

    if (tournamentFormat === 'two-stage') {
      if (selectedIds.length < 12) return showToast('El formato Dos Fases requiere mínimo 12 jugadores');
      const id = `t_${Date.now()}`;
      const name = tournamentName.trim() || `Copa Gama Delta ${tournaments.length + 1}`;
      const shuffled = [...selectedIds].sort(() => Math.random() - 0.5);
      const useFourGroups = shuffled.length > 28;
      const groupKeys = useFourGroups ? ['A', 'B', 'C', 'D'] : ['A', 'B'];
      const groups = useFourGroups ? { A: [], B: [], C: [], D: [] } : { A: [], B: [] };
      shuffled.forEach((pid, idx) => { groups[groupKeys[idx % groupKeys.length]].push(pid); });
      const matches = groupKeys.flatMap((gKey) => generateRoundRobinMatches(groups[gKey], gKey, id, 'group'));
      setTournaments((prev) => [{ id, name, format: 'two-stage', groups, matches }, ...prev]);
      setSelectedTournamentId(id);
      setTournamentStageTab('A');
      showToast(`Torneo "${name}" creado (${useFourGroups ? '4 grupos A-D' : '2 grupos A-B'}).`);
      return;
    }

    if (selectedIds.length < 4) return showToast('Selecciona al menos 4 participantes para crear un torneo');
    const id = `t_${Date.now()}`;
    const name = tournamentName.trim() || `Copa Gama Delta ${tournaments.length + 1}`;
    let matches = [];
    if (tournamentFormat === 'round-robin') {
      matches = generateRoundRobinMatches(selectedIds, 'RR', id, 'rr');
      setRrStageTab('RR');
    } else if (tournamentFormat === 'swiss') {
      const shuffled = [...selectedIds].sort(() => Math.random() - 0.5);
      let idx = 1;
      for (let i = 0; i < shuffled.length; i += 2) {
        if (shuffled[i + 1]) {
          matches.push({
            id: `${id}_sw_r1_${idx++}`,
            stage: 'swiss',
            swissRound: 1,
            group: 'R1',
            roundLabel: 'SUIZO · RONDA 1',
            player1Id: shuffled[i],
            player2Id: shuffled[i + 1],
            targetPoints: 5,
            setsToWin: 1,
            score1: 0, score2: 0, sets1: 0, sets2: 0,
            winnerId: null,
            status: 'pending',
          });
        } else {
          matches.push({
            id: `${id}_sw_r1_bye`,
            stage: 'swiss',
            swissRound: 1,
            group: 'R1',
            roundLabel: 'SUIZO · RONDA 1 (BYE)',
            player1Id: shuffled[i],
            player2Id: null,
            isBye: true,
            targetPoints: 5,
            setsToWin: 1,
            score1: 5, score2: 0, sets1: 0, sets2: 0,
            winnerId: shuffled[i],
            status: 'completed',
          });
        }
      }
      setSwissStageTab('R1');
    } else {
      let idx = 1;
      for (let i = 0; i < selectedIds.length; i += 2) {
        if (selectedIds[i + 1]) {
          matches.push({
            id: `${id}_${tournamentFormat}_${idx++}`,
            stage: tournamentFormat,
            group: tournamentFormat === 'double-elim' ? 'W1' : 'KO',
            roundLabel: tournamentFormat === 'double-elim' ? 'WINNERS R1 · DOBLE ELIMINACIÓN' : 'ELIMINACIÓN DIRECTA',
            player1Id: selectedIds[i],
            player2Id: selectedIds[i + 1],
            targetPoints: 5,
            setsToWin: 2,
            score1: 0, score2: 0, sets1: 0, sets2: 0,
            winnerId: null,
            status: 'pending',
          });
        }
      }
    }
    setTournaments((prev) => [{ id, name, format: tournamentFormat, groups: { A: [], B: [] }, swissPlayers: tournamentFormat === 'swiss' ? selectedIds : undefined, matches }, ...prev]);
    setSelectedTournamentId(id);
    setTournamentStageTab('A');
    showToast(`Torneo "${name}" creado.`);
  };

  const handleDeleteTournament = (tournamentId) => {
    if (!isAdmin) return showToast('Solo el Admin puede borrar torneos');
    const target = tournaments.find((t) => t.id === tournamentId);
    setTournaments((prev) => {
      const next = prev.filter((t) => t.id !== tournamentId);
      if (selectedTournamentId === tournamentId) setSelectedTournamentId(next[0]?.id || null);
      return next;
    });
    showToast(`Torneo "${target?.name || ''}" eliminado`);
  };

  const handleAdvanceToTop8 = (tournamentId, topA, topB, topC = [], topD = []) => {
    const t = tournaments.find((x) => x.id === tournamentId);
    const hasFourGroups = Boolean(t?.groups?.C && t?.groups?.D);
    let qfPairs = [];
    if (hasFourGroups) {
      if (topA.length < 2 || topB.length < 2 || topC.length < 2 || topD.length < 2) {
        return showToast('Se requieren 2 clasificados en cada grupo (A, B, C y D)');
      }
      qfPairs = [
        { label: 'QF1 · 1A vs 2B', p1: topA[0], p2: topB[1] },
        { label: 'QF2 · 1C vs 2D', p1: topC[0], p2: topD[1] },
        { label: 'QF3 · 1B vs 2A', p1: topB[0], p2: topA[1] },
        { label: 'QF4 · 1D vs 2C', p1: topD[0], p2: topC[1] },
      ];
    } else {
      if (topA.length < 4 || topB.length < 4) return showToast('Se requieren 4 clasificados en cada grupo');
      qfPairs = [
        { label: 'QF1 · 1A vs 4B', p1: topA[0], p2: topB[3] },
        { label: 'QF2 · 2B vs 3A', p1: topB[1], p2: topA[2] },
        { label: 'QF3 · 1B vs 4A', p1: topB[0], p2: topA[3] },
        { label: 'QF4 · 2A vs 3B', p1: topA[1], p2: topB[2] },
      ];
    }
    const newMatches = qfPairs.map((qf, idx) => ({
      id: `${tournamentId}_qf_${idx + 1}`,
      stage: 'top8',
      phase: 'qf',
      group: 'TOP8',
      roundLabel: qf.label,
      player1Id: qf.p1,
      player2Id: qf.p2,
      targetPoints: 5,
      setsToWin: 2,
      score1: 0, score2: 0, sets1: 0, sets2: 0,
      winnerId: null,
      status: 'pending',
    }));
    setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, ...newMatches] } : item)));
    setTournamentStageTab('TOP8');
    showToast('Top 8 (Bo3 a 5 pts) generado.');
  };

  const handleGenerateSemifinals = (tournamentId, qfMatches) => {
    if (qfMatches.length < 4 || qfMatches.some((m) => m.status !== 'completed' || !m.winnerId)) {
      return showToast('Completa las 4 partidas del Top 8 para generar Semifinales');
    }
    const sfMatches = [
      { id: `${tournamentId}_sf_1`, stage: 'top8', phase: 'sf', group: 'SF', roundLabel: 'SF1 · Ganador QF1 vs Ganador QF2', player1Id: qfMatches[0].winnerId, player2Id: qfMatches[1].winnerId, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' },
      { id: `${tournamentId}_sf_2`, stage: 'top8', phase: 'sf', group: 'SF', roundLabel: 'SF2 · Ganador QF3 vs Ganador QF4', player1Id: qfMatches[2].winnerId, player2Id: qfMatches[3].winnerId, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' },
    ];
    setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, ...sfMatches] } : item)));
    setTournamentStageTab('SF');
    showToast('Semifinales (4 → 2 · Bo3 a 5 pts) generadas.');
  };

  const handleGenerateGrandFinal = (tournamentId, sfMatches) => {
    if (sfMatches.length < 2 || sfMatches.some((m) => m.status !== 'completed' || !m.winnerId)) {
      return showToast('Completa las 2 Semifinales para generar la Gran Final');
    }
    const grandFinal = { id: `${tournamentId}_gf_1`, stage: 'final', phase: 'gf', group: 'GF', roundLabel: 'GRAN FINAL · Bo3 a 5 pts', player1Id: sfMatches[0].winnerId, player2Id: sfMatches[1].winnerId, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' };
    setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, grandFinal] } : item)));
    setTournamentStageTab('GF');
    showToast('¡Gran Final (Bo3 a 5 pts) generada!');
  };

  const handleGenerateRRFinal = (tournamentId, top1Id, top2Id) => {
    if (!top1Id || !top2Id) return showToast('Se requieren los 2 mejores del Round Robin');
    const finalMatch = { id: `${tournamentId}_rr_final_1`, stage: 'rr_final', phase: 'gf', group: 'FINAL', roundLabel: 'FINAL · 1º vs 2º (Bo3 a 5 pts)', player1Id: top1Id, player2Id: top2Id, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' };
    setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, finalMatch] } : item)));
    setRrStageTab('FINAL');
    showToast('¡Final del Round Robin generada (Bo3 a 5 pts)!');
  };

  const handleGenerateNextSwissRound = (tournamentId, nextRoundNum, standings, existingSwissMatches) => {
    const orderedIds = standings.map((s) => s.id);
    const playedPairs = new Set();
    const byesReceived = new Set();
    existingSwissMatches.forEach((m) => {
      if (m.isBye && m.player1Id) byesReceived.add(m.player1Id);
      else if (m.player1Id && m.player2Id) {
        playedPairs.add(`${m.player1Id}|${m.player2Id}`);
        playedPairs.add(`${m.player2Id}|${m.player1Id}`);
      }
    });
    const pool = [...orderedIds];
    const newMatches = [];
    let byePlayerId = null;
    if (pool.length % 2 !== 0) {
      for (let i = pool.length - 1; i >= 0; i--) {
        if (!byesReceived.has(pool[i])) {
          byePlayerId = pool.splice(i, 1)[0];
          break;
        }
      }
      if (!byePlayerId) byePlayerId = pool.pop();
    }
    let idx = 1;
    while (pool.length >= 2) {
      const p1 = pool.shift();
      let oppIdx = pool.findIndex((cand) => !playedPairs.has(`${p1}|${cand}`));
      if (oppIdx === -1) oppIdx = 0;
      const p2 = pool.splice(oppIdx, 1)[0];
      newMatches.push({
        id: `${tournamentId}_sw_r${nextRoundNum}_${idx++}`,
        stage: 'swiss',
        swissRound: nextRoundNum,
        group: `R${nextRoundNum}`,
        roundLabel: `SUIZO · RONDA ${nextRoundNum}`,
        player1Id: p1, player2Id: p2,
        targetPoints: 5, setsToWin: 1, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending',
      });
    }
    if (byePlayerId) {
      newMatches.push({
        id: `${tournamentId}_sw_r${nextRoundNum}_bye`,
        stage: 'swiss',
        swissRound: nextRoundNum,
        group: `R${nextRoundNum}`,
        roundLabel: `SUIZO · RONDA ${nextRoundNum} (BYE)`,
        player1Id: byePlayerId, player2Id: null, isBye: true,
        targetPoints: 5, setsToWin: 1, score1: 5, score2: 0, sets1: 0, sets2: 0, winnerId: byePlayerId, status: 'completed',
      });
    }
    setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, ...newMatches] } : item)));
    setSwissStageTab(`R${nextRoundNum}`);
    showToast(`Ronda ${nextRoundNum} del Formato Suizo generada.`);
  };

  const handleGenerateSwissTopCut = (tournamentId, standings, cutSize) => {
    const topIds = standings.slice(0, cutSize).map((s) => s.id);
    if (topIds.length < cutSize) return showToast(`Se requieren ${cutSize} jugadores para el corte Top ${cutSize}`);
    const newMatches = cutSize === 8
      ? [
          { label: 'QF1 · 1º vs 8º', p1: topIds[0], p2: topIds[7] },
          { label: 'QF2 · 4º vs 5º', p1: topIds[3], p2: topIds[4] },
          { label: 'QF3 · 2º vs 7º', p1: topIds[1], p2: topIds[6] },
          { label: 'QF4 · 3º vs 6º', p1: topIds[2], p2: topIds[5] },
        ].map((qf, idx) => ({ id: `${tournamentId}_sw_qf_${idx + 1}`, stage: 'swiss_ko', phase: 'qf', group: 'TOP8', roundLabel: qf.label, player1Id: qf.p1, player2Id: qf.p2, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' }))
      : [
          { label: 'SF1 · 1º vs 4º', p1: topIds[0], p2: topIds[3] },
          { label: 'SF2 · 2º vs 3º', p1: topIds[1], p2: topIds[2] },
        ].map((sf, idx) => ({ id: `${tournamentId}_sw_sf_${idx + 1}`, stage: 'swiss_ko', phase: 'sf', group: 'SF', roundLabel: sf.label, player1Id: sf.p1, player2Id: sf.p2, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' }));
    setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, ...newMatches] } : item)));
    setSwissStageTab(cutSize === 8 ? 'TOP8' : 'SF');
    showToast(`Corte a Top ${cutSize} (Eliminación Directa Bo3) generado.`);
  };

  const handleGenerateSwissNextKO = (tournamentId, phaseFrom, prevMatches) => {
    if (phaseFrom === 'qf') {
      const sfMatches = [
        { id: `${tournamentId}_sw_sf_1`, stage: 'swiss_ko', phase: 'sf', group: 'SF', roundLabel: 'SF1 · Ganador QF1 vs Ganador QF2', player1Id: prevMatches[0].winnerId, player2Id: prevMatches[1].winnerId, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' },
        { id: `${tournamentId}_sw_sf_2`, stage: 'swiss_ko', phase: 'sf', group: 'SF', roundLabel: 'SF2 · Ganador QF3 vs Ganador QF4', player1Id: prevMatches[2].winnerId, player2Id: prevMatches[3].winnerId, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' },
      ];
      setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, ...sfMatches] } : item)));
      setSwissStageTab('SF');
      showToast('Semifinales del Top Cut generadas.');
    } else if (phaseFrom === 'sf') {
      const gf = { id: `${tournamentId}_sw_gf_1`, stage: 'swiss_ko', phase: 'gf', group: 'FINAL', roundLabel: 'GRAN FINAL · Bo3 a 5 pts', player1Id: prevMatches[0].winnerId, player2Id: prevMatches[1].winnerId, targetPoints: 5, setsToWin: 2, score1: 0, score2: 0, sets1: 0, sets2: 0, winnerId: null, status: 'pending' };
      setTournaments((prev) => prev.map((item) => (item.id === tournamentId ? { ...item, matches: [...item.matches, gf] } : item)));
      setSwissStageTab('FINAL');
      showToast('¡Gran Final del Suizo generada!');
    }
  };

  // ========================================================================
  // MODO JUEZ
  // ========================================================================
  const pushJudgeSnapshot = (s) => ({
    score1: s.score1,
    score2: s.score2,
    sets1: s.sets1,
    sets2: s.sets2,
    fouls1: s.fouls1,
    fouls2: s.fouls2,
    totalFouls1: s.totalFouls1,
    totalFouls2: s.totalFouls2,
    finishes1: { ...s.finishes1 },
    finishes2: { ...s.finishes2 },
    deck1: (s.deck1 || []).map((d) => ({ ...d })),
    deck2: (s.deck2 || []).map((d) => ({ ...d })),
    deckSlotIndex: s.deckSlotIndex ?? 0,
    deckOrderConfirmed: Boolean(s.deckOrderConfirmed),
    needsReorder: Boolean(s.needsReorder),
    actionLog: [...(s.actionLog || [])],
    winnerId: s.winnerId,
  });

  const handleMoveJudgeDeckSlot = (side, index, dir) => {
    setJudgeSession((prev) => {
      if (!prev || prev.deckOrderConfirmed) return prev;
      const key = side === 1 ? 'deck1' : 'deck2';
      const arr = [...(prev[key] || DEFAULT_DECK())];
      const target = index + dir;
      if (target < 0 || target >= arr.length) return prev;
      [arr[index], arr[target]] = [arr[target], arr[index]];
      return { ...prev, [key]: arr };
    });
  };

  const handleConfirmJudgeDeckOrder = () => {
    setJudgeSession((prev) => (prev ? { ...prev, deckOrderConfirmed: true, needsReorder: false } : prev));
  };

  const handleOpenJudge = (tournamentId, matchId) => {
    const t = tournaments.find((x) => x.id === tournamentId);
    const m = t?.matches?.find((x) => x.id === matchId);
    if (!t || !m) return showToast('No se encontró la partida');
    const p1 = playersMap[m.player1Id];
    const p2 = playersMap[m.player2Id];
    setJudgeSession({
      tournamentId: t.id,
      tournamentName: t.name,
      matchId: m.id,
      roundLabel: m.roundLabel || 'PARTIDA',
      isTop8: (m.setsToWin ?? 1) > 1 || m.stage === 'top8' || m.stage === 'final' || m.stage === 'rr_final' || m.stage === 'swiss_ko' || m.stage === 'double-elim',
      p1Id: m.player1Id,
      p2Id: m.player2Id,
      score1: 0,
      score2: 0,
      sets1: 0,
      sets2: 0,
      fouls1: 0,
      fouls2: 0,
      totalFouls1: 0,
      totalFouls2: 0,
      finishes1: { spin: 0, over: 0, burst: 0, xtreme: 0, xzero: 0, auto: 0 },
      finishes2: { spin: 0, over: 0, burst: 0, xtreme: 0, xzero: 0, auto: 0 },
      deck1: (p1?.deck || DEFAULT_DECK()).map((d) => ({ ...d })),
      deck2: (p2?.deck || DEFAULT_DECK()).map((d) => ({ ...d })),
      deckSlotIndex: 0,
      deckOrderConfirmed: false,
      needsReorder: false,
      actionLog: [],
      winnerId: null,
      historyStack: [],
    });
  };

  const handleJudgePoint = (side, finishType) => {
    setJudgeSession((prev) => {
      if (!prev || prev.winnerId || !prev.deckOrderConfirmed) return prev;
      const snap = pushJudgeSnapshot(prev);
      const pts = FINISH_POINTS[finishType] || 1;
      let score1 = prev.score1;
      let score2 = prev.score2;
      let sets1 = prev.sets1;
      let sets2 = prev.sets2;
      let winnerId = null;
      const f1 = { ...prev.finishes1 };
      const f2 = { ...prev.finishes2 };

      const slotIdx = prev.deckSlotIndex ?? 0;
      const winnerBey = side === 1 ? prev.deck1?.[slotIdx] : prev.deck2?.[slotIdx];
      const beyLabel = winnerBey ? `${winnerBey.blade} ${winnerBey.ratchet} ${winnerBey.bit}` : `Bey #${slotIdx + 1}`;
      const finishLabelMap = { spin: 'Spin', over: 'Over', burst: 'Burst', xtreme: 'Xtreme', xzero: 'X.Zero', auto: 'Auto' };
      const newLogEntry = {
        id: Date.now() + Math.random(),
        slot: slotIdx + 1,
        side,
        playerName: playersMap[side === 1 ? prev.p1Id : prev.p2Id]?.name || `Blader ${side}`,
        beyLabel,
        finishLabel: finishLabelMap[finishType] || finishType,
        pts,
        isAuto: finishType === 'auto',
      };

      if (side === 1) {
        score1 += pts;
        f1[finishType] = (f1[finishType] || 0) + 1;
      } else {
        score2 += pts;
        f2[finishType] = (f2[finishType] || 0) + 1;
      }

      if (score1 >= 5 || score2 >= 5) {
        if (prev.isTop8) {
          if (score1 >= 5) sets1 += 1;
          else sets2 += 1;
          if (sets1 >= 2) winnerId = prev.p1Id;
          else if (sets2 >= 2) winnerId = prev.p2Id;
          else {
            score1 = 0;
            score2 = 0;
          }
        } else {
          winnerId = score1 >= 5 ? prev.p1Id : prev.p2Id;
        }
      }

      let nextSlot = slotIdx;
      let nextConfirmed = prev.deckOrderConfirmed;
      let nextNeedsReorder = false;
      if (!winnerId && finishType !== 'auto') {
        if (slotIdx >= 2) {
          nextSlot = 0;
          nextConfirmed = false;
          nextNeedsReorder = true;
        } else {
          nextSlot = slotIdx + 1;
        }
      }

      return {
        ...prev,
        score1, score2, sets1, sets2,
        finishes1: f1, finishes2: f2,
        deckSlotIndex: nextSlot,
        deckOrderConfirmed: nextConfirmed,
        needsReorder: nextNeedsReorder,
        actionLog: [newLogEntry, ...(prev.actionLog || [])].slice(0, 6),
        winnerId,
        historyStack: [...prev.historyStack, snap],
      };
    });
  };

  const handleJudgeFoul = (side) => {
    setJudgeSession((prev) => {
      if (!prev || prev.winnerId) return prev;
      const snap = pushJudgeSnapshot(prev);
      let { fouls1, fouls2, totalFouls1, totalFouls2, score1, score2, sets1, sets2, winnerId } = prev;
      if (side === 1) {
        fouls1 += 1;
        totalFouls1 += 1;
        if (fouls1 >= 3) {
          fouls1 = 0;
          score2 += 1;
          showToast(`3 faltas acumuladas: +1 punto para ${playersMap[prev.p2Id]?.name || 'rival'}.`);
        }
      } else {
        fouls2 += 1;
        totalFouls2 += 1;
        if (fouls2 >= 3) {
          fouls2 = 0;
          score1 += 1;
          showToast(`3 faltas acumuladas: +1 punto para ${playersMap[prev.p1Id]?.name || 'rival'}.`);
        }
      }
      if (score1 >= 5 || score2 >= 5) {
        if (prev.isTop8) {
          if (score1 >= 5) sets1 += 1;
          else sets2 += 1;
          if (sets1 >= 2) winnerId = prev.p1Id;
          else if (sets2 >= 2) winnerId = prev.p2Id;
          else { score1 = 0; score2 = 0; }
        } else {
          winnerId = score1 >= 5 ? prev.p1Id : prev.p2Id;
        }
      }
      return { ...prev, fouls1, fouls2, totalFouls1, totalFouls2, score1, score2, sets1, sets2, winnerId, historyStack: [...prev.historyStack, snap] };
    });
  };

  const handleUndoLastAction = () => {
    setJudgeSession((prev) => {
      if (!prev || !prev.historyStack.length) return prev;
      const stack = [...prev.historyStack];
      const last = stack.pop();
      return { ...prev, ...last, historyStack: stack };
    });
  };

  const handleManualClose = (winnerId) => {
    setJudgeSession((prev) => (prev ? { ...prev, winnerId, historyStack: [...prev.historyStack, pushJudgeSnapshot(prev)] } : prev));
  };

  const handleCommitMatch = () => {
    if (!judgeSession || !judgeSession.winnerId) return;
    const { tournamentId, matchId, roundLabel, p1Id, p2Id, score1, score2, sets1, sets2, totalFouls1, totalFouls2, finishes1, finishes2, actionLog = [], winnerId } = judgeSession;
    const loserId = winnerId === p1Id ? p2Id : p1Id;
    const { winnerDelta, loserDelta } = computeEloDelta(playersMap[winnerId]?.elo || 1000, playersMap[loserId]?.elo || 1000);

    const buildUpdatedBeyStats = (existingStats = {}, playerId) => {
      const next = { ...existingStats };
      actionLog.forEach((entry) => {
        if (!entry || !entry.beyLabel) return;
        const key = entry.beyLabel;
        if (!next[key]) next[key] = { beyLabel: key, wins: 0, losses: 0, spin: 0, over: 0, burst: 0, xtreme: 0, xzero: 0, auto: 0 };
        const entryIsPlayer = (entry.side === 1 && playerId === p1Id) || (entry.side === 2 && playerId === p2Id);
        if (entryIsPlayer) {
          next[key].wins += 1;
          const ft = (entry.finishLabel || '').toLowerCase();
          if (ft.includes('spin')) next[key].spin += 1;
          else if (ft.includes('over')) next[key].over += 1;
          else if (ft.includes('burst')) next[key].burst += 1;
          else if (ft.includes('zero')) next[key].xzero += 1;
          else if (ft.includes('xtreme')) next[key].xtreme += 1;
          else if (ft.includes('auto')) next[key].auto += 1;
        } else if (!entry.isAuto) {
          next[key].losses += 1;
        }
      });
      return next;
    };

    setPlayers((prev) =>
      prev.map((pl) => {
        if (pl.id === p1Id) {
          const isWin = winnerId === p1Id;
          return { ...pl, elo: pl.elo + (isWin ? winnerDelta : loserDelta), wins: pl.wins + (isWin ? 1 : 0), losses: pl.losses + (isWin ? 0 : 1), pf: pl.pf + score1, pc: pl.pc + score2, fouls: pl.fouls + totalFouls1, spin: pl.spin + finishes1.spin, over: pl.over + finishes1.over, burst: pl.burst + finishes1.burst, xtreme: pl.xtreme + finishes1.xtreme, xzero: pl.xzero + finishes1.xzero, auto: pl.auto + finishes1.auto, beyStats: buildUpdatedBeyStats(pl.beyStats, p1Id) };
        }
        if (pl.id === p2Id) {
          const isWin = winnerId === p2Id;
          return { ...pl, elo: pl.elo + (isWin ? winnerDelta : loserDelta), wins: pl.wins + (isWin ? 1 : 0), losses: pl.losses + (isWin ? 0 : 1), pf: pl.pf + score2, pc: pl.pc + score1, fouls: pl.fouls + totalFouls2, spin: pl.spin + finishes2.spin, over: pl.over + finishes2.over, burst: pl.burst + finishes2.burst, xtreme: pl.xtreme + finishes2.xtreme, xzero: pl.xzero + finishes2.xzero, auto: pl.auto + finishes2.auto, beyStats: buildUpdatedBeyStats(pl.beyStats, p2Id) };
        }
        return pl;
      })
    );

    setTournaments((prev) =>
      prev.map((t) =>
        t.id === tournamentId
          ? { ...t, matches: t.matches.map((m) => (m.id === matchId ? { ...m, score1, score2, sets1, sets2, winnerId, status: 'completed' } : m)) }
          : t
      )
    );

    setHistory((prev) => [
      { id: `h_${Date.now()}`, roundLabel, date: new Date().toLocaleDateString('es-MX'), p1Id, p2Id, p1Name: playersMap[p1Id]?.name || 'Blader 1', p2Name: playersMap[p2Id]?.name || 'Blader 2', score1, score2, winnerId, winnerDelta },
      ...prev,
    ]);

    setJudgeSession(null);
    setActiveTab('tournaments');
    showToast(`Victoria de ${playersMap[winnerId]?.name} (+${winnerDelta} Elo).`);
  };

  const handleTriggerCoinFlip = () => {
    setCoinFlipState({ spinning: true, result: null });
    setTimeout(() => {
      setCoinFlipState({ spinning: false, result: Math.random() < 0.5 ? 'ÁGUILA' : 'SELLO' });
    }, 1100);
  };

  // ========================================================================
  // SORTEOS: BATALLA CAMPAL & CARRERA VERTICAL
  // ========================================================================
  const allRaffleParticipants = useMemo(() => {
    const roster = players.filter((p) => raffleSelectedIds.includes(p.id)).map((p) => ({ id: p.id, name: p.name }));
    return [...roster, ...raffleGuests];
  }, [players, raffleSelectedIds, raffleGuests]);

  const stopRaffleLoop = () => {
    if (raffleSimRef.current.rafId) { cancelAnimationFrame(raffleSimRef.current.rafId); raffleSimRef.current.rafId = null; }
    if (raceSimRef.current.rafId) { cancelAnimationFrame(raceSimRef.current.rafId); raceSimRef.current.rafId = null; }
  };

  const toggleRafflePause = () => {
    if (raffleMode === 'race') {
      raceSimRef.current.paused = !raceSimRef.current.paused;
      raceSimRef.current.lastTime = performance.now();
      setRafflePaused(raceSimRef.current.paused);
      return;
    }
    raffleSimRef.current.paused = !raffleSimRef.current.paused;
    raffleSimRef.current.lastTime = performance.now();
    setRafflePaused(raffleSimRef.current.paused);
  };

  const startRaceGame = () => {
    if (allRaffleParticipants.length < 2) return showToast('Selecciona al menos 2 participantes para la carrera');
    stopRaffleLoop();
    setRaffleWinner(null);
    setRaffleFinalDuel(null);
    setRaffleLastElim('—');
    setRaffleElapsed(0);
    setRafflePaused(false);
    setRaffleRunning(true);

    const canvas = raceCanvasRef.current;
    const W = 540;
    const H = 600;
    if (canvas) { canvas.width = W; canvas.height = H; }
    const trackLeft = 34;
    const trackRight = W - 34;
    const finishY = 24000;
    const palette = ['#FF1E42', '#00F5FF', '#FFE600', '#FF2A9D', '#7CFF00', '#A855F7', '#F97316', '#38BDF8'];

    const racers = allRaffleParticipants.map((p, i) => ({
      id: p.id, name: p.name,
      x: trackLeft + 40 + ((i % 6) / 5) * (trackRight - trackLeft - 80),
      y: 80 + Math.floor(i / 6) * 38,
      vx: (Math.random() - 0.5) * 60, vy: 420,
      r: 14, hp: 320, maxHp: 320, alive: true, spin: 0,
      color: palette[i % palette.length],
    }));

    raceSimRef.current = { racers, meteors: [], boss: null, borzdran: null, bullets: [], sparks: [], floatingTexts: [], rafId: null, lastTime: performance.now(), elapsed: 0, paused: false, cameraY: 0, finishY };
    setRaffleAliveCount(racers.length);

    const spawnRaceSparks = (x, y, color, count = 8) => {
      const sim = raceSimRef.current;
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 80 + Math.random() * 190;
        sim.sparks.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 0.35 + Math.random() * 0.25, color });
      }
    };

    const step = (now) => {
      const sim = raceSimRef.current;
      const dt = Math.min(0.05, (now - sim.lastTime) / 1000);
      sim.lastTime = now;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (!sim.paused) {
        sim.elapsed += dt;
        const alive = sim.racers.filter((r) => r.alive);

        if (Math.random() < 0.09 && alive.length > 0) {
          sim.meteors.push({ x: trackLeft + 24 + Math.random() * (trackRight - trackLeft - 48), y: sim.cameraY - 30, vy: 300 + Math.random() * 180, r: 12 + Math.random() * 10, life: 3.5 });
        }
        sim.meteors = sim.meteors.filter((m) => m.life > 0 && m.y < sim.cameraY + H + 80);
        sim.meteors.forEach((m) => {
          m.y += m.vy * dt; m.life -= dt;
          alive.forEach((r) => {
            if (Math.hypot(r.x - m.x, r.y - m.y) < r.r + m.r) {
              r.hp -= 45; r.vy = Math.max(240, r.vy - 90); m.life = 0;
              spawnRaceSparks(r.x, r.y, '#F97316', 10);
              sim.floatingTexts.push({ x: r.x, y: r.y - 16, text: '-45', color: '#F97316', life: 0.7 });
              if (!raffleMutedRef.current) getRaffleAudio().playImpact(0.85, true);
              if (r.hp <= 0) { r.alive = false; setRaffleLastElim(`Meteorito sacó a ${r.name}`); if (!raffleMutedRef.current) getRaffleAudio().playKnockout(); }
            }
          });
        });

        if (!sim.boss && sim.elapsed >= 10 && alive.length > 0) {
          sim.boss = { x: W / 2, y: Math.max(60, sim.cameraY + 80), vx: 135, fireCooldown: 0.45 };
          if (!raffleMutedRef.current) getRaffleAudio().playPirateArrg();
          setRaffleLastElim('¡JEFE GAMA EN PISTA!');
        }
        if (sim.boss && alive.length > 0) {
          sim.boss.y = sim.cameraY + 82;
          sim.boss.x += sim.boss.vx * dt;
          if (sim.boss.x < trackLeft + 34 || sim.boss.x > trackRight - 34) sim.boss.vx *= -1;
          sim.boss.fireCooldown -= dt;
          if (sim.boss.fireCooldown <= 0) {
            const tgt = alive[Math.floor(Math.random() * alive.length)];
            const dx = tgt.x - sim.boss.x; const dy = tgt.y - sim.boss.y; const d = Math.hypot(dx, dy) || 1;
            sim.boss.fireCooldown = 0.52;
            sim.bullets.push({ x: sim.boss.x, y: sim.boss.y + 20, vx: (dx / d) * 580, vy: (dy / d) * 580, life: 1.6 });
          }
        }

        if (!sim.borzdran && sim.elapsed >= 16 && alive.length > 0) {
          sim.borzdran = { x: W / 2, y: sim.cameraY + H - 30 };
          setRaffleLastElim('¡BORZDRAN EN PERSECUCIÓN!');
        }
        if (sim.borzdran && alive.length > 0) {
          const target = alive.reduce((prev, cur) => (cur.y < prev.y ? cur : prev), alive[0]);
          sim.borzdran.x += (target.x - sim.borzdran.x) * Math.min(1, dt * 3.2);
          sim.borzdran.y = sim.cameraY + H - 38;
          alive.forEach((r) => {
            if (Math.hypot(r.x - sim.borzdran.x, r.y - sim.borzdran.y) < r.r + 22) {
              r.hp -= 120 * dt;
              if (Math.random() < 0.25) spawnRaceSparks(r.x, r.y, '#00F5FF', 4);
              if (r.hp <= 0) { r.alive = false; setRaffleLastElim(`Borzdran alcanzó a ${r.name}`); if (!raffleMutedRef.current) getRaffleAudio().playKnockout(); }
            }
          });
        }

        sim.bullets = sim.bullets.filter((b) => b.life > 0);
        sim.bullets.forEach((b) => {
          b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
          alive.forEach((r) => {
            if (Math.hypot(r.x - b.x, r.y - b.y) < r.r + 6) {
              r.hp -= 35; b.life = 0; spawnRaceSparks(r.x, r.y, '#FFE600', 7);
              if (!raffleMutedRef.current) getRaffleAudio().playImpact(0.7, true);
              if (r.hp <= 0) { r.alive = false; setRaffleLastElim(`GAMA eliminó a ${r.name}`); if (!raffleMutedRef.current) getRaffleAudio().playKnockout(); }
            }
          });
        });

        sim.sparks = sim.sparks.filter((s) => s.life > 0);
        sim.sparks.forEach((s) => { s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt; });
        sim.floatingTexts = sim.floatingTexts.filter((ft) => ft.life > 0);
        sim.floatingTexts.forEach((ft) => { ft.y -= 36 * dt; ft.life -= dt; });

        let winner = null;
        alive.forEach((r) => {
          r.vx += (Math.random() - 0.5) * 190 * dt; r.vx *= 0.96;
          r.x = Math.max(trackLeft + r.r, Math.min(trackRight - r.r, r.x + r.vx * dt));
          r.y += (r.vy + (Math.random() - 0.45) * 85) * dt; r.spin += dt * 30;
          if (r.y >= sim.finishY && !winner) winner = r;
        });

        const nowAlive = sim.racers.filter((r) => r.alive);
        if (nowAlive.length > 0) {
          const leadY = Math.max(...nowAlive.map((r) => r.y));
          sim.cameraY += (Math.max(0, Math.min(sim.finishY - H + 120, leadY - H * 0.62)) - sim.cameraY) * Math.min(1, dt * 4.5);
        }
        setRaffleElapsed(Math.floor(sim.elapsed));
        setRaffleAliveCount(nowAlive.length);
        if (winner || nowAlive.length <= 1) {
          stopRaffleLoop(); setRaffleRunning(false);
          setRaffleWinner((winner || nowAlive[0])?.name || 'Empate');
          if (!raffleMutedRef.current) getRaffleAudio().playVictory();
          return;
        }
      }

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050609'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(0, -sim.cameraY);
      ctx.fillStyle = '#090b10'; ctx.fillRect(trackLeft, sim.cameraY - 40, trackRight - trackLeft, H + 80);

      ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
      const lineOffset = sim.cameraY % 120;
      for (let ly = sim.cameraY - lineOffset; ly < sim.cameraY + H + 120; ly += 60) {
        ctx.beginPath(); ctx.moveTo(W / 2, ly); ctx.lineTo(W / 2, ly + 28); ctx.stroke();
      }
      ctx.strokeStyle = theme.accentHex; ctx.lineWidth = 3;
      ctx.strokeRect(trackLeft, sim.cameraY - 20, trackRight - trackLeft, H + 40);

      sim.meteors.forEach((m) => {
        ctx.fillStyle = '#7c2d12'; ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      sim.racers.forEach((r) => {
        if (!r.alive || r.y < sim.cameraY - 40 || r.y > sim.cameraY + H + 40) return;
        ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.spin);
        ctx.fillStyle = r.color; ctx.beginPath(); ctx.arc(0, 0, r.r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-r.r + 3, 0); ctx.lineTo(r.r - 3, 0); ctx.stroke();
        ctx.restore();
        ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFFFFF';
        ctx.fillText(r.name, r.x, r.y - r.r - 6);
      });
      sim.bullets.forEach((b) => { ctx.fillStyle = '#FFE600'; ctx.beginPath(); ctx.arc(b.x, b.y, 4.5, 0, Math.PI * 2); ctx.fill(); });
      sim.sparks.forEach((s) => { ctx.globalAlpha = Math.max(0, s.life * 2); ctx.fillStyle = s.color; ctx.beginPath(); ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2); ctx.fill(); });
      ctx.globalAlpha = 1;
      sim.floatingTexts.forEach((ft) => { ctx.font = '900 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y); });

      if (sim.boss) {
        ctx.fillStyle = '#18181b'; ctx.strokeStyle = theme.accentHex; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(sim.boss.x, sim.boss.y, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = '900 11px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFE600'; ctx.fillText('GAMA', sim.boss.x, sim.boss.y - 25);
      }
      if (sim.borzdran) {
        ctx.fillStyle = '#0f172a'; ctx.strokeStyle = '#00F5FF'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(sim.borzdran.x, sim.borzdran.y, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = '900 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#00F5FF'; ctx.fillText('BORZDRAN', sim.borzdran.x, sim.borzdran.y - 27);
      }
      ctx.restore();
      sim.rafId = requestAnimationFrame(step);
    };
    raceSimRef.current.rafId = requestAnimationFrame(step);
  };

  const startRaffleBattle = () => {
    if (allRaffleParticipants.length < 2) return showToast('Selecciona al menos 2 participantes para el sorteo');
    stopRaffleLoop();
    setRaffleWinner(null);
    setRaffleFinalDuel(null);
    setRaffleLastElim('—');
    setRaffleElapsed(0);
    setRafflePaused(false);
    setRaffleRunning(true);

    const canvas = raffleCanvasRef.current;
    const size = 460;
    const center = size / 2;
    const stadiumR = 200;
    const count = allRaffleParticipants.length;
    const palette = ['#FF1E42', '#00F5FF', '#FFE600', '#FF2A9D', '#7CFF00', '#A855F7', '#F97316', '#38BDF8'];

    const tops = allRaffleParticipants.map((p, i) => {
      const angle = (i / count) * Math.PI * 2;
      const dist = stadiumR * 0.56;
      const velAngle = angle + Math.PI / 2;
      return {
        id: p.id, name: p.name,
        x: center + Math.cos(angle) * dist,
        y: center + Math.sin(angle) * dist,
        vx: Math.cos(velAngle) * 14.5,
        vy: Math.sin(velAngle) * 14.5,
        r: count > 14 ? 14 : 17,
        spinAngle: Math.random() * Math.PI * 2,
        color: palette[i % palette.length],
        hp: 1000, maxHp: 1000,
        turbo: 25 + Math.random() * 45,
        boosting: false, boostTimer: 0,
        onRailTimer: 0, railDir: 1,
        beastBuff: 0, trail: [], alive: true,
      };
    });

    raffleSimRef.current = { tops, sparks: [], shockwaves: [], floatingTexts: [], beastActive: false, beastTimer: 0, beastColor: '#FF2D46', beastOwnerId: null, shake: 0, rafId: null, lastTime: performance.now(), elapsed: 0, paused: false };
    setRaffleAliveCount(tops.length);

    const addSparks = (x, y, color, n = 10) => {
      const sim = raffleSimRef.current;
      for (let i = 0; i < n; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 2.5 + Math.random() * 6.5;
        sim.sparks.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, life: 1, color });
      }
    };

    const step = (now) => {
      const sim = raffleSimRef.current;
      const dt = Math.min(0.05, (now - sim.lastTime) / 1000);
      sim.lastTime = now;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      if (!sim.paused) {
        sim.elapsed += dt;
        const alive = sim.tops.filter((t) => t.alive);

        if (!sim.beastActive && sim.elapsed >= 8 && alive.length >= 2) {
          const chosen = alive[Math.floor(Math.random() * alive.length)];
          sim.beastActive = true; sim.beastTimer = 6.5; sim.beastOwnerId = chosen.id;
          sim.beastColor = Math.random() < 0.5 ? '#FF2D46' : '#00F5FF';
          chosen.beastBuff = 6.5; chosen.turbo = 100;
          sim.floatingTexts.push({ x: chosen.x, y: chosen.y - 24, text: '¡BESTIA BIT!', color: sim.beastColor, life: 1.5 });
          setRaffleLastElim(`Bestia Bit eligió a ${chosen.name}`);
          if (!raffleMutedRef.current) getRaffleAudio().playBeastRoar(sim.beastColor, 1.4);
        }
        if (sim.beastActive) { sim.beastTimer -= dt; if (sim.beastTimer <= 0) sim.beastActive = false; }

        alive.forEach((a) => {
          a.turbo = Math.min(100, a.turbo + 22 * dt);
          if (a.beastBuff > 0) a.beastBuff -= dt;
          if (a.onRailTimer > 0) a.onRailTimer -= dt;

          let target = null; let minTargetDist = Infinity;
          alive.forEach((other) => {
            if (other.id === a.id) return;
            const d = Math.hypot(other.x - a.x, other.y - a.y);
            if (d < minTargetDist) { minTargetDist = d; target = other; }
          });

          if (!a.boosting && a.turbo >= 10 && target && Math.random() < 0.065) {
            a.boosting = true; a.boostTimer = 0.35 + (a.turbo / 100) * 0.45;
            const dxT = target.x - a.x; const dyT = target.y - a.y; const dT = Math.hypot(dxT, dyT) || 1;
            a.vx += (dxT / dT) * 14.0; a.vy += (dyT / dT) * 14.0;
            sim.shockwaves.push({ x: a.x, y: a.y, r: a.r, maxR: a.r + 36, life: 0.35, color: a.color });
            a.turbo = Math.max(0, a.turbo - 22);
          }
          if (a.boosting) { a.boostTimer -= dt; if (a.boostTimer <= 0) a.boosting = false; }

          if (target) {
            const dxT = target.x - a.x; const dyT = target.y - a.y; const dT = Math.hypot(dxT, dyT) || 1;
            const seekForce = a.boosting ? 0.55 : 0.22;
            a.vx += (dxT / dT) * seekForce; a.vy += (dyT / dT) * seekForce;
          }

          a.trail.push({ x: a.x, y: a.y });
          if (a.trail.length > (a.boosting || a.onRailTimer > 0 ? 12 : 6)) a.trail.shift();

          a.x += a.vx; a.y += a.vy;
          a.spinAngle += a.boosting || a.onRailTimer > 0 ? 1.85 : 0.85;
          a.hp -= 14 * dt;

          const spd = Math.hypot(a.vx, a.vy) || 1;
          const maxSpd = a.onRailTimer > 0 ? 28 : a.boosting ? 21 : 14;
          if (spd > maxSpd) { a.vx = (a.vx / spd) * maxSpd; a.vy = (a.vy / spd) * maxSpd; }

          const dxC = a.x - center; const dyC = a.y - center; const distC = Math.hypot(dxC, dyC) || 1;
          if (distC > stadiumR - a.r) {
            const nx = dxC / distC; const ny = dyC / distC;
            a.x = center + nx * (stadiumR - a.r); a.y = center + ny * (stadiumR - a.r);
            if (a.onRailTimer <= 0) {
              a.onRailTimer = 1.15; a.boosting = true; a.boostTimer = 1.15;
              const cross = nx * a.vy - ny * a.vx; a.railDir = cross >= 0 ? 1 : -1;
              sim.floatingTexts.push({ x: a.x, y: a.y - 20, text: 'x2 ATK!', color: '#FF1E42', life: 0.9 });
              if (!raffleMutedRef.current) getRaffleAudio().playImpact(0.9, true);
            }
            const tx = -ny * a.railDir; const ty = nx * a.railDir;
            a.vx = tx * 26; a.vy = ty * 26; a.turbo = Math.min(100, a.turbo + 18);
            addSparks(a.x, a.y, '#FF1E42', 4);
          }

          if (a.hp <= 0) { a.alive = false; setRaffleLastElim(`${a.name} (sin estamina)`); if (!raffleMutedRef.current) getRaffleAudio().playKnockout(); }
        });

        for (let i = 0; i < alive.length; i++) {
          for (let j = i + 1; j < alive.length; j++) {
            const a = alive[i]; const b = alive[j];
            if (!a.alive || !b.alive) continue;
            const dx = b.x - a.x; const dy = b.y - a.y; const dist = Math.hypot(dx, dy) || 1; const minD = a.r + b.r;
            if (dist < minD) {
              const nx = dx / dist; const ny = dy / dist; const overlap = (minD - dist) / 2;
              a.x -= nx * overlap; a.y -= ny * overlap; b.x += nx * overlap; b.y += ny * overlap;
              const kick = (a.boosting || b.boosting) ? 10.5 : 7.0;
              a.vx -= nx * kick; a.vy -= ny * kick; b.vx += nx * kick; b.vy += ny * kick;
              a.turbo = Math.min(100, a.turbo + 10); b.turbo = Math.min(100, b.turbo + 10);
              const dmgA = (b.boosting ? 95 : 52) * (b.beastBuff > 0 ? 1.65 : 1) * (b.onRailTimer > 0 ? 2 : 1);
              const dmgB = (a.boosting ? 95 : 52) * (a.beastBuff > 0 ? 1.65 : 1) * (a.onRailTimer > 0 ? 2 : 1);
              a.hp -= dmgA; b.hp -= dmgB;
              const midX = (a.x + b.x) / 2; const midY = (a.y + b.y) / 2;
              addSparks(midX, midY, '#FFE600', 12);
              sim.shockwaves.push({ x: midX, y: midY, r: 6, maxR: 48, life: 0.28, color: '#FFFFFF' });
              sim.shake = Math.min(10, (a.boosting || b.boosting) ? 8 : 4);
              if (!raffleMutedRef.current) getRaffleAudio().playImpact(0.85, a.boosting || b.boosting);
              if (b.hp <= 0) { b.alive = false; setRaffleLastElim(`${a.name} sacó a ${b.name}`); }
              if (a.hp <= 0) { a.alive = false; setRaffleLastElim(`${b.name} sacó a ${a.name}`); }
            }
          }
        }

        sim.sparks = sim.sparks.filter((s) => s.life > 0);
        sim.sparks.forEach((s) => { s.x += s.vx; s.y += s.vy; s.life -= dt * 2.4; });
        sim.shockwaves = sim.shockwaves.filter((w) => w.life > 0);
        sim.shockwaves.forEach((w) => { w.r += (w.maxR - w.r) * Math.min(1, dt * 12); w.life -= dt; });
        sim.floatingTexts = sim.floatingTexts.filter((ft) => ft.life > 0);
        sim.floatingTexts.forEach((ft) => { ft.y -= 28 * dt; ft.life -= dt; });
        sim.shake *= 0.85;
      }

      const remaining = sim.tops.filter((t) => t.alive);
      setRaffleElapsed(Math.floor(sim.elapsed));
      setRaffleAliveCount(remaining.length);
      if (remaining.length === 2) {
        setRaffleFinalDuel(remaining.map((r) => ({ id: r.id, name: r.name, color: r.color, hp: Math.max(0, Math.round(r.hp)), maxHp: r.maxHp })));
      } else {
        setRaffleFinalDuel(null);
      }

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      if (sim.shake > 0.2) ctx.translate((Math.random() - 0.5) * sim.shake, (Math.random() - 0.5) * sim.shake);

      ctx.fillStyle = '#07090d'; ctx.strokeStyle = 'rgba(255,255,255,0.16)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(center, center, stadiumR + 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      const drawPocket = (px, py, rot) => {
        ctx.save(); ctx.translate(px, py); ctx.rotate(rot);
        ctx.fillStyle = '#030406'; ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.roundRect(-24, -14, 48, 28, 8); ctx.fill(); ctx.stroke();
        ctx.restore();
      };
      drawPocket(center - 135, center + 128, 0.72);
      drawPocket(center + 135, center + 128, -0.72);

      const bowlGrad = ctx.createRadialGradient(center, center, 16, center, center, stadiumR - 14);
      bowlGrad.addColorStop(0, '#181b22'); bowlGrad.addColorStop(0.65, '#0d0f14'); bowlGrad.addColorStop(1, '#07080c');
      ctx.fillStyle = bowlGrad; ctx.beginPath(); ctx.arc(center, center, stadiumR - 10, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(center, center, stadiumR * 0.56, 0.3, Math.PI - 0.3); ctx.stroke();
      ctx.beginPath(); ctx.arc(center, center, stadiumR * 0.56, Math.PI + 0.3, Math.PI * 2 - 0.3); ctx.stroke();

      const railR = stadiumR - 16;
      const railColor = sim.beastActive ? sim.beastColor : '#FF1E42';
      ctx.save();
      ctx.strokeStyle = railColor; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.arc(center, center, railR, -Math.PI / 2 + 0.24, Math.PI * 1.5 - 0.24);
      const notchAngleL = -Math.PI / 2 - 0.24; const notchAngleR = -Math.PI / 2 + 0.24;
      ctx.moveTo(center + Math.cos(notchAngleL) * railR, center + Math.sin(notchAngleL) * railR);
      ctx.quadraticCurveTo(center, center - railR + 46, center + Math.cos(notchAngleR) * railR, center + Math.sin(notchAngleR) * railR);
      ctx.stroke();
      ctx.strokeStyle = '#090b10'; ctx.lineWidth = 2.5; ctx.setLineDash([4, 6]);
      ctx.beginPath(); ctx.arc(center, center, railR, -Math.PI / 2 + 0.24, Math.PI * 1.5 - 0.24); ctx.stroke();
      ctx.restore();

      ctx.font = 'italic 900 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillText('BEYBLADE X', center, center + stadiumR - 2);

      sim.shockwaves.forEach((w) => {
        ctx.globalAlpha = Math.max(0, w.life * 2.5); ctx.strokeStyle = w.color; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2); ctx.stroke();
      });
      ctx.globalAlpha = 1;

      remaining.forEach((t) => {
        if (t.trail.length > 1) {
          ctx.beginPath();
          t.trail.forEach((pt, idx) => { if (idx === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y); });
          ctx.strokeStyle = t.onRailTimer > 0 ? '#FF1E42' : t.boosting ? '#FFE600' : t.color;
          ctx.globalAlpha = t.boosting || t.onRailTimer > 0 ? 0.65 : 0.25;
          ctx.lineWidth = t.r * 0.75; ctx.lineCap = 'round'; ctx.stroke(); ctx.globalAlpha = 1;
        }
        ctx.save(); ctx.translate(t.x, t.y);
        if (t.beastBuff > 0) { ctx.strokeStyle = sim.beastColor; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, t.r + 6, 0, Math.PI * 2); ctx.stroke(); }
        ctx.rotate(t.spinAngle);
        ctx.fillStyle = '#090b0f'; ctx.strokeStyle = t.boosting ? '#FFE600' : t.color; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, t.r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = t.boosting ? '#FFE600' : t.color;
        ctx.beginPath(); ctx.moveTo(0, -t.r + 3); ctx.lineTo(5, 0); ctx.lineTo(0, t.r - 3); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
        ctx.restore();

        ctx.font = 'bold 10px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFFFFF';
        ctx.fillText(t.name, t.x, t.y - t.r - 7);

        const bw = 28; const bh = 3.5; const bx = t.x - bw / 2; const by = t.y + t.r + 4;
        ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(bx, by, bw, bh);
        ctx.fillStyle = t.boosting ? '#FFE600' : t.turbo >= 10 ? '#00F5FF' : '#52525b';
        ctx.fillRect(bx, by, (bw * Math.max(0, Math.min(100, t.turbo))) / 100, bh);
      });

      sim.sparks.forEach((s) => { ctx.globalAlpha = Math.max(0, s.life); ctx.fillStyle = s.color; ctx.beginPath(); ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2); ctx.fill(); });
      ctx.globalAlpha = 1;
      sim.floatingTexts.forEach((ft) => { ctx.font = '900 13px sans-serif'; ctx.textAlign = 'center'; ctx.fillStyle = ft.color; ctx.fillText(ft.text, ft.x, ft.y); });
      ctx.restore();

      if (remaining.length <= 1) {
        stopRaffleLoop(); setRaffleRunning(false); setRaffleFinalDuel(null);
        setRaffleWinner(remaining[0]?.name || 'Empate');
        if (!raffleMutedRef.current) getRaffleAudio().playVictory();
        return;
      }
      sim.rafId = requestAnimationFrame(step);
    };
    raffleSimRef.current.rafId = requestAnimationFrame(step);
  };

  useEffect(() => () => stopRaffleLoop(), []);

  // ========================================================================
  // RANKING
  // ========================================================================
  const rankingRows = useMemo(() => {
    const mapped = players.map((p) => {
      const totalMatches = p.wins + p.losses;
      const winPct = totalMatches > 0 ? Math.round((p.wins / totalMatches) * 100) : 0;
      const totalPts = p.spin + p.over * 2 + p.burst * 2 + p.xtreme * 3 + p.xzero * 3 + p.auto;
      return { ...p, winPct, totalPts };
    });
    return mapped.sort((a, b) => {
      const { key, dir } = sortConfig;
      const mult = dir === 'asc' ? 1 : -1;
      if (key === 'name') return a.name.localeCompare(b.name) * mult;
      return ((a[key] ?? 0) - (b[key] ?? 0)) * mult;
    });
  }, [players, sortConfig]);

  const handleSort = (key) => setSortConfig((prev) => (prev.key === key ? { key, dir: prev.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }));
  const handleBeySort = (key) => setBeySortConfig((prev) => (prev.key === key ? { key, dir: prev.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }));

  const beyRankingRows = useMemo(() => {
    const rows = [];
    players.forEach((p) => {
      Object.values(p.beyStats || {}).forEach((st) => {
        const totalPts = (st.spin || 0) + (st.over || 0) * 2 + (st.burst || 0) * 2 + (st.xtreme || 0) * 3 + (st.xzero || 0) * 3 + (st.auto || 0);
        rows.push({ id: `${p.id}__${st.beyLabel}`, beyLabel: st.beyLabel, playerId: p.id, playerName: p.name, wins: st.wins || 0, losses: st.losses || 0, spin: st.spin || 0, over: st.over || 0, burst: st.burst || 0, xtreme: st.xtreme || 0, xzero: st.xzero || 0, auto: st.auto || 0, totalPts });
      });
    });
    return rows.sort((a, b) => {
      const { key, dir } = beySortConfig;
      const mult = dir === 'asc' ? 1 : -1;
      if (key === 'beyLabel') return a.beyLabel.localeCompare(b.beyLabel) * mult;
      if (key === 'playerName') return a.playerName.localeCompare(b.playerName) * mult;
      return ((a[key] ?? 0) - (b[key] ?? 0)) * mult;
    });
  }, [players, beySortConfig]);

  const SortIcon = ({ col }) => (sortConfig.key === col ? (sortConfig.dir === 'desc' ? <ArrowDown className="w-3 h-3 inline ml-0.5" /> : <ArrowUp className="w-3 h-3 inline ml-0.5" />) : null);
  const BeySortIcon = ({ col }) => (beySortConfig.key === col ? (beySortConfig.dir === 'desc' ? <ArrowDown className="w-3 h-3 inline ml-0.5" /> : <ArrowUp className="w-3 h-3 inline ml-0.5" />) : null);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'bladers', label: 'Bladers', icon: Users },
    { id: 'tournaments', label: 'Torneos', icon: Swords },
    { id: 'ranking', label: 'Ranking', icon: Trophy },
    { id: 'sorteos', label: 'Sorteos', icon: Gift },
    { id: 'bans', label: 'Baneos', icon: Ban },
  ];

  const activeBlader = players.find((p) => p.id === selectedBladerId) || null;
  const filteredBladers = players.filter((p) => p.name.toLowerCase().includes(bladerSearch.toLowerCase()) || (p.combo || '').toLowerCase().includes(bladerSearch.toLowerCase()));

  // Dos Fases
  const groupKeys = useMemo(() => (activeTournament?.groups?.C && activeTournament?.groups?.D ? ['A', 'B', 'C', 'D'] : ['A', 'B']), [activeTournament]);
  const groupMatchesMap = useMemo(() => {
    const map = {};
    groupKeys.forEach((k) => { map[k] = (activeTournament?.matches || []).filter((m) => m.stage === 'group' && m.group === k); });
    return map;
  }, [activeTournament, groupKeys]);
  const standingsMap = useMemo(() => {
    const map = {};
    groupKeys.forEach((k) => { map[k] = computeGroupStandings(activeTournament?.groups?.[k] || [], groupMatchesMap[k] || [], playersMap); });
    return map;
  }, [activeTournament, groupKeys, groupMatchesMap, playersMap]);

  const totalPendingPhase1 = groupKeys.reduce((acc, k) => acc + (groupMatchesMap[k] || []).filter((m) => m.status !== 'completed').length, 0);
  const phase1Complete = groupKeys.reduce((acc, k) => acc + (groupMatchesMap[k] || []).length, 0) > 0 && totalPendingPhase1 === 0;
  const qfMatches = useMemo(() => (activeTournament?.matches || []).filter((m) => m.stage === 'top8' && (m.phase === 'qf' || (!m.phase && m.group === 'TOP8'))), [activeTournament]);
  const sfMatches = useMemo(() => (activeTournament?.matches || []).filter((m) => m.stage === 'top8' && m.phase === 'sf'), [activeTournament]);
  const gfMatches = useMemo(() => (activeTournament?.matches || []).filter((m) => m.stage === 'final' || m.phase === 'gf'), [activeTournament]);
  const hasTop8Generated = qfMatches.length > 0;
  const qfComplete = qfMatches.length === 4 && qfMatches.every((m) => m.status === 'completed' && m.winnerId);
  const sfComplete = sfMatches.length === 2 && sfMatches.every((m) => m.status === 'completed' && m.winnerId);
  const tournamentChampion = gfMatches[0]?.status === 'completed' && gfMatches[0]?.winnerId ? playersMap[gfMatches[0].winnerId] : null;

  // Calendario
  const calendarMonthLabel = new Date(calendarMonth.year, calendarMonth.month, 1).toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
  const calendarKeyDates = useMemo(() => {
    const { year, month } = calendarMonth;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const list = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dow = new Date(year, month, d).getDay();
      if (dow === 4 || dow === 0) {
        const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        list.push({ key, dayNum: String(d).padStart(2, '0'), weekday: dow === 4 ? 'JUEVES' : 'DOMINGO', label: `${dow === 4 ? 'Jueves' : 'Domingo'} ${String(d).padStart(2, '0')}` });
      }
    }
    return list;
  }, [calendarMonth]);

  useEffect(() => {
    if (calendarKeyDates.length > 0 && !calendarKeyDates.some((d) => d.key === selectedCalDate)) {
      const firstKey = calendarKeyDates[0].key;
      setSelectedCalDate(firstKey);
      const ev = calendarEvents[firstKey];
      setCalEventTime(ev?.time || '17:00');
      setCalEventDesc(ev?.desc || '');
    }
  }, [calendarKeyDates, selectedCalDate, calendarEvents]);

  const handleSaveCalendarEvent = (e) => {
    e.preventDefault();
    if (!selectedCalDate) return;
    setCalendarEvents((prev) => ({ ...prev, [selectedCalDate]: { time: calEventTime.trim() || '17:00', desc: calEventDesc.trim() } }));
    showToast('Evento guardado en el calendario');
  };

  const handleDeleteCalendarEvent = (dateKey) => {
    setCalendarEvents((prev) => { const next = { ...prev }; delete next[dateKey]; return next; });
    if (dateKey === selectedCalDate) setCalEventDesc('');
    showToast('Evento eliminado');
  };

  const handleSaveBanPollOptions = (e) => {
    e.preventDefault();
    setBanVoteOptions((prev) => prev.map((opt, idx) => ({ ...opt, name: (banDraftNames[idx] || '').trim() || `Opción ${idx + 1}` })));
    setBanVotedIds([]);
    showToast('Opciones de votación actualizadas (votos reiniciados)');
  };

  const handleVoteBanOption = (optionId) => {
    if (banVotedIds.includes(optionId)) {
      setBanVoteOptions((prev) => prev.map((opt) => (opt.id === optionId ? { ...opt, votes: Math.max(0, (opt.votes || 0) - 1) } : opt)));
      setBanVotedIds((prev) => prev.filter((id) => id !== optionId));
      showToast('Voto eliminado');
      return;
    }
    setBanVoteOptions((prev) => prev.map((opt) => (opt.id === optionId ? { ...opt, votes: (opt.votes || 0) + 1 } : opt)));
    setBanVotedIds((prev) => [...prev, optionId]);
    showToast('Voto registrado');
  };

  const totalBanVotes = useMemo(() => banVoteOptions.reduce((acc, opt) => acc + (opt.votes || 0), 0), [banVoteOptions]);

  return (
    <div className="min-h-screen bg-[#030406] text-zinc-100 pb-24 selection:bg-white/20">
      <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={handleUploadLeagueLogo} />
      <input ref={dashboardHeroInputRef} type="file" accept="image/*" className="hidden" onChange={handleUploadDashboardHero} />
      <input
        ref={banPhotoInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          try {
            const dataUrl = await compressImageToDataUrl(f, 900, 0.72);
            setBanPhotoUrl(dataUrl);
            if (db && currentUser) {
              await setDoc(doc(db, 'league_media', 'banned_photo'), { dataUrl, updatedAt: new Date().toISOString() });
              showToast('Foto de baneos actualizada para todos en vivo');
            } else {
              showToast('Foto de los 3 Beyblades baneados actualizada');
            }
          } catch {
            showToast('No se pudo subir la foto de baneos');
          }
        }}
      />
      <input
        ref={newPhotoInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          try {
            const dataUrl = await compressImageToDataUrl(f, 360, 0.72);
            setNewBladerPhoto(dataUrl);
          } catch {
            showToast('No se pudo procesar la foto');
          }
        }}
      />

      {toast && (
        <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[70] px-4 py-2.5 rounded-2xl bg-[#0b0d12] border border-white/15 text-xs font-black text-white shadow-2xl max-w-[90vw] text-center">
          {toast}
        </div>
      )}

      {/* BANNER SUPERIOR */}
      <div className="w-full py-3 px-4 flex items-center justify-center relative" style={{ background: `radial-gradient(ellipse at center, ${theme.accentGlow} 0%, #030406 68%)` }}>
        <BeybladeXLogo className="h-8 sm:h-9" />
        <div className="absolute bottom-0 left-4 right-4 h-[1px] pointer-events-none" style={{ background: `linear-gradient(90deg, transparent 0%, ${theme.accentHex}33 20%, ${theme.accentHex}CC 50%, ${theme.accentHex}33 80%, transparent 100%)`, boxShadow: `0 0 10px ${theme.accentHex}66` }} />
      </div>

      {/* CABECERA */}
      <header className="sticky top-0 z-30 bg-[#030406]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-3.5 py-2.5 space-y-2.5">
          <div className="flex items-center gap-3">
            <GDLEmblem logoUrl={leagueLogo} theme={theme} onClick={() => logoInputRef.current?.click()} />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-black text-white tracking-tight truncate">GAMA DELTA LEAGUE</h1>
              <p className={`text-[10px] font-black tracking-widest uppercase truncate ${theme.accentText}`}>BEYBLADE X OFFICIAL CIRCUIT</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1 max-w-[190px]">
              <select value={themeId} onChange={(e) => setThemeId(e.target.value)} className="w-full appearance-none pl-3 pr-7 py-2 rounded-xl bg-[#0b0d12] border border-white/10 text-xs font-bold text-white focus:outline-none">
                {Object.values(THEMES).map((t) => (<option key={t.id} value={t.id}>{t.name}</option>))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 pointer-events-none absolute right-2.5 top-2.5" />
            </div>
            <button type="button" onClick={handleExportData} className="p-2 rounded-xl bg-[#0b0d12] border border-white/10 hover:border-white/25 text-zinc-300 shrink-0" title="Exportar respaldo JSON"><Download className="w-4 h-4" /></button>
            <button type="button" onClick={() => setActiveTab((prev) => (prev === 'calendar' ? 'dashboard' : 'calendar'))} className={`p-2 rounded-xl border shrink-0 transition ${activeTab === 'calendar' ? theme.primaryBtn : 'bg-[#0b0d12] border-white/10 hover:border-white/25 text-zinc-300'}`} title="Calendario de Torneos"><Calendar className="w-4 h-4" /></button>
            {isAdmin && (
              <button type="button" onClick={() => setRoleManagerOpen(true)} className="p-2 rounded-xl bg-[#0b0d12] border border-white/10 hover:border-white/25 text-zinc-300 shrink-0" title="Gestionar Rangos"><Shield className={`w-4 h-4 ${theme.accentText}`} /></button>
            )}
            {currentUser ? (
              <button type="button" onClick={handleSignOut} className="ml-auto px-2.5 py-2 rounded-xl bg-[#0b0d12] border border-white/10 hover:border-white/25 text-[11px] font-black text-white inline-flex items-center gap-1.5 shrink-0">
                <span className={`px-1.5 py-0.5 rounded-md border text-[9px] uppercase ${theme.badgeBg}`}>{userRole}</span>
                <LogOut className="w-3.5 h-3.5 text-zinc-400" />
              </button>
            ) : (
              <button type="button" onClick={handleGoogleSignIn} className={`ml-auto px-3 py-2 rounded-xl text-[11px] font-black inline-flex items-center gap-1.5 shrink-0 ${theme.primaryBtn}`}>
                <LogIn className="w-3.5 h-3.5" /> Entrar
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-3.5 pt-4 space-y-4">
        {/* CALENDARIO */}
        {activeTab === 'calendar' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 flex items-center justify-between gap-2 ${theme.cardBg}`}>
              <button type="button" onClick={() => setCalendarMonth((prev) => (prev.month === 0 ? { year: prev.year - 1, month: 11 } : { year: prev.year, month: prev.month - 1 }))} className="p-2 rounded-xl bg-[#07080b] border border-white/10 text-zinc-300"><ChevronLeft className="w-4 h-4" /></button>
              <div className="text-center">
                <h2 className="text-sm sm:text-base font-black text-white capitalize">{calendarMonthLabel}</h2>
                <p className={`text-[10px] font-black uppercase tracking-widest ${theme.accentText}`}>Jueves & Domingo · {calendarKeyDates.length} fechas</p>
              </div>
              <button type="button" onClick={() => setCalendarMonth((prev) => (prev.month === 11 ? { year: prev.year + 1, month: 0 } : { year: prev.year, month: prev.month + 1 }))} className="p-2 rounded-xl bg-[#07080b] border border-white/10 text-zinc-300"><ChevronRight className="w-4 h-4" /></button>
            </div>
            <div className={`rounded-2xl border overflow-hidden divide-y divide-white/[0.08] ${theme.cardBg}`}>
              {calendarKeyDates.map((d) => {
                const ev = calendarEvents[d.key];
                const isSelected = selectedCalDate === d.key;
                return (
                  <button key={d.key} type="button" onClick={() => { setSelectedCalDate(d.key); setCalEventTime(ev?.time || '17:00'); setCalEventDesc(ev?.desc || ''); }} className={`w-full flex items-stretch text-left transition ${isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'}`}>
                    <div className="w-20 sm:w-24 shrink-0 flex items-center justify-center py-5 px-2 border-r border-white/15">
                      <span className={`text-3xl sm:text-4xl font-black leading-none ${isSelected ? theme.accentText : 'text-zinc-300'}`}>{d.dayNum}</span>
                    </div>
                    <div className="flex-1 min-w-0 py-4 px-4 flex flex-col justify-center gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-black tracking-wider text-white">{d.weekday}</span>
                        {ev?.time && <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg border ${theme.badgeBg}`}>{ev.time}</span>}
                      </div>
                      <p className={ev?.desc ? 'text-sm sm:text-base font-black text-white' : 'text-xs text-zinc-500'}>{ev?.desc || 'Sin torneo programado'}</p>
                    </div>
                  </button>
                );
              })}
            </div>
            {isAdmin && (
              <form onSubmit={handleSaveCalendarEvent} className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
                <h3 className="text-sm font-black text-white flex items-center gap-2"><Calendar className={`w-4 h-4 ${theme.accentText}`} /> Configurar Evento</h3>
                <div className="grid grid-cols-2 gap-3">
                  <select value={selectedCalDate} onChange={(e) => { const k = e.target.value; setSelectedCalDate(k); setCalEventTime(calendarEvents[k]?.time || '17:00'); setCalEventDesc(calendarEvents[k]?.desc || ''); }} className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white">
                    {calendarKeyDates.map((d) => (<option key={d.key} value={d.key}>{d.label}</option>))}
                  </select>
                  <input type="time" value={calEventTime} onChange={(e) => setCalEventTime(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
                </div>
                <input value={calEventDesc} onChange={(e) => setCalEventDesc(e.target.value)} placeholder="Descripción del torneo" className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
                <div className="flex gap-2">
                  <button type="submit" className={`flex-1 py-2.5 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Save className="w-4 h-4" /> Guardar Evento</button>
                  {calendarEvents[selectedCalDate] && <button type="button" onClick={() => handleDeleteCalendarEvent(selectedCalDate)} className="px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs font-black text-rose-400">Borrar</button>}
                </div>
              </form>
            )}
          </div>
        )}

        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            <div className="rounded-3xl p-6 space-y-4 relative overflow-hidden border" style={{ background: dashboardHeroImage ? 'linear-gradient(160deg, rgba(9,16,23,0.55) 0%, rgba(5,8,13,0.72) 100%)' : `linear-gradient(160deg, ${theme.accentSoft} 0%, #091017 42%, #05080d 100%)`, borderColor: theme.accentBorder, boxShadow: `0 0 14px ${theme.accentSoft}` }}>
              {dashboardHeroImage && (
                <>
                  <img src={dashboardHeroImage} alt="Ganadores del torneo" className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-90" />
                  <div className="pointer-events-none absolute inset-0" style={{ background: `linear-gradient(180deg, rgba(3,4,6,0.06) 0%, rgba(5,8,13,0.12) 38%, ${theme.accentSoft} 62%, ${theme.accentGlow} 100%)` }} />
                  {isAdmin && <button type="button" onClick={handleOpenChampionModal} className="absolute inset-0 z-[5] w-full h-full cursor-pointer bg-transparent" aria-label="Editar campeón" />}
                </>
              )}
              <div className="relative z-10 flex items-center justify-between gap-3 pointer-events-none">
                <div className="pointer-events-auto"><GDLEmblem logoUrl={leagueLogo} theme={theme} size="lg" onClick={() => logoInputRef.current?.click()} /></div>
                {!dashboardHeroImage && isAdmin && (
                  <button type="button" onClick={handleOpenChampionModal} className="pointer-events-auto px-3.5 py-2 rounded-xl bg-black/60 backdrop-blur-sm border border-white/15 hover:border-white/35 text-[11px] font-black text-white inline-flex items-center gap-1.5">
                    <Upload className={`w-3.5 h-3.5 ${theme.accentText}`} /> Foto ganadores
                  </button>
                )}
              </div>
              <div className="relative z-10 flex flex-col items-start gap-2 pointer-events-none">
                <span className={`px-3 py-1 rounded-full border text-[10px] font-black tracking-widest uppercase ${theme.badgeBg}`}>CIRCUITO OFICIAL</span>
                <div className="w-full flex items-start justify-between gap-3 flex-nowrap">
                  <BeybladeXLogo className="h-5 sm:h-6 shrink-0" />
                  {championName && (
                    <button type="button" onClick={() => isAdmin && handleOpenChampionModal()} className="pointer-events-auto ml-auto shrink-0 flex flex-col items-end text-right">
                      <div className="flex items-center gap-1.5 h-5 sm:h-6">
                        <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 shrink-0" />
                        <span className="text-base sm:text-xl font-black tracking-[0.12em] uppercase leading-none bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">CAMPEÓN</span>
                      </div>
                      <span className="text-lg sm:text-2xl font-black text-white tracking-wide leading-tight mt-0.5">{championName}</span>
                    </button>
                  )}
                </div>
              </div>
              <h2 className="relative z-10 text-[22px] sm:text-3xl font-black tracking-tight text-white whitespace-nowrap pointer-events-none">GAMA DELTA <span className={theme.accentText}>LEAGUE</span></h2>
              <p className="relative z-10 text-xs sm:text-sm text-zinc-300 leading-relaxed pointer-events-none">Torneos Dos Fases, Round Robin, Doble Eliminación y Formato Suizo · Modo Juez con Xtreme Zero (+3), Sorteos en vivo y Ranking de Bladers & Beyblades.</p>
              <button type="button" onClick={() => setActiveTab('tournaments')} className={`relative z-10 py-3 px-5 rounded-xl text-sm font-black inline-flex items-center justify-center gap-2 ${theme.primaryBtn}`}>
                <Swords className="w-4 h-4" /> Gestionar Torneos
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}><p className="text-[10px] font-black uppercase text-zinc-400">BLADERS ACTIVOS</p><p className="text-2xl font-black text-white mt-1">{players.length}</p></div>
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}><p className="text-[10px] font-black uppercase text-zinc-400">TORNEOS</p><p className="text-2xl font-black text-white mt-1">{tournaments.length}</p></div>
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}><p className="text-[10px] font-black uppercase text-zinc-400">PARTIDAS JUGADAS</p><p className="text-2xl font-black text-white mt-1">{history.length}</p></div>
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}><p className="text-[10px] font-black uppercase text-zinc-400">LÍDER ELO</p><p className={`text-lg font-black mt-1 truncate ${theme.accentText}`}>{rankingRows[0]?.name || '—'}</p></div>
            </div>

            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2"><Crown className={`w-4 h-4 ${theme.accentText}`} /> Podio Actual</h3>
                <button type="button" onClick={() => setActiveTab('ranking')} className={`text-[11px] font-black ${theme.accentText}`}>Ver Ranking Completo</button>
              </div>
              <div className="space-y-2">
                {rankingRows.slice(0, 3).map((b, i) => (
                  <div key={b.id} className="rounded-xl bg-[#07080b] border border-white/[0.06] px-3 py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0 border" style={{ borderColor: theme.accentHex, background: '#0b0d12' }}>{getInitials(b.name)}</div>
                      <div className="min-w-0">
                        <p className="text-xs font-black text-white truncate">#{i + 1} {b.name}</p>
                        <p className="text-[10px] text-zinc-500 truncate">{b.combo || 'Combo por definir'}</p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 ml-2">
                      <p className={`text-sm font-black ${theme.accentText}`}>{b.elo}</p>
                      <p className="text-[9px] font-bold text-zinc-500 uppercase">Elo</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BLADERS */}
        {activeTab === 'bladers' && !activeBlader && (
          <div className="space-y-4">
            <form onSubmit={handleRegisterBlader} className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setNewEntityType('blader')} className={`py-2 rounded-xl border text-xs font-black transition ${newEntityType === 'blader' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>Blader</button>
                <button type="button" onClick={() => setNewEntityType('team')} className={`py-2 rounded-xl border text-xs font-black transition ${newEntityType === 'team' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>Equipo</button>
              </div>
              <input value={newBladerName} onChange={(e) => setNewBladerName(e.target.value)} placeholder={newEntityType === 'team' ? 'Nombre del Equipo' : 'Nombre del Blader'} className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
              {newEntityType === 'blader' && (
                <>
                  <input value={newBladerCombo} onChange={(e) => setNewBladerCombo(e.target.value)} placeholder="Combo (Ej. Dran Buster 1-60A)" className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
                  <input type="number" value={newBladerPower} onChange={(e) => setNewBladerPower(e.target.value)} placeholder="Poder Lanzamiento (Ej. 10500)" className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
                </>
              )}
              <button type="button" onClick={() => newPhotoInputRef.current?.click()} className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-bold text-zinc-300 inline-flex items-center justify-center gap-2"><Upload className="w-3.5 h-3.5" /> {newBladerPhoto ? 'Foto seleccionada' : 'Foto Opcional'}</button>
              <button type="submit" className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Plus className="w-4 h-4" /> {newEntityType === 'team' ? 'Registrar Equipo' : 'Registrar'}</button>
            </form>

            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <h3 className="text-sm font-black text-white">Directorio de Bladers</h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
                <input value={bladerSearch} onChange={(e) => setBladerSearch(e.target.value)} placeholder="Buscar por nombre o combo..." className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
              </div>
              <div className="space-y-2">
                {filteredBladers.map((b) => {
                  const rankPos = rankingRows.findIndex((r) => r.id === b.id) + 1;
                  const { dominant } = getPlaystyleBreakdown(b);
                  return (
                    <button key={b.id} type="button" onClick={() => { setSelectedBladerId(b.id); setEditPowerVal(String(b.lp || 0)); }} className="w-full rounded-2xl bg-[#07080b] border border-white/[0.06] hover:border-white/20 p-3 flex items-center justify-between gap-3 text-left transition">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-black text-white overflow-hidden shrink-0 border-2" style={{ borderColor: theme.accentHex, background: '#0b0d12' }}>
                          {b.avatarUrl ? <img src={b.avatarUrl} alt={b.name} className="w-full h-full object-cover" /> : getInitials(b.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-black text-white truncate">#{rankPos} {b.name}</p>
                          <p className="text-[10px] text-zinc-500 truncate">{b.combo || 'Combo por definir'}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-[10px] font-black ${theme.accentText}`}>{b.elo} Elo</span>
                            <span className="px-2 py-0.5 rounded-full text-[9px] font-black border" style={{ color: dominant.color, borderColor: `${dominant.color}55`, backgroundColor: `${dominant.color}18` }}>{dominant.label}</span>
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-zinc-500 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* PERFIL INDIVIDUAL DEL BLADER */}
        {activeTab === 'bladers' && activeBlader && (() => {
          const rankPos = rankingRows.findIndex((r) => r.id === activeBlader.id) + 1;
          const totalM = activeBlader.wins + activeBlader.losses;
          const winPct = totalM > 0 ? Math.round((activeBlader.wins / totalM) * 100) : 0;
          const { dominant } = getPlaystyleBreakdown(activeBlader);

          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <button type="button" onClick={() => setSelectedBladerId(null)} className="px-3 py-2 rounded-xl bg-[#0b0d12] border border-white/10 text-xs font-bold text-white inline-flex items-center gap-1.5"><ChevronLeft className="w-4 h-4" /> Volver</button>
                <button type="button" onClick={() => handleDeleteBlader(activeBlader.id)} className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs font-bold text-rose-400 inline-flex items-center gap-1.5"><Trash2 className="w-3.5 h-3.5" /> Eliminar</button>
              </div>
              <div className={`relative overflow-hidden rounded-3xl border p-5 flex flex-col items-center text-center space-y-3 ${theme.cardBg}`}>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                  <BeybladeTypeLogo type={dominant.label} color={dominant.color} className="w-72 h-72 opacity-[0.16] blur-[2px] scale-110" />
                </div>
                <input ref={avatarInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleUploadBladerAvatar(e, activeBlader.id)} />
                <div className="relative z-10 w-24 h-24 rounded-full flex items-center justify-center text-2xl font-black text-white overflow-hidden border-2" style={{ borderColor: theme.accentHex, background: '#07080b' }}>
                  {activeBlader.avatarUrl ? <img src={activeBlader.avatarUrl} alt={activeBlader.name} className="w-full h-full object-cover" /> : getInitials(activeBlader.name)}
                </div>
                <div className="relative z-10"><h2 className="text-xl font-black text-white">{activeBlader.name}</h2><p className="text-xs text-zinc-400">{activeBlader.combo}</p></div>
                <button type="button" onClick={() => avatarInputRef.current?.click()} className="relative z-10 w-full py-2.5 rounded-xl bg-[#07080b]/90 border border-white/10 text-xs font-bold text-white inline-flex items-center justify-center gap-2"><Upload className="w-3.5 h-3.5" /> Cambiar Foto de Perfil</button>
                <div className="relative z-10 w-full pt-2 space-y-1.5 text-left">
                  <label className="text-[10px] font-black uppercase text-zinc-400">Poder de Lanzamiento</label>
                  <div className="flex gap-2">
                    <input type="number" value={editPowerVal} onChange={(e) => setEditPowerVal(e.target.value)} className="flex-1 px-3 py-2 rounded-xl bg-[#07080b]/90 border border-white/10 text-xs text-white" />
                    <button type="button" onClick={() => handleSaveBladerPower(activeBlader.id)} className={`px-4 py-2 rounded-xl text-xs font-black ${theme.primaryBtn}`}>Guardar</button>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}><p className="text-[10px] font-bold text-zinc-400">Puesto</p><p className="text-xl font-black text-white">#{rankPos}</p></div>
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}><p className="text-[10px] font-bold text-zinc-400">Elo</p><p className={`text-xl font-black ${theme.accentText}`}>{activeBlader.elo}</p></div>
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}><p className="text-[10px] font-bold text-zinc-400">V-D / Win Rate</p><p className="text-sm font-black text-white">{activeBlader.wins}-{activeBlader.losses} ({winPct}%)</p></div>
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}><p className="text-[10px] font-bold text-zinc-400">Total / Contra / Faltas</p><p className="text-sm font-black text-white">{activeBlader.pf} / {activeBlader.pc} / {activeBlader.fouls}</p></div>
              </div>
              <div className={`rounded-2xl border p-5 space-y-4 ${theme.cardBg}`}><h3 className="text-sm font-black text-white">Gráfica de Estilo de Juego</h3><PlaystyleDonutChart player={activeBlader} /></div>

              <div className={`rounded-2xl border p-5 space-y-4 ${theme.cardBg}`}>
                <h3 className="text-sm font-black text-white flex items-center gap-2"><Shield className={`w-4 h-4 ${theme.accentText}`} /> Deck de Torneo (3 Beyblade X)</h3>
                <div className="space-y-3">
                  {(activeBlader.deck || DEFAULT_DECK()).map((slot, idx) => (
                    <div key={idx} className="rounded-2xl bg-[#07080b] border border-white/[0.06] p-3.5 space-y-2">
                      <p className="text-[10px] font-black uppercase text-zinc-400">COMBO #{idx + 1}</p>
                      <BeybladePartPreview bladeName={slot.blade} ratchetName={slot.ratchet} bitName={slot.bit} />
                      <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                        <input type="text" value={slot.blade} onChange={(e) => handleUpdateDeckSlot(activeBlader.id, idx, 'blade', e.target.value)} placeholder="Blade" className="px-2 py-1.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white" />
                        <input type="text" value={slot.ratchet} onChange={(e) => handleUpdateDeckSlot(activeBlader.id, idx, 'ratchet', e.target.value)} placeholder="Ratchet" className="px-2 py-1.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white" />
                        <input type="text" value={slot.bit} onChange={(e) => handleUpdateDeckSlot(activeBlader.id, idx, 'bit', e.target.value)} placeholder="Bit" className="px-2 py-1.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* TORNEOS */}
        {activeTab === 'tournaments' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              {!isJudgeOrAdmin && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-500/35 px-3 py-2 flex items-center gap-2 text-[11px] font-bold text-amber-300">
                  <Lock className="w-3.5 h-3.5 shrink-0" /> Solo Juez o Admin pueden crear torneos.
                </div>
              )}
              <input value={tournamentName} onChange={(e) => setTournamentName(e.target.value)} disabled={!isJudgeOrAdmin} placeholder="Nombre del Torneo" className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white disabled:opacity-50" />
              <select value={tournamentFormat} onChange={(e) => setTournamentFormat(e.target.value)} disabled={!isJudgeOrAdmin} className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white disabled:opacity-50">
                <option value="two-stage">Dos Fases (Grupos + Top 8 → Semifinales → Final Bo3)</option>
                <option value="round-robin">Round Robin (+ Final Bo3 Top 2)</option>
                <option value="swiss">Formato Suizo (Rondas + Corte Top 4 / Top 8 Bo3)</option>
              </select>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[11px] font-bold text-zinc-400">Participantes ({tournamentSelectedIds.filter((id) => playersMap[id]).length}/{players.length})</label>
                  <div className="flex gap-1.5">
                    <button type="button" onClick={() => setTournamentSelectedIds(players.map((p) => p.id))} className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-white">Todos</button>
                    <button type="button" onClick={() => setTournamentSelectedIds([])} className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-zinc-400">Ninguno</button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-1">
                  {players.map((p) => {
                    const sel = tournamentSelectedIds.includes(p.id);
                    return (
                      <button key={p.id} type="button" onClick={() => setTournamentSelectedIds((prev) => (prev.includes(p.id) ? prev.filter((id) => id !== p.id) : [...prev, p.id]))} className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${sel ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-500'}`}>
                        {p.name}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button type="button" disabled={!isJudgeOrAdmin} onClick={handleCreateTournament} className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-40 ${theme.primaryBtn}`}>
                <Plus className="w-4 h-4" /> Crear Torneo
              </button>
            </div>

            {tournaments.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tournaments.map((t) => (
                  <div key={t.id} className="inline-flex items-center gap-1">
                    <button type="button" onClick={() => setSelectedTournamentId(t.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black border transition ${activeTournament?.id === t.id ? theme.primaryBtn : 'bg-[#0b0d12] border-white/10 text-zinc-300'}`}>{t.name}</button>
                    {isAdmin && (
                      <button type="button" onClick={() => handleDeleteTournament(t.id)} className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-400" title="Borrar torneo"><Trash2 className="w-3.5 h-3.5" /></button>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* DOS FASES */}
            {activeTournament && activeTournament.format === 'two-stage' && (
              <div className="space-y-4">
                <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-black text-white">{activeTournament.name}</h3>
                      <p className="text-[11px] text-zinc-400">{activeTournament.matches.length} partidas programadas</p>
                    </div>
                    {!hasTop8Generated && (
                      <button type="button" disabled={!phase1Complete} onClick={() => handleAdvanceToTop8(activeTournament.id, (standingsMap.A || []).slice(0, groupKeys.length === 4 ? 2 : 4).map((x) => x.id), (standingsMap.B || []).slice(0, groupKeys.length === 4 ? 2 : 4).map((x) => x.id), (standingsMap.C || []).slice(0, 2).map((x) => x.id), (standingsMap.D || []).slice(0, 2).map((x) => x.id))} className={`px-4 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${phase1Complete ? theme.primaryBtn : 'bg-zinc-900 border border-white/10 text-zinc-500 cursor-not-allowed'}`}>
                        {phase1Complete ? <><Unlock className="w-3.5 h-3.5" /> Generar Top 8 <ArrowRight className="w-3.5 h-3.5" /></> : <><Lock className="w-3.5 h-3.5" /> Faltan {totalPendingPhase1}</>}
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {groupKeys.map((g) => (
                      <button key={g} type="button" onClick={() => setTournamentStageTab(g)} className={`flex-1 min-w-[74px] py-2 px-2 rounded-xl border text-center ${tournamentStageTab === g ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>
                        <p className="text-xs font-black">Grupo {g}</p>
                        <p className="text-[9px]">{(groupMatchesMap[g] || []).filter((m) => m.status !== 'completed').length} pend.</p>
                      </button>
                    ))}
                    <button type="button" disabled={!hasTop8Generated} onClick={() => setTournamentStageTab('TOP8')} className={`flex-1 min-w-[74px] py-2 px-2 rounded-xl border text-center ${!hasTop8Generated ? 'bg-[#07080b] border-white/5 text-zinc-600' : tournamentStageTab === 'TOP8' ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>
                      <p className="text-xs font-black">Top 8</p><p className="text-[9px]">{hasTop8Generated ? 'Bo3' : 'Bloq.'}</p>
                    </button>
                    <button type="button" disabled={sfMatches.length === 0} onClick={() => setTournamentStageTab('SF')} className={`flex-1 min-w-[84px] py-2 px-2 rounded-xl border text-center ${sfMatches.length === 0 ? 'bg-[#07080b] border-white/5 text-zinc-600' : tournamentStageTab === 'SF' ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>
                      <p className="text-xs font-black">Semifinales</p><p className="text-[9px]">{sfMatches.length ? 'Bo3' : 'Bloq.'}</p>
                    </button>
                    <button type="button" disabled={gfMatches.length === 0} onClick={() => setTournamentStageTab('GF')} className={`flex-1 min-w-[74px] py-2 px-2 rounded-xl border text-center ${gfMatches.length === 0 ? 'bg-[#07080b] border-white/5 text-zinc-600' : tournamentStageTab === 'GF' ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>
                      <p className="text-xs font-black">Final</p><p className="text-[9px]">{gfMatches.length ? 'Bo3' : 'Bloq.'}</p>
                    </button>
                  </div>
                </div>
                {tournamentChampion && (
                  <div className="rounded-3xl border border-amber-400/50 bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-amber-500/20 p-5 text-center space-y-1">
                    <Crown className="w-8 h-8 text-amber-400 mx-auto" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-amber-300">Campeón del Torneo</p>
                    <p className="text-2xl font-black text-white">{tournamentChampion.name}</p>
                  </div>
                )}
                {groupKeys.includes(tournamentStageTab) && (
                  <div className="space-y-4">
                    <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                      <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between">
                        <h4 className="text-xs font-black text-white">Posiciones · Grupo {tournamentStageTab}</h4>
                        <span className="text-[10px] font-black text-emerald-400 uppercase">Top {groupKeys.length === 4 ? 2 : 4} clasifican</span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-[11px] text-left">
                          <thead className="bg-black/50 text-zinc-400 uppercase text-[10px]">
                            <tr><th className="py-2 px-3">#</th><th className="py-2 px-3">Blader</th><th className="py-2 px-2 text-center">PJ</th><th className="py-2 px-2 text-center">V</th><th className="py-2 px-2 text-center">D</th><th className="py-2 px-2 text-center">PF</th><th className="py-2 px-2 text-center">Dif</th></tr>
                          </thead>
                          <tbody className="divide-y divide-white/[0.05]">
                            {(standingsMap[tournamentStageTab] || []).map((row, idx) => (
                              <tr key={row.id} className={idx < (groupKeys.length === 4 ? 2 : 4) ? 'bg-emerald-500/[0.05]' : ''}>
                                <td className="py-2 px-3 font-black">{idx + 1}</td>
                                <td className="py-2 px-3 font-bold text-white">{row.name}</td>
                                <td className="py-2 px-2 text-center text-zinc-400">{row.pj}</td>
                                <td className="py-2 px-2 text-center font-black text-emerald-400">{row.wins}</td>
                                <td className="py-2 px-2 text-center text-rose-400">{row.losses}</td>
                                <td className="py-2 px-2 text-center">{row.pf}</td>
                                <td className="py-2 px-2 text-center font-bold">{row.diff > 0 ? `+${row.diff}` : row.diff}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      {(groupMatchesMap[tournamentStageTab] || []).map((m) => (
                        <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                          <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase text-zinc-500">GRUPO {m.group}</p>
                            <p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p>
                            <p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: ${m.score1} - ${m.score2} pts` : 'Pendiente · 1 partida a 5 pts'}</p>
                          </div>
                          {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {tournamentStageTab === 'TOP8' && (
                  <div className="space-y-3">
                    {qfMatches.map((m) => (
                      <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                        <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                        {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                      </div>
                    ))}
                    {qfComplete && sfMatches.length === 0 && (
                      <button type="button" onClick={() => handleGenerateSemifinals(activeTournament.id, qfMatches)} className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Sparkles className="w-4 h-4" /> Generar Semifinales (4 → 2 · Bo3)</button>
                    )}
                  </div>
                )}
                {tournamentStageTab === 'SF' && (
                  <div className="space-y-3">
                    {sfMatches.map((m) => (
                      <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                        <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                        {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                      </div>
                    ))}
                    {sfComplete && gfMatches.length === 0 && (
                      <button type="button" onClick={() => handleGenerateGrandFinal(activeTournament.id, sfMatches)} className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Crown className="w-4 h-4" /> Generar Gran Final (2 → 1 · Bo3)</button>
                    )}
                  </div>
                )}
                {tournamentStageTab === 'GF' && (
                  <div className="space-y-3">
                    {gfMatches.map((m) => (
                      <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                        <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                        {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ROUND ROBIN */}
            {activeTournament && activeTournament.format === 'round-robin' && (() => {
              const rrMatches = activeTournament.matches.filter((m) => m.stage === 'rr' || m.group === 'RR');
              const rrFinalMatches = activeTournament.matches.filter((m) => m.stage === 'rr_final' || m.group === 'FINAL');
              const rrPlayerIds = Array.from(new Set(rrMatches.flatMap((m) => [m.player1Id, m.player2Id]).filter(Boolean)));
              const rrStandings = computeGroupStandings(rrPlayerIds, rrMatches, playersMap);
              const rrPendingCount = rrMatches.filter((m) => m.status !== 'completed').length;
              const rrComplete = rrMatches.length > 0 && rrPendingCount === 0;
              const rrChampion = rrFinalMatches[0]?.status === 'completed' && rrFinalMatches[0]?.winnerId ? playersMap[rrFinalMatches[0].winnerId] : null;
              const showFinalTab = rrStageTab === 'FINAL' && rrComplete;

              return (
                <div className="space-y-3">
                  <div className={`rounded-2xl border p-3 flex flex-wrap gap-2 ${theme.cardBg}`}>
                    <button type="button" onClick={() => setRrStageTab('RR')} className={`flex-1 min-w-[110px] py-2 px-3 rounded-xl border text-center ${!showFinalTab ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>
                      <p className="text-xs font-black">Round Robin</p><p className="text-[9px]">{rrPendingCount} pend.</p>
                    </button>
                    <button type="button" disabled={!rrComplete} onClick={() => setRrStageTab('FINAL')} className={`flex-1 min-w-[110px] py-2 px-3 rounded-xl border text-center ${!rrComplete ? 'bg-[#07080b] border-white/5 text-zinc-600 cursor-not-allowed' : showFinalTab ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>
                      <p className="text-xs font-black inline-flex items-center justify-center gap-1">{rrComplete ? <Unlock className="w-3 h-3" /> : <Lock className="w-3 h-3" />} Final</p>
                      <p className="text-[9px]">{rrComplete ? 'Desbloqueada · Bo3' : `Faltan ${rrPendingCount}`}</p>
                    </button>
                  </div>
                  {!showFinalTab ? (
                    <div className="space-y-3">
                      <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                        <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between"><h4 className="text-xs font-black text-white">Posiciones · Round Robin</h4><span className="text-[10px] font-black text-emerald-400 uppercase">Top 2 clasifican</span></div>
                        <div className="overflow-x-auto">
                          <table className="w-full text-[11px] text-left">
                            <thead className="bg-black/50 text-zinc-400 uppercase text-[10px]"><tr><th className="py-2 px-3">#</th><th className="py-2 px-3">Blader</th><th className="py-2 px-2 text-center">PJ</th><th className="py-2 px-2 text-center">V</th><th className="py-2 px-2 text-center">D</th><th className="py-2 px-2 text-center">PF</th><th className="py-2 px-2 text-center">Dif</th></tr></thead>
                            <tbody className="divide-y divide-white/[0.05]">
                              {rrStandings.map((row, idx) => (
                                <tr key={row.id} className={idx < 2 ? 'bg-emerald-500/[0.05]' : ''}>
                                  <td className="py-2 px-3 font-black">{idx + 1}</td><td className="py-2 px-3 font-bold text-white">{row.name}</td><td className="py-2 px-2 text-center text-zinc-400">{row.pj}</td><td className="py-2 px-2 text-center font-black text-emerald-400">{row.wins}</td><td className="py-2 px-2 text-center text-rose-400">{row.losses}</td><td className="py-2 px-2 text-center">{row.pf}</td><td className="py-2 px-2 text-center font-bold">{row.diff > 0 ? `+${row.diff}` : row.diff}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      <div className="space-y-2.5">
                        {rrMatches.map((m) => (
                          <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                            <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: ${m.score1} - ${m.score2} pts` : 'Pendiente'}</p></div>
                            {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {rrChampion && (
                        <div className="rounded-3xl border border-amber-400/50 bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-amber-500/20 p-5 text-center space-y-1"><Crown className="w-8 h-8 text-amber-400 mx-auto" /><p className="text-[10px] font-black uppercase tracking-widest text-amber-300">Campeón del Torneo</p><p className="text-2xl font-black text-white">{rrChampion.name}</p></div>
                      )}
                      {rrFinalMatches.length === 0 ? (
                        <div className={`rounded-2xl border p-5 text-center space-y-3 ${theme.cardBg}`}>
                          <Crown className="w-8 h-8 text-amber-400 mx-auto" />
                          <p className="text-xs font-black uppercase text-amber-400">Finalistas · Top 2 del Round Robin</p>
                          <p className="text-base font-black text-white">1º {rrStandings[0]?.name || '—'} vs 2º {rrStandings[1]?.name || '—'}</p>
                          <button type="button" onClick={() => handleGenerateRRFinal(activeTournament.id, rrStandings[0]?.id, rrStandings[1]?.id)} className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Swords className="w-4 h-4" /> Generar Final (Bo3 a 5 pts)</button>
                        </div>
                      ) : rrFinalMatches.map((m) => (
                        <div key={m.id} className={`rounded-2xl border p-4 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                          <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                          {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}

            {/* FORMATO SUIZO */}
            {activeTournament && activeTournament.format === 'swiss' && (() => {
              const swissMatches = activeTournament.matches.filter((m) => m.stage === 'swiss');
              const koMatches = activeTournament.matches.filter((m) => m.stage === 'swiss_ko');
              const swissPlayerIds = activeTournament.swissPlayers || Array.from(new Set(swissMatches.flatMap((m) => [m.player1Id, m.player2Id]).filter(Boolean)));
              const swissStandings = computeSwissStandings(swissPlayerIds, swissMatches, playersMap);
              const totalRoundsNeeded = getSwissRecommendedRounds(swissPlayerIds.length);
              const maxRoundGenerated = swissMatches.reduce((max, m) => Math.max(max, m.swissRound || 1), 1);
              const currentRoundMatches = swissMatches.filter((m) => (m.swissRound || 1) === maxRoundGenerated);
              const currentRoundComplete = currentRoundMatches.length > 0 && currentRoundMatches.every((m) => m.status === 'completed');
              const swissDone = maxRoundGenerated >= totalRoundsNeeded && currentRoundComplete;
              const cutSize = swissPlayerIds.length > 16 ? 8 : 4;
              const qfKo = koMatches.filter((m) => m.phase === 'qf');
              const sfKo = koMatches.filter((m) => m.phase === 'sf');
              const gfKo = koMatches.filter((m) => m.phase === 'gf');
              const qfKoDone = qfKo.length === 4 && qfKo.every((m) => m.status === 'completed' && m.winnerId);
              const sfKoDone = sfKo.length === 2 && sfKo.every((m) => m.status === 'completed' && m.winnerId);
              const swissChamp = gfKo[0]?.status === 'completed' && gfKo[0]?.winnerId ? playersMap[gfKo[0].winnerId] : null;
              const roundTabs = Array.from({ length: maxRoundGenerated }, (_, i) => `R${i + 1}`);
              const activeTabKey = [...roundTabs, 'TOP8', 'SF', 'FINAL'].includes(swissStageTab) ? swissStageTab : `R${maxRoundGenerated}`;

              return (
                <div className="space-y-3">
                  <div className={`rounded-2xl border p-3.5 space-y-3 ${theme.cardBg}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h4 className="text-sm font-black text-white">Formato Suizo · {activeTournament.name}</h4>
                        <p className="text-[10px] text-zinc-400">{swissPlayerIds.length} jugadores · {totalRoundsNeeded} rondas → Corte Top {cutSize} (Bo3 a 5 pts)</p>
                      </div>
                      {currentRoundComplete && maxRoundGenerated < totalRoundsNeeded && (
                        <button type="button" onClick={() => handleGenerateNextSwissRound(activeTournament.id, maxRoundGenerated + 1, swissStandings, swissMatches)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${theme.primaryBtn}`}><Plus className="w-3.5 h-3.5" /> Generar Ronda {maxRoundGenerated + 1}</button>
                      )}
                      {swissDone && koMatches.length === 0 && (
                        <button type="button" onClick={() => handleGenerateSwissTopCut(activeTournament.id, swissStandings, cutSize)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${theme.primaryBtn}`}><Crown className="w-3.5 h-3.5" /> Generar Top {cutSize} (Bo3)</button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {roundTabs.map((rk, i) => {
                        const rNum = i + 1;
                        const pend = swissMatches.filter((m) => (m.swissRound || 1) === rNum && m.status !== 'completed').length;
                        return (
                          <button key={rk} type="button" onClick={() => setSwissStageTab(rk)} className={`flex-1 min-w-[68px] py-2 px-2 rounded-xl border text-center ${activeTabKey === rk ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>
                            <p className="text-xs font-black">Ronda {rNum}</p><p className="text-[9px]">{pend === 0 ? 'Lista' : `${pend} pend.`}</p>
                          </button>
                        );
                      })}
                      {qfKo.length > 0 && <button type="button" onClick={() => setSwissStageTab('TOP8')} className={`flex-1 min-w-[68px] py-2 px-2 rounded-xl border text-center ${activeTabKey === 'TOP8' ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}><p className="text-xs font-black">Top 8</p><p className="text-[9px]">Bo3</p></button>}
                      {sfKo.length > 0 && <button type="button" onClick={() => setSwissStageTab('SF')} className={`flex-1 min-w-[78px] py-2 px-2 rounded-xl border text-center ${activeTabKey === 'SF' ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}><p className="text-xs font-black">Semifinales</p><p className="text-[9px]">Bo3</p></button>}
                      {gfKo.length > 0 && <button type="button" onClick={() => setSwissStageTab('FINAL')} className={`flex-1 min-w-[68px] py-2 px-2 rounded-xl border text-center ${activeTabKey === 'FINAL' ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-400'}`}><p className="text-xs font-black">Final</p><p className="text-[9px]">Bo3</p></button>}
                    </div>
                  </div>
                  {swissChamp && (
                    <div className="rounded-3xl border border-amber-400/50 bg-gradient-to-r from-amber-500/20 via-yellow-500/15 to-amber-500/20 p-5 text-center space-y-1"><Crown className="w-8 h-8 text-amber-400 mx-auto" /><p className="text-[10px] font-black uppercase tracking-widest text-amber-300">Campeón del Torneo</p><p className="text-2xl font-black text-white">{swissChamp.name}</p></div>
                  )}
                  <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                    <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between"><h4 className="text-xs font-black text-white">Posiciones · Suizo (Buchholz)</h4><span className="text-[10px] font-black text-emerald-400 uppercase">Top {cutSize} clasifican</span></div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] text-left">
                        <thead className="bg-black/50 text-zinc-400 uppercase text-[10px]"><tr><th className="py-2 px-3">#</th><th className="py-2 px-3">Blader</th><th className="py-2 px-2 text-center">PJ</th><th className="py-2 px-2 text-center">V</th><th className="py-2 px-2 text-center">D</th><th className="py-2 px-2 text-center text-cyan-400">BHZ</th><th className="py-2 px-2 text-center">Dif</th></tr></thead>
                        <tbody className="divide-y divide-white/[0.05]">
                          {swissStandings.map((row, idx) => (
                            <tr key={row.id} className={idx < cutSize ? 'bg-emerald-500/[0.05]' : ''}>
                              <td className="py-2 px-3 font-black">{idx + 1}</td><td className="py-2 px-3 font-bold text-white">{row.name}</td><td className="py-2 px-2 text-center text-zinc-400">{row.pj}</td><td className="py-2 px-2 text-center font-black text-emerald-400">{row.wins}</td><td className="py-2 px-2 text-center text-rose-400">{row.losses}</td><td className="py-2 px-2 text-center text-cyan-400">{row.buchholz}</td><td className="py-2 px-2 text-center font-bold">{row.diff > 0 ? `+${row.diff}` : row.diff}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  {activeTabKey.startsWith('R') && (
                    <div className="space-y-2.5">
                      {swissMatches.filter((m) => (m.swissRound || 1) === Number(activeTabKey.slice(1))).map((m) => (
                        <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                          <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p>
                            <p className="text-xs font-black text-white truncate">{m.isBye ? `${playersMap[m.player1Id]?.name || 'Blader'} (BYE · Victoria automática)` : `${playersMap[m.player1Id]?.name || 'Blader 1'} vs ${playersMap[m.player2Id]?.name || 'Blader 2'}`}</p>
                            <p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: ${m.score1} - ${m.score2} pts` : 'Pendiente · 1 partida a 5 pts'}</p>
                          </div>
                          {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">{m.isBye ? 'BYE' : 'Cerrada'}</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                        </div>
                      ))}
                    </div>
                  )}
                  {activeTabKey === 'TOP8' && (
                    <div className="space-y-2.5">
                      {qfKo.map((m) => (
                        <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                          <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                          {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                        </div>
                      ))}
                      {qfKoDone && sfKo.length === 0 && <button type="button" onClick={() => handleGenerateSwissNextKO(activeTournament.id, 'qf', qfKo)} className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Sparkles className="w-4 h-4" /> Generar Semifinales (Bo3)</button>}
                    </div>
                  )}
                  {activeTabKey === 'SF' && (
                    <div className="space-y-2.5">
                      {sfKo.map((m) => (
                        <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                          <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                          {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                        </div>
                      ))}
                      {sfKoDone && gfKo.length === 0 && <button type="button" onClick={() => handleGenerateSwissNextKO(activeTournament.id, 'sf', sfKo)} className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Crown className="w-4 h-4" /> Generar Gran Final (Bo3)</button>}
                    </div>
                  )}
                  {activeTabKey === 'FINAL' && gfKo.map((m) => (
                    <div key={m.id} className={`rounded-2xl border p-4 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                      <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                      {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* ELIMINACIÓN DIRECTA / DOBLE ELIMINACIÓN */}
            {activeTournament && (activeTournament.format === 'ko' || activeTournament.format === 'double-elim') && (
              <div className="space-y-3">
                {activeTournament.format === 'double-elim' && (() => {
                  const deIds = Array.from(new Set(activeTournament.matches.flatMap((m) => [m.player1Id, m.player2Id]).filter(Boolean)));
                  const deStandings = computeGroupStandings(deIds, activeTournament.matches, playersMap);
                  return (
                    <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                      <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between"><h4 className="text-xs font-black text-white">Posiciones · Doble Eliminación</h4><span className="text-[10px] font-black text-emerald-400 uppercase">2 Vidas · Bo3 a 5 pts</span></div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-[11px] text-left">
                          <thead className="bg-black/50 text-zinc-400 uppercase text-[10px]"><tr><th className="py-2 px-3">#</th><th className="py-2 px-3">Blader</th><th className="py-2 px-2 text-center">Vidas</th><th className="py-2 px-2 text-center">V</th><th className="py-2 px-2 text-center">D</th><th className="py-2 px-2 text-center">Dif</th></tr></thead>
                          <tbody className="divide-y divide-white/[0.05]">
                            {deStandings.map((row, idx) => {
                              const lives = Math.max(0, 2 - row.losses);
                              return (
                                <tr key={row.id} className={lives === 0 ? 'opacity-45' : lives === 2 ? 'bg-emerald-500/[0.05]' : 'bg-amber-500/[0.04]'}>
                                  <td className="py-2 px-3 font-black">{idx + 1}</td><td className="py-2 px-3 font-bold text-white">{row.name}</td>
                                  <td className="py-2 px-2 text-center font-black">{lives === 2 ? '❤️❤️' : lives === 1 ? '❤️' : 'Elim.'}</td>
                                  <td className="py-2 px-2 text-center font-black text-emerald-400">{row.wins}</td><td className="py-2 px-2 text-center text-rose-400">{row.losses}</td><td className="py-2 px-2 text-center font-bold">{row.diff > 0 ? `+${row.diff}` : row.diff}</td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  );
                })()}
                {activeTournament.matches.map((m) => (
                  <div key={m.id} className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}>
                    <div className="min-w-0"><p className="text-[10px] font-black uppercase text-amber-400">{m.roundLabel}</p><p className="text-xs font-black text-white truncate">{playersMap[m.player1Id]?.name || 'Blader 1'} vs {playersMap[m.player2Id]?.name || 'Blader 2'}</p><p className="text-[10px] text-zinc-400">{m.status === 'completed' ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})` : 'Pendiente · Bo3 a 5 pts'}</p></div>
                    {m.status === 'completed' ? <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300">Cerrada</span> : <button type="button" onClick={() => handleOpenJudge(activeTournament.id, m.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}><Play className="w-3.5 h-3.5" /> Juez</button>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* RANKING */}
        {activeTab === 'ranking' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setRankingView('bladers')} className={`py-2.5 rounded-xl border text-xs font-black ${rankingView === 'bladers' ? theme.primaryBtn : 'bg-[#0b0d12] border-white/10 text-zinc-400'}`}>Ranking Bladers</button>
              <button type="button" onClick={() => setRankingView('beyblades')} className={`py-2.5 rounded-xl border text-xs font-black ${rankingView === 'beyblades' ? theme.primaryBtn : 'bg-[#0b0d12] border-white/10 text-zinc-400'}`}>Ranking Beyblades</button>
            </div>
            {rankingView === 'bladers' ? (
              <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                <div className="px-4 py-3 border-b border-white/[0.08]"><h3 className="text-sm font-black text-white">Ranking Global Elo (K=32)</h3></div>
                <div className="overflow-x-auto">
                  <table className="w-full text-[11px] text-left whitespace-nowrap">
                    <thead className="bg-black/60 text-zinc-400 uppercase font-black">
                      <tr>
                        <th className="py-2.5 px-2.5">#</th>
                        <th onClick={() => handleSort('name')} className="py-2.5 px-3 cursor-pointer">BLADER <SortIcon col="name" /></th>
                        <th onClick={() => handleSort('elo')} className="py-2.5 px-2.5 text-center cursor-pointer text-amber-400">ELO <SortIcon col="elo" /></th>
                        <th className="py-2.5 px-2.5 text-center">V-D</th>
                        <th onClick={() => handleSort('winPct')} className="py-2.5 px-2.5 text-center cursor-pointer text-emerald-400">WIN% <SortIcon col="winPct" /></th>
                        <th onClick={() => handleSort('lp')} className="py-2.5 px-2.5 text-center cursor-pointer text-cyan-400">PODER <SortIcon col="lp" /></th>
                        <th onClick={() => handleSort('spin')} className="py-2.5 px-2.5 text-center cursor-pointer text-blue-400">SPIN <SortIcon col="spin" /></th>
                        <th onClick={() => handleSort('over')} className="py-2.5 px-2.5 text-center cursor-pointer text-amber-400">OVER <SortIcon col="over" /></th>
                        <th onClick={() => handleSort('burst')} className="py-2.5 px-2.5 text-center cursor-pointer text-red-400">BURST <SortIcon col="burst" /></th>
                        <th onClick={() => handleSort('xtreme')} className="py-2.5 px-2.5 text-center cursor-pointer text-purple-400">XTREME <SortIcon col="xtreme" /></th>
                        <th onClick={() => handleSort('xzero')} className="py-2.5 px-2.5 text-center cursor-pointer text-fuchsia-400">X.ZERO <SortIcon col="xzero" /></th>
                        <th onClick={() => handleSort('fouls')} className="py-2.5 px-2.5 text-center cursor-pointer text-rose-400">FALTAS <SortIcon col="fouls" /></th>
                        <th onClick={() => handleSort('totalPts')} className="py-2.5 px-2.5 text-center cursor-pointer text-white">TOTAL <SortIcon col="totalPts" /></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05]">
                      {rankingRows.map((p, idx) => (
                        <tr key={p.id}>
                          <td className="py-2.5 px-2.5 font-black text-zinc-400">{idx + 1}</td>
                          <td
                            className="py-2.5 px-3 font-black text-white select-none cursor-pointer"
                            title="Mantén presionado 2s para opciones"
                            onMouseDown={() => startRankingLongPress({ type: 'blader', playerId: p.id, name: p.name })}
                            onMouseUp={cancelRankingLongPress}
                            onMouseLeave={cancelRankingLongPress}
                            onTouchStart={() => startRankingLongPress({ type: 'blader', playerId: p.id, name: p.name })}
                            onTouchEnd={cancelRankingLongPress}
                            onTouchCancel={cancelRankingLongPress}
                          >
                            {p.name}
                          </td>
                          <td className="py-2.5 px-2.5 text-center font-black text-amber-400">{p.elo}</td>
                          <td className="py-2.5 px-2.5 text-center text-zinc-300">{p.wins}-{p.losses}</td>
                          <td className="py-2.5 px-2.5 text-center font-bold text-emerald-400">{p.winPct}%</td>
                          <td className="py-2.5 px-2.5 text-center text-cyan-400">{p.lp || 0}</td>
                          <td className="py-2.5 px-2.5 text-center text-blue-400">{p.spin}</td>
                          <td className="py-2.5 px-2.5 text-center text-amber-400">{p.over}</td>
                          <td className="py-2.5 px-2.5 text-center text-red-400">{p.burst}</td>
                          <td className="py-2.5 px-2.5 text-center text-purple-400">{p.xtreme}</td>
                          <td className="py-2.5 px-2.5 text-center text-fuchsia-400">{p.xzero}</td>
                          <td className="py-2.5 px-2.5 text-center font-bold text-rose-400">{p.fouls || 0}</td>
                          <td className="py-2.5 px-2.5 text-center font-black text-white">{p.totalPts}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                <div className="px-4 py-3 border-b border-white/[0.08]"><h3 className="text-sm font-black text-white">Ranking de Beyblades por Jugador</h3></div>
                {beyRankingRows.length === 0 ? <p className="p-6 text-center text-xs text-zinc-400">Juega y guarda partidas en Modo Juez para llenar este ranking.</p> : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-[11px] text-left whitespace-nowrap">
                      <thead className="bg-black/60 text-zinc-400 uppercase font-black">
                        <tr>
                          <th className="py-2.5 px-2.5">#</th>
                          <th onClick={() => handleBeySort('beyLabel')} className="py-2.5 px-3 cursor-pointer">BEYBLADE <BeySortIcon col="beyLabel" /></th>
                          <th onClick={() => handleBeySort('playerName')} className="py-2.5 px-3 cursor-pointer">BLADER <BeySortIcon col="playerName" /></th>
                          <th onClick={() => handleBeySort('wins')} className="py-2.5 px-2.5 text-center cursor-pointer text-emerald-400">V <BeySortIcon col="wins" /></th>
                          <th onClick={() => handleBeySort('losses')} className="py-2.5 px-2.5 text-center cursor-pointer text-rose-400">D <BeySortIcon col="losses" /></th>
                          <th onClick={() => handleBeySort('spin')} className="py-2.5 px-2.5 text-center cursor-pointer text-blue-400">SPIN <BeySortIcon col="spin" /></th>
                          <th onClick={() => handleBeySort('over')} className="py-2.5 px-2.5 text-center cursor-pointer text-amber-400">OVER <BeySortIcon col="over" /></th>
                          <th onClick={() => handleBeySort('burst')} className="py-2.5 px-2.5 text-center cursor-pointer text-red-400">BURST <BeySortIcon col="burst" /></th>
                          <th onClick={() => handleBeySort('xtreme')} className="py-2.5 px-2.5 text-center cursor-pointer text-purple-400">XTREME <BeySortIcon col="xtreme" /></th>
                          <th onClick={() => handleBeySort('xzero')} className="py-2.5 px-2.5 text-center cursor-pointer text-fuchsia-400">X.ZERO <BeySortIcon col="xzero" /></th>
                          <th onClick={() => handleBeySort('auto')} className="py-2.5 px-2.5 text-center cursor-pointer text-zinc-400">AUTO <BeySortIcon col="auto" /></th>
                          <th onClick={() => handleBeySort('totalPts')} className="py-2.5 px-2.5 text-center cursor-pointer text-white">TOTAL <BeySortIcon col="totalPts" /></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.05]">
                        {beyRankingRows.map((row, idx) => (
                          <tr key={row.id}>
                            <td className="py-2.5 px-2.5 font-black text-zinc-400">{idx + 1}</td>
                            <td
                              className="py-2.5 px-3 font-black text-white select-none cursor-pointer"
                              title="Mantén presionado 2s para opciones"
                              onMouseDown={() => startRankingLongPress({ type: 'bey', playerId: row.playerId, beyLabel: row.beyLabel, name: row.playerName })}
                              onMouseUp={cancelRankingLongPress}
                              onMouseLeave={cancelRankingLongPress}
                              onTouchStart={() => startRankingLongPress({ type: 'bey', playerId: row.playerId, beyLabel: row.beyLabel, name: row.playerName })}
                              onTouchEnd={cancelRankingLongPress}
                              onTouchCancel={cancelRankingLongPress}
                            >
                              {row.beyLabel}
                            </td>
                            <td
                              className="py-2.5 px-3 text-zinc-300 select-none cursor-pointer"
                              title="Mantén presionado 2s para opciones"
                              onMouseDown={() => startRankingLongPress({ type: 'bey', playerId: row.playerId, beyLabel: row.beyLabel, name: row.playerName })}
                              onMouseUp={cancelRankingLongPress}
                              onMouseLeave={cancelRankingLongPress}
                              onTouchStart={() => startRankingLongPress({ type: 'bey', playerId: row.playerId, beyLabel: row.beyLabel, name: row.playerName })}
                              onTouchEnd={cancelRankingLongPress}
                              onTouchCancel={cancelRankingLongPress}
                            >
                              {row.playerName}
                            </td>
                            <td className="py-2.5 px-2.5 text-center text-emerald-400">{row.wins}</td>
                            <td className="py-2.5 px-2.5 text-center text-rose-400">{row.losses}</td>
                            <td className="py-2.5 px-2.5 text-center text-blue-400">{row.spin}</td>
                            <td className="py-2.5 px-2.5 text-center text-amber-400">{row.over}</td>
                            <td className="py-2.5 px-2.5 text-center text-red-400">{row.burst}</td>
                            <td className="py-2.5 px-2.5 text-center text-purple-400">{row.xtreme}</td>
                            <td className="py-2.5 px-2.5 text-center text-fuchsia-400">{row.xzero}</td>
                            <td className="py-2.5 px-2.5 text-center text-zinc-400">{row.auto}</td>
                            <td className="py-2.5 px-2.5 text-center font-black text-white">{row.totalPts}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* SORTEOS */}
        {activeTab === 'sorteos' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => { stopRaffleLoop(); setRaffleRunning(false); setRaffleWinner(null); setRaffleMode('battle'); }} className={`py-2 rounded-xl border text-xs font-black ${raffleMode === 'battle' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>Batalla Campal</button>
                <button type="button" onClick={() => { stopRaffleLoop(); setRaffleRunning(false); setRaffleWinner(null); setRaffleMode('race'); }} className={`py-2 rounded-xl border text-xs font-black ${raffleMode === 'race' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'}`}>Carrera Vertical</button>
              </div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2"><Gift className={`w-4 h-4 ${theme.accentText}`} /> {raffleMode === 'race' ? 'Carrera Vertical' : 'Batalla Campal'} ({allRaffleParticipants.length})</h3>
                <div className="flex gap-1.5">
                  <button type="button" onClick={() => setRaffleMuted((p) => !p)} className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-white inline-flex items-center gap-1">{raffleMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />} {raffleMuted ? 'Mute' : 'SFX'}</button>
                  <button type="button" onClick={() => setRaffleSelectedIds(players.map((p) => p.id))} className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-white">Todos</button>
                  <button type="button" onClick={() => { setRaffleSelectedIds([]); setRaffleGuests([]); }} className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-zinc-400">Limpiar</button>
                </div>
              </div>
              <div className="flex gap-2">
                <input value={raffleGuestName} onChange={(e) => setRaffleGuestName(e.target.value)} placeholder="Invitado temporal..." className="flex-1 px-3 py-2 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
                <button type="button" onClick={() => { const c = raffleGuestName.trim(); if (!c) return; setRaffleGuests((p) => [...p, { id: `g_${Date.now()}`, name: c }]); setRaffleGuestName(''); }} className={`px-3 py-2 rounded-xl text-xs font-black ${theme.primaryBtn}`}><UserPlus className="w-4 h-4" /></button>
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
                {players.map((p) => {
                  const sel = raffleSelectedIds.includes(p.id);
                  return <button key={p.id} type="button" onClick={() => setRaffleSelectedIds((prev) => (prev.includes(p.id) ? prev.filter((id) => id !== p.id) : [...prev, p.id]))} className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${sel ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-500'}`}>{p.name}</button>;
                })}
                {raffleGuests.map((g) => (<span key={g.id} className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${theme.badgeBg}`}>{g.name}</span>))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={raffleMode === 'race' ? startRaceGame : startRaffleBattle} className={`flex-1 py-2.5 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}><Play className="w-4 h-4" /> {raffleRunning ? 'Reiniciar' : 'Iniciar'}</button>
                {raffleRunning && <button type="button" onClick={toggleRafflePause} className="px-4 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-black text-white inline-flex items-center gap-1">{rafflePaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />} {rafflePaused ? 'Reanudar' : 'Pausar'}</button>}
              </div>
            </div>

            <div className={`rounded-2xl border p-4 flex flex-col items-center gap-3 ${theme.cardBg}`}>
              <div className="w-full grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#07080b] border border-white/[0.06] p-2"><p className="text-[9px] font-bold text-zinc-500 uppercase">Tiempo</p><p className="text-sm font-black text-white">{raffleElapsed}s</p></div>
                <div className="rounded-xl bg-[#07080b] border border-white/[0.06] p-2"><p className="text-[9px] font-bold text-zinc-500 uppercase">Vivos</p><p className={`text-sm font-black ${theme.accentText}`}>{raffleAliveCount}</p></div>
                <div className="rounded-xl bg-[#07080b] border border-white/[0.06] p-2"><p className="text-[9px] font-bold text-zinc-500 uppercase">Evento</p><p className="text-[10px] font-black text-rose-400 truncate">{raffleLastElim}</p></div>
              </div>
              {raffleFinalDuel && (
                <div className="w-full grid grid-cols-2 gap-2">
                  {raffleFinalDuel.map((d) => (
                    <div key={d.id} className="rounded-xl bg-[#07080b] border border-white/10 p-2 space-y-1">
                      <p className="text-[10px] font-black text-white truncate">{d.name}</p>
                      <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden"><div className="h-full transition-all" style={{ width: `${(d.hp / d.maxHp) * 100}%`, backgroundColor: d.color }} /></div>
                    </div>
                  ))}
                </div>
              )}
              {raffleMode === 'battle' ? (
                <div onDoubleClick={() => setRaffleFullscreen((p) => !p)} className={raffleFullscreen ? 'fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4' : 'relative w-full max-w-[440px] aspect-square flex items-center justify-center'}>
                  <canvas ref={raffleCanvasRef} width={460} height={460} className="w-full h-full rounded-full" />
                  {raffleWinner && (
                    <div className="absolute inset-0 bg-black/80 rounded-full flex flex-col items-center justify-center p-6 text-center gap-3">
                      <Crown className={`w-12 h-12 ${theme.accentText}`} />
                      <p className="text-2xl font-black text-white">{raffleWinner}</p>
                      <button type="button" onClick={startRaffleBattle} className={`px-5 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}>Nuevo Sorteo</button>
                    </div>
                  )}
                </div>
              ) : (
                <div onDoubleClick={() => setRaffleFullscreen((p) => !p)} className={raffleFullscreen ? 'fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4' : 'relative w-full max-w-[540px] rounded-2xl overflow-hidden border border-white/10 bg-[#050609]'}>
                  <canvas ref={raceCanvasRef} width={540} height={600} className="w-full h-auto block" />
                  {raffleWinner && (
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-6 text-center gap-3">
                      <Crown className={`w-12 h-12 ${theme.accentText}`} />
                      <p className="text-2xl font-black text-white">{raffleWinner}</p>
                      <button type="button" onClick={startRaceGame} className={`px-5 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}>Nueva Carrera</button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* BANEOS */}
        {activeTab === 'bans' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-2"><Ban className={`w-4 h-4 ${theme.accentText}`} /> 3 Beyblades Baneados</h3>
                  <p className="text-[11px] text-zinc-400">Foto oficial de los 3 Beyblades baneados.</p>
                </div>
                {isAdmin && (
                  <button type="button" onClick={() => banPhotoInputRef.current?.click()} className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${theme.primaryBtn}`}>
                    <Upload className="w-3.5 h-3.5" /> {banPhotoUrl ? 'Cambiar Foto' : 'Subir Foto'}
                  </button>
                )}
              </div>
              {banPhotoUrl ? <img src={banPhotoUrl} alt="3 Beyblades baneados" className="w-full max-h-80 object-cover rounded-2xl border border-white/10" /> : <div className="py-10 text-center text-xs text-zinc-500 border border-dashed border-white/15 rounded-2xl">Aún no se ha subido la foto de los 3 Beyblades baneados.</div>}
            </div>

            <div className={`rounded-2xl border p-4 space-y-4 ${theme.cardBg}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-white">Votación de Baneos (3 Opciones)</h3>
                  <p className="text-[11px] text-zinc-400">1 voto máximo por opción ({banVotedIds.length}/3 usados).</p>
                </div>
                <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-black ${theme.badgeBg}`}>{totalBanVotes} votos</span>
              </div>
              <div className="space-y-2.5">
                {banVoteOptions.map((opt, idx) => {
                  const alreadyVoted = banVotedIds.includes(opt.id);
                  const pct = totalBanVotes > 0 ? Math.round(((opt.votes || 0) / totalBanVotes) * 100) : 0;
                  return (
                    <div key={opt.id} className="rounded-2xl bg-[#07080b] border border-white/[0.08] p-3.5 space-y-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-black uppercase text-zinc-500">Opción #{idx + 1}</p>
                          <p className="text-xs sm:text-sm font-black text-white truncate">{opt.name}</p>
                        </div>
                        <button type="button" onClick={() => handleVoteBanOption(opt.id)} className={`px-3.5 py-2 rounded-xl text-xs font-black shrink-0 ${alreadyVoted ? 'bg-rose-500/15 border border-rose-500/35 text-rose-400' : theme.primaryBtn}`}>{alreadyVoted ? 'Quitar voto' : 'Votar'}</button>
                      </div>
                      <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden"><div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: theme.accentHex }} /></div>
                    </div>
                  );
                })}
              </div>
              {isAdmin && (
                <form onSubmit={handleSaveBanPollOptions} className="pt-2 border-t border-white/[0.08] space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[0, 1, 2].map((idx) => (
                      <input key={idx} value={banDraftNames[idx] || ''} onChange={(e) => setBanDraftNames((prev) => { const n = [...prev]; n[idx] = e.target.value; return n; })} placeholder={`Opción ${idx + 1}`} className="px-3 py-2 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
                    ))}
                  </div>
                  <button type="submit" className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/15 text-xs font-black text-white">Guardar 3 Opciones y Reiniciar Votos</button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      {/* MODO JUEZ */}
      {judgeSession && (
        <div className="fixed inset-0 z-50 bg-[#030406]/95 backdrop-blur-md overflow-y-auto p-3 sm:p-5">
          <div className="max-w-xl mx-auto space-y-3">
            <div className={`rounded-2xl border p-4 space-y-2 ${theme.cardBg}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-black uppercase text-zinc-400">{judgeSession.tournamentName} · {judgeSession.roundLabel}</p>
                  <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full border text-[10px] font-black uppercase ${theme.badgeBg}`}>
                    {judgeSession.isTop8 ? `SET ${(judgeSession.sets1 ?? 0) + (judgeSession.sets2 ?? 0) + 1} · BO3 A 5 PTS` : '1 PARTIDA A 5 PTS'}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-[#07080b] border border-white/10 text-[10px] font-black text-amber-400">TURNO #{(judgeSession.deckSlotIndex ?? 0) + 1}/3</span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button type="button" onClick={handleTriggerCoinFlip} className="px-3.5 py-2 rounded-xl bg-[#07080b] border border-white/15 text-xs font-black text-white inline-flex items-center gap-1.5"><Coins className={`w-4 h-4 ${theme.accentText}`} /> Volado</button>
                <button type="button" onClick={() => setJudgeSession(null)} className="px-3.5 py-2 rounded-xl bg-[#07080b] border border-white/15 text-xs font-bold text-zinc-300">Cancelar</button>
              </div>
            </div>

            <div className={`rounded-2xl border p-3.5 space-y-3 ${judgeSession.deckOrderConfirmed ? 'bg-[#0b0d12] border-emerald-500/35' : 'bg-[#0b0d12] border-amber-500/50'}`}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-black text-white">{judgeSession.deckOrderConfirmed ? `Orden listo · Jugando #${(judgeSession.deckSlotIndex ?? 0) + 1}` : 'Acomoda el orden de los 3 Beyblades'}</p>
                {!judgeSession.deckOrderConfirmed && <button type="button" onClick={handleConfirmJudgeDeckOrder} className="px-4 py-2 rounded-xl bg-emerald-500 text-black text-xs font-black">LISTO</button>}
              </div>
              <div className="grid grid-cols-2 gap-2">
                {[{ side: 1, id: judgeSession.p1Id, deck: judgeSession.deck1 || [] }, { side: 2, id: judgeSession.p2Id, deck: judgeSession.deck2 || [] }].map((col) => (
                  <div key={col.side} className="space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-zinc-400 truncate">{playersMap[col.id]?.name}</p>
                    {col.deck.map((bey, idx) => (
                      <div key={idx} className="rounded-xl border border-white/10 bg-[#07080b] px-2 py-1.5 flex items-center justify-between gap-1 text-[10px]">
                        <span className="font-bold truncate">{idx + 1}º {bey.blade}</span>
                        {!judgeSession.deckOrderConfirmed && (
                          <div className="flex flex-col">
                            <button type="button" onClick={() => handleMoveJudgeDeckSlot(col.side, idx, -1)} className="text-zinc-400"><ArrowUp className="w-3 h-3" /></button>
                            <button type="button" onClick={() => handleMoveJudgeDeckSlot(col.side, idx, 1)} className="text-zinc-400"><ArrowDown className="w-3 h-3" /></button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[{ side: 1, id: judgeSession.p1Id, score: judgeSession.score1, sets: judgeSession.sets1, fouls: judgeSession.fouls1, totalF: judgeSession.totalFouls1 }, { side: 2, id: judgeSession.p2Id, score: judgeSession.score2, sets: judgeSession.sets2, fouls: judgeSession.fouls2, totalF: judgeSession.totalFouls2 }].map((pl) => (
                <div key={pl.side} className={`rounded-2xl border p-3 space-y-2.5 ${theme.cardBg}`}>
                  <div>
                    <p className="text-xs font-black text-white truncate">{playersMap[pl.id]?.name || 'Blader'}</p>
                    <p className="text-[10px] font-bold text-zinc-400">F:{pl.fouls}/3 · Acum:{pl.totalF}{judgeSession.isTop8 ? ` · Sets:${pl.sets}/2` : ''}</p>
                  </div>
                  <div className="rounded-xl bg-[#07080b] border border-white/[0.06] py-3 text-center">
                    <p className="text-4xl font-black text-white leading-none">{pl.score}</p>
                    <p className="text-[9px] font-bold text-zinc-500 mt-1">PUNTOS</p>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 text-[11px] font-black text-white">
                    <button type="button" disabled={Boolean(judgeSession.winnerId) || !judgeSession.deckOrderConfirmed} onClick={() => handleJudgePoint(pl.side, 'spin')} className="py-2.5 rounded-xl bg-[#2563EB] disabled:opacity-35">Spin<br />+1</button>
                    <button type="button" disabled={Boolean(judgeSession.winnerId) || !judgeSession.deckOrderConfirmed} onClick={() => handleJudgePoint(pl.side, 'over')} className="py-2.5 rounded-xl bg-[#F59E0B] text-black disabled:opacity-35">Over<br />+2</button>
                    <button type="button" disabled={Boolean(judgeSession.winnerId) || !judgeSession.deckOrderConfirmed} onClick={() => handleJudgePoint(pl.side, 'burst')} className="py-2.5 rounded-xl bg-[#EF4444] disabled:opacity-35">Burst<br />+2</button>
                    <button type="button" disabled={Boolean(judgeSession.winnerId) || !judgeSession.deckOrderConfirmed} onClick={() => handleJudgePoint(pl.side, 'xtreme')} className="py-2.5 rounded-xl bg-[#9333EA] disabled:opacity-35">Xtreme<br />+3</button>
                    <button type="button" disabled={Boolean(judgeSession.winnerId) || !judgeSession.deckOrderConfirmed} onClick={() => handleJudgePoint(pl.side, 'xzero')} className="py-2.5 rounded-xl bg-[#D946EF] disabled:opacity-35">X.Zero<br />+3</button>
                    <button type="button" disabled={Boolean(judgeSession.winnerId) || !judgeSession.deckOrderConfirmed} onClick={() => handleJudgePoint(pl.side, 'auto')} className="py-2.5 rounded-xl bg-zinc-700 disabled:opacity-35">Auto<br />+1</button>
                  </div>
                  <button type="button" disabled={Boolean(judgeSession.winnerId)} onClick={() => handleJudgeFoul(pl.side)} className="w-full py-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-[11px] font-black text-rose-400 disabled:opacity-35">Falta ({pl.fouls}/3)</button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button type="button" disabled={!judgeSession.historyStack.length} onClick={handleUndoLastAction} className="flex-1 py-2.5 rounded-xl bg-[#0b0d12] border border-white/15 text-xs font-black text-zinc-300 inline-flex items-center justify-center gap-1.5 disabled:opacity-35"><RotateCcw className="w-3.5 h-3.5" /> Deshacer</button>
              {judgeSession.winnerId ? (
                <button type="button" onClick={handleCommitMatch} className={`flex-1 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}>Guardar Resultado</button>
              ) : (
                <button type="button" onClick={() => handleManualClose(judgeSession.score1 >= judgeSession.score2 ? judgeSession.p1Id : judgeSession.p2Id)} className="flex-1 py-2.5 rounded-xl bg-[#0b0d12] border border-white/15 text-xs font-black text-amber-400">Cerrar Partida</button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL RANGOS (ADMIN) */}
      {roleManagerOpen && isAdmin && (
        <div className="fixed inset-0 z-[65] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-3xl border p-5 space-y-4 ${theme.cardBg}`}>
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black uppercase text-white flex items-center gap-2"><Shield className={`w-5 h-5 ${theme.accentText}`} /> Rangos de la Liga</h3>
              <button type="button" onClick={() => setRoleManagerOpen(false)} className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[11px] font-bold text-zinc-400">Cerrar</button>
            </div>
            <form onSubmit={handleAssignUserRole} className="space-y-2.5">
              <div className="grid grid-cols-3 gap-2">
                <input type="email" value={roleEmailInput} onChange={(e) => setRoleEmailInput(e.target.value)} placeholder="correo@gmail.com" className="col-span-2 px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
                <select value={roleDraftValue} onChange={(e) => setRoleDraftValue(e.target.value)} className="px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-bold text-white">
                  <option value="juez">Juez</option>
                  <option value="admin">Admin</option>
                  <option value="blader">Blader</option>
                </select>
              </div>
              <button type="submit" className={`w-full py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}>Asignar Rango</button>
            </form>
            <div className="space-y-2 pt-2 border-t border-white/[0.08]">
              <h4 className="text-[11px] font-black uppercase text-white">Jueces Activos</h4>
              {Object.entries(roleDirectory).filter(([, r]) => String(r).toLowerCase() === 'juez').map(([email]) => (
                <div key={email} className="flex items-center justify-between rounded-xl bg-[#07080b] border border-emerald-500/30 px-3 py-2">
                  <span className="text-xs font-bold text-white truncate">{email}</span>
                  <button type="button" onClick={() => handleRemoveUserRole(email)} className="p-1.5 rounded-lg bg-rose-500/15 text-rose-400"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MODAL CAMPEÓN */}
      {championModalOpen && (
        <div className="fixed inset-0 z-[65] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleSaveChampion} className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 ${theme.cardBg}`}>
            <h3 className="text-sm font-black uppercase text-white flex items-center gap-2"><Crown className="w-5 h-5 text-amber-400" /> Campeón del Torneo</h3>
            <button type="button" onClick={() => dashboardHeroInputRef.current?.click()} className="w-full py-3 rounded-xl bg-[#07080b] border border-white/15 text-xs font-black text-white inline-flex items-center justify-center gap-2"><Upload className={`w-4 h-4 ${theme.accentText}`} /> {draftChampionImage ? 'Cambiar foto' : 'Subir foto de ganadores'}</button>
            {draftChampionImage && <img src={draftChampionImage} alt="Preview" className="w-full h-32 object-cover rounded-xl border border-white/10" />}
            <input value={draftChampionName} onChange={(e) => setDraftChampionName(e.target.value)} placeholder="Ej. EL MEME" className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white" />
            <div className="flex gap-2">
              <button type="button" onClick={() => setChampionModalOpen(false)} className="flex-1 py-2.5 rounded-xl bg-[#07080b] border border-white/15 text-xs font-bold text-zinc-300">Cancelar</button>
              <button type="submit" className={`flex-1 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}>Guardar Campeón</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL VOLADO */}
      {coinFlipState && (
        <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-xs rounded-3xl border p-6 text-center space-y-5 ${theme.cardBg}`}>
            <h3 className="text-sm font-black tracking-widest uppercase text-white">VOLADO · BEYBLADE X</h3>
            <div className="flex justify-center py-2"><div className={coinFlipState.spinning ? 'animate-spin' : ''}><BeybladeXCoinSvg accentHex={coinFlipState.result === 'SELLO' ? theme.accentHex : '#FFFFFF'} /></div></div>
            <p className="text-lg font-black text-white">{coinFlipState.spinning ? 'Lanzando...' : `¡${coinFlipState.result}!`}</p>
            <div className="space-y-2">
              <button type="button" disabled={coinFlipState.spinning} onClick={handleTriggerCoinFlip} className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/15 text-xs font-black text-white uppercase">LANZAR DE NUEVO</button>
              <button type="button" onClick={() => setCoinFlipState(null)} className={`w-full py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}>Volver a la partida</button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL OPCIONES RANKING (PULSACIÓN LARGA 2s) */}
      {rankingActionModal && (
        <div className="fixed inset-0 z-[75] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-xs rounded-3xl border p-5 space-y-3 ${theme.cardBg}`}>
            <div className="text-center space-y-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-zinc-400">
                {rankingActionModal.type === 'blader' ? 'Opciones de Blader' : 'Opciones de Beyblade'}
              </p>
              <h3 className="text-base font-black text-white truncate">
                {rankingActionModal.type === 'blader' ? rankingActionModal.name : rankingActionModal.beyLabel}
              </h3>
              {rankingActionModal.type === 'bey' && (
                <p className="text-[11px] text-zinc-400">{rankingActionModal.name}</p>
              )}
            </div>
            <div className="space-y-2 pt-1">
              {rankingActionModal.type === 'bey' && (
                <button
                  type="button"
                  onClick={() => handleResetSingleBeyRanking(rankingActionModal.playerId, rankingActionModal.beyLabel)}
                  className="w-full py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs font-black text-rose-400 inline-flex items-center justify-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Borrar historial de este Beyblade
                </button>
              )}
              <button
                type="button"
                onClick={() => handleResetBladerRanking(rankingActionModal.playerId)}
                className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-xs font-black text-white inline-flex items-center justify-center gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Borrar historial completo de ranking
              </button>
              {rankingActionModal.type === 'blader' && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBladerId(rankingActionModal.playerId);
                    setActiveTab('bladers');
                    setRankingActionModal(null);
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/15 text-xs font-bold text-white"
                >
                  Ver Perfil del Blader
                </button>
              )}
              <button
                type="button"
                onClick={() => setRankingActionModal(null)}
                className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-bold text-zinc-400"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BARRA DE NAVEGACIÓN INFERIOR */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#07080c]/95 backdrop-blur-md border-t border-white/[0.08] grid grid-cols-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button key={item.id} type="button" onClick={() => setActiveTab(item.id)} className={`relative py-2.5 flex flex-col items-center justify-center gap-1 text-[9px] font-black transition ${active ? theme.navActiveText : 'text-zinc-500'}`}>
              {active && <span className="absolute top-0 left-2 right-2 h-0.5 rounded-full" style={{ backgroundColor: theme.accentHex, boxShadow: `0 0 8px ${theme.accentHex}` }} />}
              <Icon className="w-4 h-4" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
