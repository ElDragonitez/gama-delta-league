import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Trophy,
  Swords,
  Users,
  BarChart3,
  History,
  Plus,
  Play,
  RotateCcw,
  Lock,
  Unlock,
  Clock,
  ArrowRight,
  Crown,
  Gift,
  Sparkles,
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
import { getFirestore, doc, getDoc, setDoc, onSnapshot, updateDoc } from 'firebase/firestore';

// ========================================================================
// CONFIGURACIÓN DE FIREBASE (GAMA DELTA LEAGUE)
// ========================================================================
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDvyexQuvabyOWXixQp37VHG2AGfrc-O7A",
  authDomain: "gama-delta-league.firebaseapp.com",
  projectId: "gama-delta-league",
  storageBucket: "gama-delta-league.firebasestorage.app",
  messagingSenderId: "996544356681",
  appId: "1:996544356681:web:b33e68629ce7cf503d7a98",
  measurementId: "G-KDSNHBRX56",
};

// Reemplaza por tu correo de Google para ser admin automático al entrar
const INITIAL_ADMIN_EMAILS = ['santosortiz.oaao@gmail.com'].filter(Boolean);

let firebaseApp = null;
let auth = null;
let db = null;
try {
  firebaseApp = getApps().length ? getApps()[0] : initializeApp(FIREBASE_CONFIG);
  auth = getAuth(firebaseApp);
  db = getFirestore(firebaseApp);
} catch {
  // En entornos sin SDK de Firebase sigue funcionando en modo local
}

// ========================================================================
// CONSTANTES GLOBALES & ALMACENAMIENTO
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

const RATCHET_OPTIONS = [
  '1-60', '1-70', '1-80', '2-60', '3-60', '3-70', '4-60', '5-60', '5-70', '7-60', '9-60', '9-70',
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

// Comprime imágenes antes de subirlas a Firestore para evitar el límite de 1MB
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
// 20 BLADERS OFICIALES DEMO (12/10/2026)
// ========================================================================
function createOfficialBladers() {
  const rows = [
    { id: 'b01', name: 'EL MEME', combo: 'Combo por definir', lp: 0, elo: 1320, wins: 28, losses: 19, pf: 366, pc: 290, fouls: 3, spin: 177, over: 44, burst: 7, xtreme: 28, xzero: 1, auto: 0 },
    { id: 'b02', name: 'VANTLER', combo: 'Combo por definir', lp: 0, elo: 1307, wins: 29, losses: 15, pf: 326, pc: 240, fouls: 0, spin: 109, over: 47, burst: 15, xtreme: 26, xzero: 5, auto: 0 },
    { id: 'b03', name: 'FLACO', combo: 'Combo por definir', lp: 0, elo: 1295, wins: 16, losses: 9, pf: 232, pc: 185, fouls: 0, spin: 87, over: 27, burst: 14, xtreme: 21, xzero: 0, auto: 0 },
    { id: 'b04', name: 'BESERKER', combo: 'Combo por definir', lp: 0, elo: 1282, wins: 24, losses: 10, pf: 294, pc: 210, fouls: 0, spin: 100, over: 54, burst: 16, xtreme: 18, xzero: 0, auto: 0 },
    { id: 'b05', name: 'ELDRAGONITEZ', combo: 'Combo por definir', lp: 0, elo: 1270, wins: 21, losses: 15, pf: 227, pc: 198, fouls: 0, spin: 43, over: 39, burst: 11, xtreme: 24, xzero: 4, auto: 0 },
    { id: 'b06', name: 'BRANDON HEATO', combo: 'Combo por definir', lp: 0, elo: 1257, wins: 18, losses: 11, pf: 180, pc: 160, fouls: 2, spin: 50, over: 24, burst: 7, xtreme: 12, xzero: 0, auto: 2 },
    { id: 'b07', name: 'ALAKRAN', combo: 'Combo por definir', lp: 0, elo: 1249, wins: 18, losses: 12, pf: 210, pc: 190, fouls: 1, spin: 64, over: 30, burst: 9, xtreme: 15, xzero: 1, auto: 1 },
    { id: 'b08', name: 'CHARLY', combo: 'Combo por definir', lp: 0, elo: 1242, wins: 17, losses: 12, pf: 198, pc: 175, fouls: 2, spin: 58, over: 28, burst: 8, xtreme: 14, xzero: 1, auto: 2 },
    { id: 'b09', name: 'JOSHUA', combo: 'Combo por definir', lp: 0, elo: 1236, wins: 16, losses: 11, pf: 188, pc: 168, fouls: 1, spin: 52, over: 26, burst: 7, xtreme: 13, xzero: 1, auto: 1 },
    { id: 'b10', name: 'CHEN', combo: 'Combo por definir', lp: 0, elo: 1228, wins: 14, losses: 11, pf: 162, pc: 150, fouls: 1, spin: 48, over: 22, burst: 6, xtreme: 11, xzero: 1, auto: 1 },
    { id: 'b11', name: 'DANI', combo: 'Combo por definir', lp: 0, elo: 1218, wins: 12, losses: 11, pf: 144, pc: 142, fouls: 1, spin: 42, over: 19, burst: 5, xtreme: 10, xzero: 1, auto: 1 },
    { id: 'b12', name: 'YOSH', combo: 'Combo por definir', lp: 0, elo: 1204, wins: 11, losses: 10, pf: 136, pc: 138, fouls: 0, spin: 39, over: 18, burst: 6, xtreme: 9, xzero: 0, auto: 2 },
    { id: 'b13', name: 'JARED', combo: 'Combo por definir', lp: 0, elo: 1190, wins: 10, losses: 10, pf: 128, pc: 132, fouls: 2, spin: 36, over: 16, burst: 5, xtreme: 8, xzero: 1, auto: 1 },
    { id: 'b14', name: 'KEVIN', combo: 'Combo por definir', lp: 0, elo: 1175, wins: 9, losses: 10, pf: 114, pc: 125, fouls: 1, spin: 32, over: 14, burst: 4, xtreme: 7, xzero: 0, auto: 2 },
    { id: 'b15', name: 'TICHINA', combo: 'Combo por definir', lp: 0, elo: 1160, wins: 9, losses: 12, pf: 108, pc: 130, fouls: 0, spin: 31, over: 13, burst: 4, xtreme: 6, xzero: 1, auto: 1 },
    { id: 'b16', name: 'DON BETO', combo: 'Combo por definir', lp: 0, elo: 1145, wins: 8, losses: 11, pf: 98, pc: 122, fouls: 2, spin: 28, over: 12, burst: 3, xtreme: 6, xzero: 0, auto: 1 },
    { id: 'b17', name: 'INGEX', combo: 'Combo por definir', lp: 0, elo: 1128, wins: 7, losses: 11, pf: 88, pc: 118, fouls: 1, spin: 24, over: 10, burst: 3, xtreme: 5, xzero: 0, auto: 1 },
    { id: 'b18', name: 'GERAUWU', combo: 'Combo por definir', lp: 0, elo: 1105, wins: 5, losses: 7, pf: 60, pc: 78, fouls: 0, spin: 16, over: 9, burst: 3, xtreme: 1, xzero: 0, auto: 1 },
    { id: 'b19', name: 'DAVID', combo: 'Combo por definir', lp: 0, elo: 1093, wins: 4, losses: 7, pf: 51, pc: 72, fouls: 0, spin: 14, over: 7, burst: 2, xtreme: 2, xzero: 0, auto: 1 },
    { id: 'b20', name: 'ITURBIDE', combo: 'Combo por definir', lp: 0, elo: 1080, wins: 5, losses: 7, pf: 44, pc: 68, fouls: 0, spin: 12, over: 6, burst: 1, xtreme: 2, xzero: 0, auto: 1 },
  ];
  return rows.map((r) => ({
    ...r,
    avatarUrl: '',
    joinedAt: '12/10/2026',
    deck: DEFAULT_DECK(),
  }));
}

// ========================================================================
// UTILIDADES DE ELO, ESTILO DE JUEGO Y GRUPOS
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

  // Over Finish: 30% Ataque / 35% Defensa / 35% Balance | Burst: 2.0 | Xtreme: 2.5 | Xtreme Zero: 3.0 (solo en gráfica)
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

function generateRoundRobinMatches(playerIds, groupLabel, tournamentId, stage = 'group') {
  const list = [...playerIds];
  if (list.length < 2) return [];
  if (list.length % 2 !== 0) {
    list.push('__BYE__');
  }

  const n = list.length;
  const rounds = n - 1;
  const matches = [];
  let idx = 1;

  // Algoritmo de rotación (Circle Method) para repartir partidas en rondas sin repetir jugador seguido
  for (let r = 0; r < rounds; r++) {
    const roundPairs = [];
    for (let i = 0; i < n / 2; i++) {
      const p1 = list[i];
      const p2 = list[n - 1 - i];
      if (p1 !== '__BYE__' && p2 !== '__BYE__') {
        roundPairs.push([p1, p2]);
      }
    }

    // Mezclar aleatoriamente el orden de las partidas dentro de cada ronda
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

    // Rotar todos excepto el primer elemento fijo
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
      // ignore audio errors
    }
  };

  const playBeastRoar = (beastColor, durationSec = 10) => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const dur = Math.max(1, durationSec);
      const osc = ac.createOscillator();
      const mod = ac.createOscillator();
      const modGain = ac.createGain();
      const gain = ac.createGain();

      if (beastColor === '#FF2D46') {
        // Fénix (agudo y sostenido con vibrato continuo)
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(620, now);
        osc.frequency.linearRampToValueAtTime(1180, now + dur * 0.2);
        osc.frequency.linearRampToValueAtTime(920, now + dur * 0.6);
        osc.frequency.linearRampToValueAtTime(760, now + dur);
        mod.frequency.setValueAtTime(18, now);
        modGain.gain.setValueAtTime(55, now);
      } else if (beastColor === '#00F5FF') {
        // Dragón (rugido grave resonante sostenido)
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(190, now);
        osc.frequency.linearRampToValueAtTime(110, now + dur * 0.35);
        osc.frequency.linearRampToValueAtTime(84, now + dur);
        mod.frequency.setValueAtTime(12, now);
        modGain.gain.setValueAtTime(34, now);
      } else if (beastColor === '#FFE600') {
        // Tigre (gruñido rápido agresivo sostenido)
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.linearRampToValueAtTime(195, now + dur * 0.45);
        osc.frequency.linearRampToValueAtTime(135, now + dur);
        mod.frequency.setValueAtTime(28, now);
        modGain.gain.setValueAtTime(48, now);
      } else {
        // Dinosaurio (verde: bramido muy profundo sostenido)
        osc.type = 'square';
        osc.frequency.setValueAtTime(118, now);
        osc.frequency.linearRampToValueAtTime(64, now + dur * 0.5);
        osc.frequency.linearRampToValueAtTime(48, now + dur);
        mod.frequency.setValueAtTime(9, now);
        modGain.gain.setValueAtTime(22, now);
      }

      mod.connect(modGain);
      modGain.connect(osc.frequency);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.11, now + 0.15);
      gain.gain.setValueAtTime(0.09, now + Math.max(0.2, dur - 0.6));
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      mod.start(now);
      osc.stop(now + dur + 0.05);
      mod.stop(now + dur + 0.05);
    } catch {
      // ignore audio errors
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
      // ignore audio errors
    }
  };

  const playVictory = () => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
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
      // ignore audio errors
    }
  };

  const playPirateArrg = () => {
    try {
      const ac = ensureCtx();
      if (!ac) return;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const growl = ac.createOscillator();
      const growlGain = ac.createGain();
      const filter = ac.createBiquadFilter();
      const gain = ac.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(145, now);
      osc.frequency.exponentialRampToValueAtTime(86, now + 0.42);

      growl.type = 'triangle';
      growl.frequency.setValueAtTime(28, now);
      growlGain.gain.setValueAtTime(32, now);
      growl.connect(growlGain);
      growlGain.connect(osc.frequency);

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(620, now);
      filter.Q.setValueAtTime(2.6, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.13, now + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      growl.start(now);
      osc.stop(now + 0.48);
      growl.stop(now + 0.48);
    } catch {
      // ignore audio errors
    }
  };

  return { playImpact, playKnockout, playVictory, playPirateArrg, playBeastRoar };
}

// ========================================================================
// COMPONENTES SVG: LOGO BEYBLADE X, EMBLEMA GDL, DONUT, MONEDA VOLADO, DECK
// ========================================================================
function BeybladeXLogo({ className = 'h-8 sm:h-10' }) {
  return (
    <svg
      viewBox="0 0 530 74"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="BEYBLADE X"
    >
      {/* Palabra BEYBLADE un poco más pequeña y centrada verticalmente */}
      <g transform="translate(36, 7) scale(0.84)" fill="#FFFFFF">
        <path d="M6 16h34c9.5 0 15 3.6 15 9.2 0 4.1-2.8 6.8-7 7.6 5.2.9 8.5 3.8 8.5 8.4 0 6.3-5.8 10.3-15.8 10.3H6V16zm11.5 7.5v5.8H37c4.2 0 6.8-1 6.8-2.9 0-1.9-2.6-2.9-6.8-2.9H17.5zm0 13.1v7.4h21c4.5 0 7.2-1.2 7.2-3.7s-2.7-3.7-7.2-3.7h-21z" />
        <path d="M66 16h44v7.6H77.5v5.8H105v7.2H77.5v7.3H111v7.6H66V16z" />
        <path d="M118 16h13.8l14.7 15.6L161.2 16H175l-22.5 23.2v12.3h-12V39.2L118 16z" />
        <path d="M183 16h34c9.5 0 15 3.6 15 9.2 0 4.1-2.8 6.8-7 7.6 5.2.9 8.5 3.8 8.5 8.4 0 6.3-5.8 10.3-15.8 10.3h-34.7V16zm11.5 7.5v5.8H214c4.2 0 6.8-1 6.8-2.9 0-1.9-2.6-2.9-6.8-2.9h-19.5zm0 13.1v7.4h21c4.5 0 7.2-1.2 7.2-3.7s-2.7-3.7-7.2-3.7h-21z" />
        <path d="M243 16h11.5v27.9h29.5v7.6h-41V16z" />
        {/* Letra A corregida: barra horizontal en la base, unida solo a la pierna derecha */}
        <path d="M312 16h13l24 35.5h-36l5-7.4h16.5l-13.5-20.1-19.5 27.5H287L312 16z" />
        <path d="M358 16h28c14.8 0 24.5 6.8 24.5 17.75S400.8 51.5 386 51.5h-28V16zm11.5 7.8v19.9h15.2c8.6 0 14-3.6 14-9.95s-5.4-9.95-14-9.95h-15.2z" />
        <path d="M419 16h44v7.6h-32.5v5.8H458v7.2h-27.5v7.3H464v7.6h-45V16z" />
      </g>

      <text
        x="426"
        y="64"
        textAnchor="end"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="700"
        letterSpacing="2.4"
        fontStyle="italic"
        opacity="0.94"
      >
        ベイブレードエックス
      </text>

      {/* X con el mismo tamaño, ligeramente más cerca */}
      <g transform="translate(470, 14)">
        <polygon
          points="-38,0 -17,0 2,16 21,0 42,0 16,22 42,44 21,44 2,28 -17,44 -38,44 -12,22"
          fill="#030406"
          stroke="#FFFFFF"
          strokeWidth="3.8"
          strokeLinejoin="miter"
        />
      </g>
    </svg>
  );
}

function GDLEmblem({ logoUrl, theme, size = 'md', onClick }) {
  const sizeCls =
    size === 'lg'
      ? 'w-24 h-24'
      : size === 'sm'
      ? 'w-9 h-9'
      : 'w-12 h-12';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative rounded-full flex items-center justify-center shrink-0 overflow-hidden transition hover:scale-105 ${sizeCls}`}
      style={{
        background: '#04070b',
        boxShadow: `0 0 22px ${theme.accentGlow}`,
      }}
      title="Gama Delta League"
    >
      {logoUrl ? (
        <img src={logoUrl} alt="GDL" className="w-full h-full object-cover" />
      ) : (
        <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          {/* Anillo exterior */}
          <circle cx="50" cy="50" r="46" fill="#04070b" stroke={theme.accentHex} strokeWidth="2" />
          {/* Segundo anillo interior */}
          <circle cx="50" cy="50" r="39" fill="none" stroke={theme.accentHex} strokeWidth="2" strokeOpacity="0.95" />
          {/* Escudo interior */}
          <path
            d="M50 18 L73 27 L73 53 C73 68 62 78 50 83 C38 78 27 68 27 53 L27 27 Z"
            fill="#070c12"
            stroke={theme.accentHex}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <text
            x="50"
            y="50"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="16"
            fontWeight="900"
            letterSpacing="1"
          >
            GDL
          </text>
          <text
            x="50"
            y="62"
            textAnchor="middle"
            fill={theme.accentHex}
            fontSize="7"
            fontWeight="800"
            letterSpacing="1.6"
          >
            LEAGUE
          </text>
        </svg>
      )}
    </button>
  );
}

// Logos SVG oficiales de las 4 categorías de Beyblade (Ataque, Defensa, Resistencia, Balance)
function BeybladeTypeLogo({ type, className = 'w-5 h-5', color = 'currentColor' }) {
  const t = (type || '').toLowerCase();

  if (t.includes('ataque') || t.includes('attack')) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="16" fill={color} />
        <g fill={color}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M50 26 C64 26 76 18 82 6 C72 22 66 32 58 36 Z"
              transform={`rotate(${deg} 50 50)`}
            />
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
            <path
              key={deg}
              d="M50 10 L78 24 L74 42 L50 28 L34 36 L26 24 Z"
              transform={`rotate(${deg} 50 50)`}
            />
          ))}
        </g>
        <path
          d="M50 12 L84 26 C84 56 71 76 50 90 C29 76 16 56 16 26 Z"
          stroke={color}
          strokeWidth="6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (t.includes('resistencia') || t.includes('stamina')) {
    return (
      <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="15" fill={color} />
        <circle cx="50" cy="50" r="26" stroke={color} strokeWidth="5" strokeOpacity="0.95" />
        <path
          d="M50 16 A34 34 0 0 1 84 50 M84 50 A34 34 0 0 1 50 84 M50 84 A34 34 0 0 1 16 50 M16 50 A34 34 0 0 1 50 16"
          stroke={color}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="36 16"
        />
        <path
          d="M50 10 A40 40 0 0 1 88 38 M90 52 A40 40 0 0 1 60 88 M46 90 A40 40 0 0 1 12 62 M10 48 A40 40 0 0 1 40 12"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeOpacity="0.75"
        />
      </svg>
    );
  }

  // Balance (núcleo rojo con 3 nodos)
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="14" fill={color} />
      <circle cx="50" cy="50" r="28" stroke={color} strokeWidth="4.5" strokeDasharray="30 28" />
      <circle cx="50" cy="18" r="9.5" fill={color} />
      <circle cx="22" cy="66" r="9.5" fill={color} />
      <circle cx="78" cy="66" r="9.5" fill={color} />
      <line x1="50" y1="24" x2="50" y2="38" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <line x1="28" y1="62" x2="39" y2="56" stroke={color} strokeWidth="5" strokeLinecap="round" />
      <line x1="72" y1="62" x2="61" y2="56" stroke={color} strokeWidth="5" strokeLinecap="round" />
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
      <circle
        cx="70"
        cy="70"
        r="64"
        fill="url(#bxCoinGrad)"
        stroke={accentHex || '#FFFFFF'}
        strokeWidth="5"
      />
      <circle
        cx="70"
        cy="70"
        r="55"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
        strokeDasharray="6 4"
      />
      <g transform="translate(38, 39)">
        <polygon
          points="0,0 19,0 32,20 45,0 64,0 41,31 64,62 45,62 32,42 19,62 0,62 23,31"
          fill="#07080b"
          stroke={accentHex || '#FFFFFF'}
          strokeWidth="4.5"
          strokeLinejoin="miter"
        />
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
                <circle
                  key={entry.label}
                  cx="58"
                  cy="58"
                  r={r}
                  fill="none"
                  stroke={entry.color}
                  strokeWidth="14"
                  strokeDasharray={`${len} ${circ}`}
                  strokeDashoffset={-currentOffset}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[9px] font-bold uppercase text-zinc-400">ESTILO</span>
            <span className="text-xs font-black text-white">{dominant.label}</span>
            <span className="text-xs font-black" style={{ color: dominant.color }}>
              {dominant.pct}%
            </span>
          </div>
        </div>
        <p className="text-[10px] text-zinc-400 text-center mt-2 leading-relaxed max-w-sm">
          Over Finish (30% Ataque / 35% Defensa / 35% Balance), Burst (2.0) + Xtreme (2.5) + Xtreme Zero (3 pts) en Ataque, Spin en Resistencia, y equilibrio general en Balance.
        </p>
      </div>

      <div className="space-y-2.5">
        {entries.map((entry) => (
          <div key={entry.label} className="space-y-1">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-zinc-300">{entry.label}</span>
              <span style={{ color: entry.color }}>{entry.pct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${entry.pct}%`, backgroundColor: entry.color }}
              />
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
      {/* BLADE: Silueta basada en Phoenix Wing (19900.webp) */}
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Anillo exterior con alas curvadas */}
          <path
            d="M32 6 C38 6 43 9 47 13 L50 11 C53 16 56 22 57 29 L55 31 C56 38 53 45 48 50 L49 52 C44 56 38 58 32 58 C24 58 17 54 12 48 L9 46 C7 40 6 34 7 28 L5 26 C7 18 13 11 21 8 L24 10 C27 7 29 6 32 6 Z"
            fill={blade.color}
            fillOpacity="0.18"
            stroke={blade.color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* 3 puntas / gemas características de Phoenix Wing */}
          {[0, 120, 240].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 32 32)`}>
              <path
                d="M32 5 L37 15 L32 23 L27 15 Z"
                fill={blade.color}
                fillOpacity="0.4"
                stroke={blade.color}
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </g>
          ))}
          {/* Anillo dorado/interno */}
          <circle cx="32" cy="32" r="14" fill="#090b0f" stroke={blade.color} strokeWidth="1.8" strokeOpacity="0.85" />
          {/* Gear Chip central */}
          <circle cx="32" cy="32" r="8" fill={blade.color} fillOpacity="0.3" stroke="#e4e4e7" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="3" fill="#e4e4e7" />
        </svg>
        <span className="text-[9px] font-black text-zinc-400 uppercase">BLADE</span>
      </div>

      {/* RATCHET: Silueta con 3 pestañas exteriores y muescas internas (19899.jpg) */}
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Cuerpo exterior con 3 salientes */}
          <path
            d="M32 7 L38 11 C46 13 52 19 54 27 L57 38 L52 44 C48 51 41 55 32 55 C23 55 16 51 12 44 L7 38 L10 27 C12 19 18 13 26 11 Z"
            fill="#18181b"
            stroke="#a1a1aa"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          {/* 3 pestañas de bloqueo (tri-lobe) */}
          {[0, 120, 240].map((deg) => (
            <path
              key={deg}
              d="M27 10 L32 6 L37 10 Z"
              fill="#a1a1aa"
              fillOpacity="0.35"
              transform={`rotate(${deg} 32 32)`}
            />
          ))}
          {/* Anillo medio */}
          <circle cx="32" cy="32" r="15" fill="none" stroke="#e4e4e7" strokeWidth="1.6" strokeOpacity="0.8" />
          {/* Engranajes internos laterales */}
          <path
            d="M20 26 A13 13 0 0 0 20 38 M44 26 A13 13 0 0 1 44 38"
            stroke="#e4e4e7"
            strokeWidth="3.5"
            strokeDasharray="2.5 2"
          />
          {/* Hueco central */}
          <circle cx="32" cy="32" r="7" fill="#090b0f" stroke="#a1a1aa" strokeWidth="1.6" />
        </svg>
        <span className="text-[9px] font-black text-zinc-400 uppercase">RATCHET · {ratchetName}</span>
      </div>

      {/* BIT: Silueta lateral con piñón dentado, disco y punta escalonada (19898.webp) */}
      <div className="flex flex-col items-center gap-1">
        <svg viewBox="0 0 64 64" className="w-12 h-12" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Eje superior */}
          <rect
            x="25"
            y="8"
            width="14"
            height="11"
            rx="2"
            fill={bit.color}
            fillOpacity="0.35"
            stroke={bit.color}
            strokeWidth="1.8"
          />
          {/* Piñón dentado (Xtreme Gear) */}
          <path
            d="M22 19 H42 V27 H22 Z"
            fill={bit.color}
            fillOpacity="0.55"
            stroke={bit.color}
            strokeWidth="1.6"
          />
          <line x1="26" y1="19" x2="26" y2="27" stroke="#090b0f" strokeWidth="1.4" />
          <line x1="32" y1="19" x2="32" y2="27" stroke="#090b0f" strokeWidth="1.4" />
          <line x1="38" y1="19" x2="38" y2="27" stroke="#090b0f" strokeWidth="1.4" />
          {/* Disco ancho / base */}
          <rect
            x="14"
            y="27"
            width="36"
            height="6"
            rx="3"
            fill={bit.color}
            fillOpacity="0.4"
            stroke={bit.color}
            strokeWidth="1.8"
          />
          {/* Cuello / cuerpo cilíndrico */}
          <path
            d="M22 33 H42 V44 C42 46 40 47 38 47 H26 C24 47 22 46 22 44 Z"
            fill={bit.color}
            fillOpacity="0.28"
            stroke={bit.color}
            strokeWidth="1.8"
          />
          {/* Punta inferior escalonada */}
          <path
            d="M24 47 H40 V54 C40 55.5 38.5 56 36 56 H28 C25.5 56 24 55.5 24 54 Z"
            fill={bit.color}
            fillOpacity="0.6"
            stroke={bit.color}
            strokeWidth="1.8"
          />
        </svg>
        <span className="text-[9px] font-black uppercase" style={{ color: bit.color }}>
          BIT · {bitName}
        </span>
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
  const [userRole, setUserRole] = useState('blader'); // 'admin' | 'juez' | 'blader'
  const [players, setPlayers] = useState([]);
  const [tournaments, setTournaments] = useState([]);
  const [history, setHistory] = useState([]);

  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState(null);

  // Bladers
  const [bladerSearch, setBladerSearch] = useState('');
  const [newEntityType, setNewEntityType] = useState('blader'); // 'blader' | 'team'
  const [newBladerName, setNewBladerName] = useState('');
  const [newBladerCombo, setNewBladerCombo] = useState('');
  const [newBladerPower, setNewBladerPower] = useState('');
  const [newBladerPhoto, setNewBladerPhoto] = useState('');
  const [selectedBladerId, setSelectedBladerId] = useState(null);
  const [editPowerVal, setEditPowerVal] = useState('');

  // Ranking
  const [sortConfig, setSortConfig] = useState({ key: 'elo', dir: 'desc' });
  const [rankingView, setRankingView] = useState('bladers'); // 'bladers' | 'beyblades'
  const [beySortConfig, setBeySortConfig] = useState({ key: 'totalPts', dir: 'desc' });

  // Torneos
  const [tournamentName, setTournamentName] = useState('Copa Gama Delta');
  const [tournamentFormat, setTournamentFormat] = useState('two-stage');
  const [tournamentSelectedIds, setTournamentSelectedIds] = useState([]);
  const [selectedTournamentId, setSelectedTournamentId] = useState(null);
  const [tournamentStageTab, setTournamentStageTab] = useState('A');

  // Modo Juez
  const [judgeSession, setJudgeSession] = useState(null);
  const [coinFlipState, setCoinFlipState] = useState(null);

  // Historial & H2H
  const [h2hP1, setH2hP1] = useState('');
  const [h2hP2, setH2hP2] = useState('');

  // Gestión de roles (Admin puede promover a Juez o regresar a Blader)
  const [roleManagerOpen, setRoleManagerOpen] = useState(false);
  const [roleEmailInput, setRoleEmailInput] = useState('');
  const [roleDraftValue, setRoleDraftValue] = useState('juez');
  const [roleDirectory, setRoleDirectory] = useState({});

  // Calendario (Jueves y Domingo · 8 fechas por mes)
  const [calendarEvents, setCalendarEvents] = useState({});
  const [calendarMonth, setCalendarMonth] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selectedCalDate, setSelectedCalDate] = useState('');
  const [calEventTime, setCalEventTime] = useState('17:00');
  const [calEventDesc, setCalEventDesc] = useState('');

  // Baneos (Foto de 3 Beyblades baneados + Votación de 3 opciones, 1 voto máx por opción)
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

  // Sorteos (Batalla Campal / Carrera Vertical con Scroll)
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
  const [raffleMode, setRaffleMode] = useState('battle'); // 'battle' | 'race'
  const [raffleFullscreen, setRaffleFullscreen] = useState(false);
  const [raffleFinalDuel, setRaffleFinalDuel] = useState(null);
  const raffleMutedRef = useRef(false);
  const raffleAudioRef = useRef(null);
  const raffleCanvasRef = useRef(null);
  const raceCanvasRef = useRef(null);
  const raceSimRef = useRef({
    racers: [],
    obstacles: [],
    meteors: [],
    boss: null,
    bullets: [],
    sparks: [],
    floatingTexts: [],
    rafId: null,
    lastTime: 0,
    elapsed: 0,
    paused: false,
    nextMeteorWave: 5,
    cameraY: 0,
    finishY: 3800,
    musicTimer: null,
  });
  const raffleSimRef = useRef({
    tops: [],
    sparks: [],
    shockwaves: [],
    floatingTexts: [],
    shake: 0,
    rafId: null,
    lastTime: 0,
    elapsed: 0,
    paused: false,
  });

  const theme = THEMES[themeId] || THEMES.red;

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
        if (parsed.calendarEvents && typeof parsed.calendarEvents === 'object') {
          setCalendarEvents(parsed.calendarEvents);
        }
        if (parsed.roleDirectory && typeof parsed.roleDirectory === 'object') {
          setRoleDirectory(parsed.roleDirectory);
        }
      }
    } catch {
      // use defaults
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
      // ignore quota errors
    }
  }, [themeId, leagueLogo, dashboardHeroImage, championName, players, tournaments, history, calendarEvents, roleDirectory]);

  // ========================================================================
  // SINCRONIZACIÓN EN VIVO CON FIRESTORE (TODOS VEN LO MISMO)
  // ========================================================================
  useEffect(() => {
    if (!db) return undefined;
    const stateRef = doc(db, 'league_state', 'main');
    const unsubState = onSnapshot(
      stateRef,
      (snap) => {
        hasLoadedFromCloudRef.current = true;
        if (!snap.exists()) return;
        const data = snap.data();
        isRemoteSyncRef.current = true;
        if (Array.isArray(data.players)) setPlayers(data.players);
        if (Array.isArray(data.tournaments)) setTournaments(data.tournaments);
        if (Array.isArray(data.history)) setHistory(data.history);
        if (typeof data.championName === 'string') setChampionName(data.championName);
        if (data.calendarEvents && typeof data.calendarEvents === 'object') {
          setCalendarEvents(data.calendarEvents);
        }
        if (data.roleDirectory && typeof data.roleDirectory === 'object') {
          setRoleDirectory(data.roleDirectory);
        }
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

    const champRef = doc(db, 'league_media', 'champion_photo');
    const unsubChamp = onSnapshot(
      champRef,
      (snap) => {
        if (snap.exists() && snap.data()?.dataUrl) setDashboardHeroImage(snap.data().dataUrl);
      },
      () => {}
    );

    const banRef = doc(db, 'league_media', 'banned_photo');
    const unsubBan = onSnapshot(
      banRef,
      (snap) => {
        if (snap.exists() && snap.data()?.dataUrl) setBanPhotoUrl(snap.data().dataUrl);
      },
      () => {}
    );

    return () => {
      unsubState();
      unsubChamp();
      unsubBan();
    };
  }, [currentUser]);

  // Guardar automáticamente en Firestore cuando cambia el estado local
  useEffect(() => {
    if (!db || !currentUser || !hasLoadedFromCloudRef.current || isRemoteSyncRef.current) return undefined;
    if (players.length === 0 && tournaments.length === 0 && history.length === 0) return undefined;
    const timer = setTimeout(() => {
      // Blindaje: nunca sobrescribir players: [] vacío encima de los jugadores reales en Firestore
      const payload = {
        tournaments,
        history,
        championName,
        calendarEvents,
        roleDirectory,
        banVoteOptions,
        updatedAt: new Date().toISOString(),
      };
      if (players.length > 0) {
        payload.players = players;
      }
      setDoc(doc(db, 'league_state', 'main'), payload, { merge: true }).catch(() => {});
    }, 350);
    return () => clearTimeout(timer);
  }, [players, tournaments, history, championName, calendarEvents, roleDirectory, banVoteOptions, currentUser]);

  useEffect(() => {
    if (!auth || !db) return undefined;
    // Capturar resultado si el usuario regresó de signInWithRedirect
    getRedirectResult(auth)
      .then((res) => {
        if (res?.user) showToast('Sesión iniciada con Google');
      })
      .catch((err) => {
        const code = err?.code || 'error-desconocido';
        showToast(`Error Google Login: ${code}`);
      });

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

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const getRaffleAudio = () => {
    if (!raffleAudioRef.current) {
      raffleAudioRef.current = createRaffleAudioEngine();
    }
    return raffleAudioRef.current;
  };

  useEffect(() => {
    raffleMutedRef.current = raffleMuted;
  }, [raffleMuted]);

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
          await setDoc(doc(db, 'league_media', 'champion_photo'), {
            dataUrl: draftChampionImage,
            updatedAt: new Date().toISOString(),
          });
        }
        await setDoc(
          doc(db, 'league_state', 'main'),
          { championName: cleanName, updatedAt: new Date().toISOString() },
          { merge: true }
        );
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
    if (!isAdmin) {
      showToast('Solo el Admin puede asignar rangos');
      return;
    }
    const cleanEmail = roleEmailInput.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      showToast('Ingresa un correo de Google válido');
      return;
    }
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
    players.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [players]);

  const activeTournament = useMemo(
    () => tournaments.find((t) => t.id === selectedTournamentId) || tournaments[0] || null,
    [tournaments, selectedTournamentId]
  );

  // Handlers de Liga & Bladers
  const handleLoadDemo = () => {
    const demo = createOfficialBladers();
    setPlayers(demo);
    setRaffleSelectedIds(demo.map((p) => p.id));
    showToast('20 Bladers (12/10/2026) cargados en el ranking.');
  };

  const handleExportData = () => {
    try {
      const blob = new Blob(
        [JSON.stringify({ themeId, players, tournaments, history }, null, 2)],
        { type: 'application/json' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gama_delta_league_backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Respaldo JSON exportado');
    } catch {
      showToast('No se pudo exportar el respaldo');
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
  // TORNEOS & MODO JUEZ
  // ========================================================================
  const handleCreateTournament = () => {
    if (!isJudgeOrAdmin) {
      showToast('Solo Admin o Juez pueden crear torneos');
      return;
    }
    const selectedIds = players
      .filter((p) => tournamentSelectedIds.includes(p.id))
      .map((p) => p.id);
    if (selectedIds.length < 4) {
      showToast('Selecciona al menos 4 participantes para crear un torneo');
      return;
    }
    const id = `t_${Date.now()}`;
    const name = tournamentName.trim() || `Copa Gama Delta ${tournaments.length + 1}`;
    const ids = selectedIds;

    let matches = [];
    let groups = { A: [], B: [] };

    if (tournamentFormat === 'two-stage') {
      const half = Math.ceil(ids.length / 2);
      groups = { A: ids.slice(0, half), B: ids.slice(half) };
      matches = [
        ...generateRoundRobinMatches(groups.A, 'A', id, 'group'),
        ...generateRoundRobinMatches(groups.B, 'B', id, 'group'),
      ];
    } else if (tournamentFormat === 'round-robin') {
      matches = generateRoundRobinMatches(ids, 'RR', id, 'rr');
    } else if (tournamentFormat === 'double-elim') {
      let idx = 1;
      for (let i = 0; i < ids.length; i += 2) {
        if (ids[i + 1]) {
          matches.push({
            id: `${id}_de_w1_${idx++}`,
            stage: 'double-elim',
            group: 'W1',
            roundLabel: 'WINNERS R1 · DOBLE ELIMINACIÓN',
            player1Id: ids[i],
            player2Id: ids[i + 1],
            targetPoints: 5,
            setsToWin: 2,
            score1: 0,
            score2: 0,
            sets1: 0,
            sets2: 0,
            winnerId: null,
            status: 'pending',
          });
        }
      }
    } else {
      let idx = 1;
      for (let i = 0; i < ids.length; i += 2) {
        if (ids[i + 1]) {
          matches.push({
            id: `${id}_ko_${idx++}`,
            stage: 'ko',
            group: 'KO',
            roundLabel: 'ELIMINACIÓN DIRECTA',
            player1Id: ids[i],
            player2Id: ids[i + 1],
            targetPoints: 5,
            setsToWin: 2,
            score1: 0,
            score2: 0,
            sets1: 0,
            sets2: 0,
            winnerId: null,
            status: 'pending',
          });
        }
      }
    }

    const newT = { id, name, format: tournamentFormat, groups, matches };
    setTournaments((prev) => [newT, ...prev]);
    setSelectedTournamentId(id);
    setTournamentStageTab('A');
    showToast(`Torneo "${name}" creado.`);
  };

  const handleAdvanceToTop8 = (tournamentId, topA, topB) => {
    if (topA.length < 4 || topB.length < 4) {
      showToast('Se requieren 4 clasificados en cada grupo');
      return;
    }
    const qfPairs = [
      { label: 'QF1 · 1A vs 4B', p1: topA[0], p2: topB[3] },
      { label: 'QF2 · 2B vs 3A', p1: topB[1], p2: topA[2] },
      { label: 'QF3 · 1B vs 4A', p1: topB[0], p2: topA[3] },
      { label: 'QF4 · 2A vs 3B', p1: topA[1], p2: topB[2] },
    ];
    const newMatches = qfPairs.map((qf, idx) => ({
      id: `${tournamentId}_qf_${idx + 1}`,
      stage: 'top8',
      group: 'FINAL',
      roundLabel: qf.label,
      player1Id: qf.p1,
      player2Id: qf.p2,
      targetPoints: 5,
      setsToWin: 2,
      score1: 0,
      score2: 0,
      sets1: 0,
      sets2: 0,
      winnerId: null,
      status: 'pending',
    }));

    setTournaments((prev) =>
      prev.map((t) =>
        t.id === tournamentId ? { ...t, matches: [...t.matches, ...newMatches] } : t
      )
    );
    setTournamentStageTab('FINAL');
    showToast('Fase Final (Top 8 Bo3) generada.');
  };

  const handleOpenJudge = (tournamentId, matchId) => {
    const t = tournaments.find((x) => x.id === tournamentId);
    const m = t?.matches.find((x) => x.id === matchId);
    if (!t || !m) return;
    const isTop8 = m.stage === 'top8' || m.stage === 'ko' || m.setsToWin >= 2;
    const p1Deck = (playersMap[m.player1Id]?.deck || DEFAULT_DECK()).map((d) => ({ ...d }));
    const p2Deck = (playersMap[m.player2Id]?.deck || DEFAULT_DECK()).map((d) => ({ ...d }));
    setJudgeSession({
      tournamentId: t.id,
      tournamentName: t.name,
      matchId: m.id,
      roundLabel: m.roundLabel,
      isTop8,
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
      deck1: p1Deck,
      deck2: p2Deck,
      deckSlotIndex: 0,
      deckOrderConfirmed: false,
      needsReorder: false,
      actionLog: [],
      winnerId: null,
      historyStack: [],
    });
  };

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
    setJudgeSession((prev) =>
      prev ? { ...prev, deckOrderConfirmed: true, needsReorder: false } : prev
    );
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
      const activeBey1 = prev.deck1?.[slotIdx];
      const activeBey2 = prev.deck2?.[slotIdx];
      const winnerBey = side === 1 ? activeBey1 : activeBey2;
      const beyLabel = winnerBey ? `${winnerBey.blade} ${winnerBey.ratchet} ${winnerBey.bit}` : `Bey #${slotIdx + 1}`;
      const finishLabelMap = {
        spin: 'Spin',
        over: 'Over',
        burst: 'Burst',
        xtreme: 'Xtreme',
        xzero: 'X.Zero',
        auto: 'Auto',
      };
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
        score1,
        score2,
        sets1,
        sets2,
        finishes1: f1,
        finishes2: f2,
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
          else {
            score1 = 0;
            score2 = 0;
          }
        } else {
          winnerId = score1 >= 5 ? prev.p1Id : prev.p2Id;
        }
      }

      return {
        ...prev,
        fouls1,
        fouls2,
        totalFouls1,
        totalFouls2,
        score1,
        score2,
        sets1,
        sets2,
        winnerId,
        historyStack: [...prev.historyStack, snap],
      };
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
    setJudgeSession((prev) =>
      prev ? { ...prev, winnerId, historyStack: [...prev.historyStack, pushJudgeSnapshot(prev)] } : prev
    );
  };

  const handleCommitMatch = () => {
    if (!judgeSession || !judgeSession.winnerId) return;
    const {
      tournamentId,
      matchId,
      roundLabel,
      p1Id,
      p2Id,
      score1,
      score2,
      sets1,
      sets2,
      totalFouls1,
      totalFouls2,
      finishes1,
      finishes2,
      actionLog = [],
      winnerId,
    } = judgeSession;

    const p1 = playersMap[p1Id];
    const p2 = playersMap[p2Id];
    const loserId = winnerId === p1Id ? p2Id : p1Id;
    const { winnerDelta, loserDelta } = computeEloDelta(
      playersMap[winnerId]?.elo || 1000,
      playersMap[loserId]?.elo || 1000
    );

    // Acumular estadísticas por Beyblade + Jugador a partir del actionLog
    const buildUpdatedBeyStats = (existingStats = {}, playerId) => {
      const next = { ...existingStats };
      actionLog.forEach((entry) => {
        if (!entry || !entry.beyLabel) return;
        const key = entry.beyLabel;
        if (!next[key]) {
          next[key] = {
            beyLabel: key,
            wins: 0,
            losses: 0,
            spin: 0,
            over: 0,
            burst: 0,
            xtreme: 0,
            xzero: 0,
            auto: 0,
          };
        }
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
          return {
            ...pl,
            elo: pl.elo + (isWin ? winnerDelta : loserDelta),
            wins: pl.wins + (isWin ? 1 : 0),
            losses: pl.losses + (isWin ? 0 : 1),
            pf: pl.pf + score1,
            pc: pl.pc + score2,
            fouls: pl.fouls + totalFouls1,
            spin: pl.spin + finishes1.spin,
            over: pl.over + finishes1.over,
            burst: pl.burst + finishes1.burst,
            xtreme: pl.xtreme + finishes1.xtreme,
            xzero: pl.xzero + finishes1.xzero,
            auto: pl.auto + finishes1.auto,
            beyStats: buildUpdatedBeyStats(pl.beyStats, p1Id),
          };
        }
        if (pl.id === p2Id) {
          const isWin = winnerId === p2Id;
          return {
            ...pl,
            elo: pl.elo + (isWin ? winnerDelta : loserDelta),
            wins: pl.wins + (isWin ? 1 : 0),
            losses: pl.losses + (isWin ? 0 : 1),
            pf: pl.pf + score2,
            pc: pl.pc + score1,
            fouls: pl.fouls + totalFouls2,
            spin: pl.spin + finishes2.spin,
            over: pl.over + finishes2.over,
            burst: pl.burst + finishes2.burst,
            xtreme: pl.xtreme + finishes2.xtreme,
            xzero: pl.xzero + finishes2.xzero,
            auto: pl.auto + finishes2.auto,
            beyStats: buildUpdatedBeyStats(pl.beyStats, p2Id),
          };
        }
        return pl;
      })
    );

    setTournaments((prev) =>
      prev.map((t) =>
        t.id === tournamentId
          ? {
              ...t,
              matches: t.matches.map((m) =>
                m.id === matchId ? { ...m, score1, score2, sets1, sets2, winnerId, status: 'completed' } : m
              ),
            }
          : t
      )
    );

    setHistory((prev) => [
      {
        id: `h_${Date.now()}`,
        roundLabel,
        date: new Date().toLocaleDateString('es-MX'),
        p1Id,
        p2Id,
        p1Name: p1?.name || 'Blader 1',
        p2Name: p2?.name || 'Blader 2',
        score1,
        score2,
        winnerId,
        winnerDelta,
      },
      ...prev,
    ]);

    setJudgeSession(null);
    setActiveTab('tournaments');
    showToast(`Victoria de ${playersMap[winnerId]?.name} (+${winnerDelta} Elo).`);
  };

  const handleTriggerCoinFlip = () => {
    setCoinFlipState({ spinning: true, result: null });
    setTimeout(() => {
      const result = Math.random() < 0.5 ? 'ÁGUILA' : 'SELLO';
      setCoinFlipState({ spinning: false, result });
    }, 1100);
  };

  // ========================================================================
  // SORTEOS: BATALLA CAMPAL & CARRERA VERTICAL (~60s+, SIN PROPULSORES)
  // ========================================================================
  const allRaffleParticipants = useMemo(() => {
    const roster = players
      .filter((p) => raffleSelectedIds.includes(p.id))
      .map((p) => ({ id: p.id, name: p.name }));
    return [...roster, ...raffleGuests];
  }, [players, raffleSelectedIds, raffleGuests]);

  const stopRaffleLoop = () => {
    if (raffleSimRef.current.rafId) {
      cancelAnimationFrame(raffleSimRef.current.rafId);
      raffleSimRef.current.rafId = null;
    }
    if (raceSimRef.current.rafId) {
      cancelAnimationFrame(raceSimRef.current.rafId);
      raceSimRef.current.rafId = null;
    }
    if (raceSimRef.current.musicTimer) {
      clearInterval(raceSimRef.current.musicTimer);
      raceSimRef.current.musicTimer = null;
    }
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

  const startRaceMusic = () => {
    if (raceSimRef.current.musicTimer) {
      clearInterval(raceSimRef.current.musicTimer);
    }
    const bassNotes = [110, 110, 130.81, 146.83, 110, 110, 164.81, 146.83];
    let stepIdx = 0;
    raceSimRef.current.musicTimer = setInterval(() => {
      if (raffleMutedRef.current || raceSimRef.current.paused || raffleSimRef.current.paused) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!raceSimRef.current.audioCtx) {
          raceSimRef.current.audioCtx = new AudioCtx();
        }
        const ac = raceSimRef.current.audioCtx;
        if (ac.state === 'suspended') ac.resume().catch(() => {});
        const now = ac.currentTime;
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = 'sawtooth';
        const freq = bassNotes[stepIdx % bassNotes.length];
        stepIdx += 1;
        osc.frequency.setValueAtTime(freq, now);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.96, now + 0.14);
        const filter = ac.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(480, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ac.destination);
        osc.start(now);
        osc.stop(now + 0.17);
      } catch {
        // ignore audio errors
      }
    }, 185);
  };

  const startRaceGame = () => {
    if (allRaffleParticipants.length < 2) {
      showToast('Selecciona al menos 2 participantes para la carrera');
      return;
    }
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
    if (canvas) {
      canvas.width = W;
      canvas.height = H;
    }

    const trackLeft = 34;
    const trackRight = W - 34;
    const trackWidth = trackRight - trackLeft;
    const startY = 80;
    const finishY = 46800; // ~1 minuto 30 segundos de carrera
    const count = allRaffleParticipants.length;
    const palette = ['#FF1E42', '#00F5FF', '#FFE600', '#FF2A9D', '#7CFF00', '#A855F7', '#F97316', '#38BDF8'];
    const UNIFORM_BASE_SPEED = 460;

    const racers = allRaffleParticipants.map((p, i) => {
      const cols = Math.min(count, 7);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const startX = trackLeft + 34 + (col / Math.max(1, cols - 1)) * (trackWidth - 68);
      return {
        id: p.id,
        name: p.name,
        x: startX + (Math.random() - 0.5) * 10,
        y: startY + row * 38 + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 64,
        vy: UNIFORM_BASE_SPEED,
        r: count > 14 ? 13 : 15,
        baseSpeed: UNIFORM_BASE_SPEED, // Todos arrancan con la misma velocidad
        boost: 100, // Barra de aceleración independiente (0–100%)
        boosting: false,
        boostDecisionCooldown: 0.4 + Math.random() * 1.4,
        trail: [],
        slowTimer: 0,
        attackTimer: 0,
        attackCooldown: 2.5 + Math.random() * 5,
        targetId: null,
        hp: 300, // Triple de vida / Gasolina independiente (no afecta velocidad)
        maxHp: 300,
        alive: true,
        finished: false,
        spin: Math.random() * Math.PI * 2,
        color: palette[i % palette.length],
      };
    });

    const obstacles = [];

    raceSimRef.current = {
      racers,
      obstacles,
      meteors: [],
      boss: null,
      bullets: [],
      sparks: [],
      floatingTexts: [],
      rafId: null,
      lastTime: performance.now(),
      elapsed: 0,
      paused: false,
      nextMeteorWave: 5.0,
      cameraY: 0,
      finishY,
      musicTimer: null,
      audioCtx: raceSimRef.current.audioCtx || null,
    };
    setRaffleAliveCount(racers.length);
    startRaceMusic();

    const spawnSparks = (x, y, c1, c2, n = 10) => {
      for (let k = 0; k < n; k++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 25 + Math.random() * 95;
        raceSimRef.current.sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.35 + Math.random() * 0.25,
          color: k % 2 === 0 ? c1 : c2,
        });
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
        sim.nextMeteorWave -= dt;

        const aliveRacers = sim.racers.filter((r) => r.alive && !r.finished);
        // Oleadas de meteoritos enfocadas en los primeros lugares
        if (sim.nextMeteorWave <= 0 && aliveRacers.length > 0) {
          sim.nextMeteorWave = 3.2 + Math.random() * 2.2;
          const waveCount = Math.min(30, 10 + Math.floor(Math.random() * 11));
          const sortedByLead = [...aliveRacers].sort((a, b) => b.y - a.y);
          const leaderPoolCount = Math.max(1, Math.min(sortedByLead.length, Math.ceil(sortedByLead.length * 0.25)));
          const leaderPool = sortedByLead.slice(0, leaderPoolCount);
          for (let m = 0; m < waveCount; m++) {
            const targetLeader = Math.random() < 0.75;
            const target = targetLeader
              ? leaderPool[Math.floor(Math.random() * leaderPool.length)]
              : aliveRacers[Math.floor(Math.random() * aliveRacers.length)];
            const spread = targetLeader ? 110 : 180;
            sim.meteors.push({
              x: Math.max(trackLeft + 24, Math.min(trackRight - 24, target.x + (Math.random() - 0.5) * spread)),
              y: Math.min(sim.finishY - 60, target.y + (targetLeader ? 10 + Math.random() * 170 : 20 + Math.random() * 260)),
              radius: 26,
              fall: 1.0 + Math.random() * 0.55,
              fallSpeed: 2.8 + Math.random() * 1.4,
              impacted: false,
            });
          }
          setRaffleLastElim(`¡Ráfaga de ${waveCount} meteoritos a los líderes!`);
        }

        // Actualizar meteoritos
        sim.meteors = sim.meteors.filter((m) => m.fall > -0.25);
        sim.meteors.forEach((m) => {
          m.fall -= dt * (m.fallSpeed || 3.2);
          if (!m.impacted && m.fall <= 0) {
            m.impacted = true;
            if (!raffleMutedRef.current) getRaffleAudio().playImpact(0.95, true);
            spawnSparks(m.x, m.y, '#FF5722', '#FFE600', 16);
            sim.racers.forEach((r) => {
              if (!r.alive || r.finished) return;
              if (Math.hypot(r.x - m.x, r.y - m.y) < m.radius + r.r) {
                if (Math.random() < 0.5) {
                  const dodgeDir = r.x >= m.x ? 1 : -1;
                  r.vx += dodgeDir * 170;
                  sim.floatingTexts.push({ x: r.x, y: r.y - 12, text: '¡ESQUIVÓ!', color: '#7CFF00', life: 0.75 });
                  return;
                }
                // Los meteoritos ya no matan de golpe: solo fastidian, bajan poca vida y frenan un poco
                r.hp = Math.max(0, r.hp - 28);
                r.slowTimer = 1.0;
                if (r.hp <= 0) {
                  r.alive = false;
                  setRaffleLastElim(`Meteorito agotó a ${r.name}`);
                  sim.floatingTexts.push({ x: r.x, y: r.y - 12, text: '¡KO!', color: '#FF1E42', life: 0.9 });
                  if (!raffleMutedRef.current) getRaffleAudio().playKnockout();
                } else {
                  sim.floatingTexts.push({ x: r.x, y: r.y - 12, text: '-28 HP', color: '#F97316', life: 0.85 });
                }
              }
            });
          }
        });

        const leaderY = aliveRacers.length > 0 ? Math.max(...aliveRacers.map((r) => r.y)) : 0;
        const trailerY = aliveRacers.length > 0 ? Math.min(...aliveRacers.map((r) => r.y)) : 0;

        // Aparición del Jefe "GAMA" (barba, pelo chino esponjado y metralleta) a los 40 segundos
        if (!sim.boss && sim.elapsed >= 40 && aliveRacers.length > 0) {
          sim.boss = {
            x: W / 2,
            y: Math.max(60, sim.cameraY + 82),
            vx: 110,
            fireCooldown: 0.35,
            muzzleFlash: 0,
            bob: 0,
            speechText: '¡Arrg!',
            speechTimer: 2.0,
            arrgCooldown: 2.6,
          };
          if (!raffleMutedRef.current) getRaffleAudio().playPirateArrg();
          setRaffleLastElim('¡GAMA EN PISTA! Persiguiendo detrás y disparando');
          sim.floatingTexts.push({
            x: W / 2,
            y: Math.max(90, sim.cameraY + 110),
            text: '¡GAMA EN PISTA!',
            color: '#FFE600',
            life: 1.5,
          });
        }

        // Actualizar Jefe GAMA: siempre visible arriba en pantalla sin movimiento lateral errático
        if (sim.boss && aliveRacers.length > 0) {
          const boss = sim.boss;
          const targetBossY = Math.max(sim.cameraY + 82, Math.min(sim.cameraY + 145, trailerY - 60));
          boss.y += (targetBossY - boss.y) * Math.min(1, dt * 16);
          boss.x += boss.vx * dt;
          boss.bob += dt * 16;
          boss.muzzleFlash = Math.max(0, boss.muzzleFlash - dt * 10);

          if (boss.x < trackLeft + 34) {
            boss.x = trackLeft + 34;
            boss.vx = Math.abs(boss.vx);
          } else if (boss.x > trackRight - 34) {
            boss.x = trackRight - 34;
            boss.vx = -Math.abs(boss.vx);
          }

          if (boss.speechTimer > 0) {
            boss.speechTimer = Math.max(0, boss.speechTimer - dt);
          } else {
            boss.arrgCooldown = Math.max(0, boss.arrgCooldown - dt);
            if (boss.arrgCooldown <= 0) {
              boss.speechText = '¡Arrg!';
              boss.speechTimer = 2.0;
              boss.arrgCooldown = 2.6;
              if (!raffleMutedRef.current) getRaffleAudio().playPirateArrg();
            }
          }

          boss.fireCooldown -= dt;
          if (boss.fireCooldown <= 0) {
            const target = aliveRacers[Math.floor(Math.random() * aliveRacers.length)];
            const dx = target.x - boss.x;
            const dy = target.y - boss.y;
            const dist = Math.hypot(dx, dy) || 1;
            const useBorzdran = sim.elapsed >= 70;
            if (useBorzdran) {
              boss.fireCooldown = 1.65;
              sim.bullets.push({
                type: 'burst_dran',
                x: boss.x + 12,
                y: boss.y + 24,
                vx: (dx / dist) * 520,
                vy: (dy / dist) * 520,
                spin: 0,
                targetId: target.id,
                hitCooldown: 0,
                life: 99,
              });
            } else {
              boss.fireCooldown = 0.24;
              sim.bullets.push({
                type: 'bullet',
                x: boss.x + 12,
                y: boss.y + 26,
                vx: (dx / dist) * 640 + (Math.random() - 0.5) * 40,
                vy: (dy / dist) * 640 + (Math.random() - 0.5) * 40,
                life: 1.4,
              });
            }
            boss.muzzleFlash = 1;
          }
        }

        // Actualizar balas y Beyblades negros "Borzdran" persistentes del Jefe
        sim.bullets = sim.bullets.filter((b) => b.type === 'burst_dran' || b.life > 0);
        for (let bi = sim.bullets.length - 1; bi >= 0; bi--) {
          const b = sim.bullets[bi];
          if (b.type === 'burst_dran') {
            b.spin = (b.spin || 0) + dt * 42;
            b.hitCooldown = Math.max(0, (b.hitCooldown || 0) - dt);
            let tgt = sim.racers.find((x) => x.id === b.targetId && x.alive && !x.finished);
            if (!tgt && aliveRacers.length > 0) {
              tgt = aliveRacers[Math.floor(Math.random() * aliveRacers.length)];
              b.targetId = tgt.id;
            }
            if (tgt) {
              const dxT = tgt.x - b.x;
              const dyT = tgt.y - b.y;
              const dT = Math.hypot(dxT, dyT) || 1;
              b.vx += (dxT / dT) * 1450 * dt;
              b.vy += (dyT / dT) * 1450 * dt;
              const spd = Math.hypot(b.vx, b.vy) || 1;
              if (spd > 760) {
                b.vx = (b.vx / spd) * 760;
                b.vy = (b.vy / spd) * 760;
              }
            }
          }
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          if (b.type !== 'burst_dran') b.life -= dt;

          // Rebote en bordes laterales para los Beyblades negros Borzdran
          if (b.type === 'burst_dran') {
            if (b.x - 13 < trackLeft) {
              b.x = trackLeft + 13;
              b.vx = Math.abs(b.vx) * 0.85;
            } else if (b.x + 13 > trackRight) {
              b.x = trackRight - 13;
              b.vx = -Math.abs(b.vx) * 0.85;
            }
          }

          const hitRadius = b.type === 'burst_dran' ? 14 : 5;
          let hit = false;
          for (let ri = 0; ri < aliveRacers.length; ri++) {
            const r = aliveRacers[ri];
            if (!r.alive || r.finished) continue;
            if (b.type === 'burst_dran' && (b.hitCooldown || 0) > 0) continue;
            if (Math.hypot(r.x - b.x, r.y - b.y) < r.r + hitRadius) {
              hit = true;
              if (Math.random() < 0.5) {
                const dodgeDir = r.x >= b.x ? 1 : -1;
                r.vx += dodgeDir * 150;
                sim.floatingTexts.push({ x: r.x, y: r.y - 12, text: '¡ESQUIVÓ!', color: '#7CFF00', life: 0.65 });
              } else {
                const dmg = b.type === 'burst_dran' ? 52 : 32;
                r.hp -= dmg;
                spawnSparks(b.x, b.y, b.type === 'burst_dran' ? '#FFFFFF' : '#FFE600', '#FF5722', b.type === 'burst_dran' ? 12 : 8);
                if (!raffleMutedRef.current) getRaffleAudio().playImpact(b.type === 'burst_dran' ? 0.9 : 0.65, true);
                if (r.hp <= 0) {
                  r.alive = false;
                  setRaffleLastElim(`GAMA eliminó a ${r.name}`);
                  if (sim.boss) {
                    sim.boss.speechText = 'Se puso en modo llanta';
                    sim.boss.speechTimer = 2.0;
                    sim.boss.arrgCooldown = 2.6;
                  }
                  sim.floatingTexts.push({ x: r.x, y: r.y - 12, text: '¡KO!', color: '#FF1E42', life: 0.9 });
                  if (!raffleMutedRef.current) getRaffleAudio().playKnockout();
                } else {
                  sim.floatingTexts.push({
                    x: r.x,
                    y: r.y - 12,
                    text: b.type === 'burst_dran' ? '¡BORZDRAN!' : `-${dmg} HP`,
                    color: b.type === 'burst_dran' ? '#E4E4E7' : '#FFE600',
                    life: 0.65,
                  });
                }
              }
              if (b.type === 'burst_dran') {
                // No desaparece: rebota y sigue persiguiendo a los sobrevivientes
                const dxB = b.x - r.x;
                const dyB = b.y - r.y;
                const dB = Math.hypot(dxB, dyB) || 1;
                b.vx = (dxB / dB) * 320;
                b.vy = (dyB / dB) * 320;
                b.hitCooldown = 0.85;
              }
              break;
            }
          }
          if (hit && b.type !== 'burst_dran') sim.bullets.splice(bi, 1);
        }

        // Movimiento vertical + IA de Barra de Aceleración (Turbo/Nitro) + Ataques
        let winner = null;
        for (let i = 0; i < sim.racers.length; i++) {
          const r = sim.racers[i];
          if (!r.alive || r.finished) continue;

          r.slowTimer = Math.max(0, r.slowTimer - dt);
          r.attackCooldown = Math.max(0, r.attackCooldown - dt);
          r.attackTimer = Math.max(0, r.attackTimer - dt);
          r.boostDecisionCooldown = Math.max(0, r.boostDecisionCooldown - dt);

          // IA inteligente para decidir cuándo usar o guardar el Turbo (mínimo 10% para activar)
          if (r.boosting) {
            r.boost -= dt * 36;
            if (r.boost <= 0) {
              r.boost = 0;
              r.boosting = false;
              r.boostDecisionCooldown = 1.0 + Math.random() * 1.4;
            } else if (r.boost < 25 && r.boostDecisionCooldown <= 0 && Math.random() < 0.12) {
              // Puede decidir cortar el turbo temprano para guardar energía
              r.boosting = false;
              r.boostDecisionCooldown = 0.8 + Math.random() * 1.2;
            }
          } else {
            // Regeneración constante de la barra (nunca desaparece)
            r.boost = Math.min(100, r.boost + dt * 11);
            if (r.boost >= 10 && r.boostDecisionCooldown <= 0) {
              const gapToLeader = leaderY - r.y;
              const rivalAheadClose = aliveRacers.some(
                (other) => other.id !== r.id && other.y > r.y && other.y - r.y < 140
              );
              const wantCatchUp = gapToLeader > 90 && r.boost >= 15;
              const wantOvertake = rivalAheadClose && r.boost >= 10;
              const nearFinish = sim.finishY - r.y < 900 && r.boost >= 10;
              const chance = nearFinish ? 0.8 : wantOvertake ? 0.55 : wantCatchUp ? 0.45 : r.boost > 85 ? 0.35 : 0.08;
              if (Math.random() < chance) {
                r.boosting = true;
                r.boostDecisionCooldown = 0.6 + Math.random() * 0.9;
              } else {
                r.boostDecisionCooldown = 0.5 + Math.random() * 0.9;
              }
            }
          }

          // Activar ataque frecuente solo contra un rival que vaya POR DELANTE (other.y > r.y)
          if (r.attackTimer <= 0 && r.attackCooldown <= 0 && aliveRacers.length > 1) {
            if (Math.random() < 0.85) {
              let best = null;
              let bestDist = 260;
              for (let j = 0; j < aliveRacers.length; j++) {
                const other = aliveRacers[j];
                if (other.id === r.id || other.y <= r.y) continue;
                const d = Math.hypot(other.x - r.x, other.y - r.y);
                if (d < bestDist) {
                  bestDist = d;
                  best = other;
                }
              }
              if (best) {
                r.attackTimer = 0.95;
                r.targetId = best.id;
                r.attackCooldown = 1.0 + Math.random() * 1.4;
              } else {
                r.attackCooldown = 0.6 + Math.random() * 0.8;
              }
            } else {
              r.attackCooldown = 0.7 + Math.random() * 0.9;
            }
          }

          // Velocidad desacoplada de la resistencia (HP): SOLO la barra de aceleración aumenta la velocidad
          const boostMultiplier = r.boosting ? 1.42 : 1.0;
          const targetVy = r.baseSpeed * boostMultiplier * (r.slowTimer > 0 ? 0.65 : 1);
          r.vy += (targetVy - r.vy) * Math.min(1, dt * 4.5);

          // Estela luminosa cuando acelera
          if (r.boosting) {
            r.trail.push({ x: r.x, y: r.y, life: 0.32 });
            if (r.trail.length > 10) r.trail.shift();
          }
          r.trail = r.trail
            .map((pt) => ({ ...pt, life: pt.life - dt }))
            .filter((pt) => pt.life > 0);

          // Deriva horizontal o persecución si el objetivo sigue por delante
          if (r.attackTimer > 0 && r.targetId) {
            const tgt = sim.racers.find((x) => x.id === r.targetId && x.alive && x.y > r.y);
            if (tgt) {
              const dx = tgt.x - r.x;
              const dy = tgt.y - r.y;
              const dist = Math.hypot(dx, dy) || 1;
              r.vx += (dx / dist) * 520 * dt;
              r.vy += (dy / dist) * 380 * dt;
            } else {
              r.attackTimer = 0;
              r.targetId = null;
            }
          } else {
            r.vx += (Math.random() - 0.5) * 220 * dt;
          }

          r.vx *= 0.96;
          if (r.vx > 180) r.vx = 180;
          if (r.vx < -180) r.vx = -180;

          r.x += r.vx * dt;
          r.y += r.vy * dt;
          r.spin += dt * (r.boosting ? 44 : r.attackTimer > 0 ? 34 : 22);

          // Rebote en bordes laterales de la pista
          if (r.x - r.r < trackLeft) {
            r.x = trackLeft + r.r;
            r.vx = Math.abs(r.vx) * 0.85;
          } else if (r.x + r.r > trackRight) {
            r.x = trackRight - r.r;
            r.vx = -Math.abs(r.vx) * 0.85;
          }

          // Barra de Resistencia con más aguante para una carrera de 1:30
          r.hp -= dt * (0.1 + Math.random() * 0.08);

          if (r.hp <= 0) {
            r.alive = false;
            setRaffleLastElim(`${r.name} (sin resistencia)`);
            if (!raffleMutedRef.current) getRaffleAudio().playKnockout();
          } else if (r.y >= sim.finishY) {
            r.y = sim.finishY;
            r.finished = true;
            if (!winner) winner = r;
          }
        }

        // Choques entre Beyblades en la misma pista
        for (let i = 0; i < sim.racers.length; i++) {
          for (let j = i + 1; j < sim.racers.length; j++) {
            const a = sim.racers[i];
            const b = sim.racers[j];
            if (!a.alive || !b.alive || a.finished || b.finished) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 1;
            const minDist = a.r + b.r;
            if (dist < minDist) {
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) / 2;
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              const aAtk = a.attackTimer > 0;
              const bAtk = b.attackTimer > 0;
              const push = aAtk || bAtk ? 95 : 42;
              a.vx -= nx * push;
              b.vx += nx * push;
              a.vy -= ny * (push * 0.35);
              b.vy += ny * (push * 0.35);

              spawnSparks((a.x + b.x) / 2, (a.y + b.y) / 2, a.color, b.color, aAtk || bAtk ? 10 : 4);
              if (!raffleMutedRef.current) getRaffleAudio().playImpact(aAtk || bAtk ? 0.85 : 0.45, aAtk || bAtk);

              if (aAtk || bAtk) {
                const defender = aAtk ? b : a;
                const attacker = aAtk ? a : b;
                attacker.attackTimer = 0;
                if (Math.random() < 0.5) {
                  const dodgeDir = defender.x >= attacker.x ? 1 : -1;
                  defender.vx += dodgeDir * 165;
                  sim.floatingTexts.push({ x: defender.x, y: defender.y - 12, text: '¡ESQUIVÓ!', color: '#7CFF00', life: 0.65 });
                } else {
                  defender.hp -= 2;
                  if (defender.hp <= 0) {
                    defender.alive = false;
                    setRaffleLastElim(`${attacker.name} sacó a ${defender.name}`);
                    sim.floatingTexts.push({ x: defender.x, y: defender.y - 12, text: '¡KO!', color: '#FF1E42', life: 0.9 });
                    if (!raffleMutedRef.current) getRaffleAudio().playKnockout();
                  } else {
                    sim.floatingTexts.push({ x: defender.x, y: defender.y - 12, text: '¡GOLPE!', color: '#00F5FF', life: 0.6 });
                  }
                }
              }
            }
          }
        }

        // Cámara sigue al grupo líder hacia abajo
        const activeNow = sim.racers.filter((r) => r.alive);
        if (activeNow.length > 0) {
          const leadY = Math.max(...activeNow.map((r) => r.y));
          const targetCam = Math.max(0, Math.min(sim.finishY - H + 120, leadY - H * 0.62));
          sim.cameraY += (targetCam - sim.cameraY) * Math.min(1, dt * 4.5);
        }

        sim.sparks = sim.sparks.filter((s) => s.life > 0);
        sim.sparks.forEach((s) => {
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= dt;
        });

        sim.floatingTexts = sim.floatingTexts.filter((ft) => ft.life > 0);
        sim.floatingTexts.forEach((ft) => {
          ft.life -= dt;
          ft.y -= dt * 24;
        });

        setRaffleElapsed(Math.floor(sim.elapsed));
        setRaffleAliveCount(activeNow.length);

        if (winner || activeNow.length === 1) {
          stopRaffleLoop();
          setRaffleRunning(false);
          const champ = winner || activeNow[0];
          setRaffleWinner(champ?.name || 'Sin ganador');
          if (!raffleMutedRef.current) getRaffleAudio().playVictory();
        } else if (activeNow.length === 0) {
          stopRaffleLoop();
          setRaffleRunning(false);
          setRaffleWinner('¡Todos eliminados!');
        }
      }

      // Render pista vertical con scroll
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#050609';
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(0, -sim.cameraY);

      ctx.fillStyle = '#090b10';
      ctx.fillRect(trackLeft, sim.cameraY - 40, trackWidth, H + 80);

      ctx.strokeStyle = 'rgba(255,255,255,0.06)';
      ctx.lineWidth = 2;
      const firstDash = Math.floor(sim.cameraY / 80) * 80;
      for (let y = firstDash; y < sim.cameraY + H + 80; y += 80) {
        ctx.beginPath();
        ctx.moveTo(trackLeft + trackWidth / 3, y);
        ctx.lineTo(trackLeft + trackWidth / 3, y + 36);
        ctx.moveTo(trackLeft + (trackWidth * 2) / 3, y);
        ctx.lineTo(trackLeft + (trackWidth * 2) / 3, y + 36);
        ctx.stroke();
      }

      ctx.strokeStyle = theme.accentHex;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(trackLeft, sim.cameraY - 20);
      ctx.lineTo(trackLeft, sim.cameraY + H + 20);
      ctx.moveTo(trackRight, sim.cameraY - 20);
      ctx.lineTo(trackRight, sim.cameraY + H + 20);
      ctx.stroke();

      ctx.strokeStyle = theme.accentHex;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(trackLeft, startY - 22);
      ctx.lineTo(trackRight, startY - 22);
      ctx.stroke();
      ctx.fillStyle = theme.accentHex;
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('SALIDA', W / 2, startY - 30);

      ctx.strokeStyle = '#FFFFFF';
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.moveTo(trackLeft, sim.finishY);
      ctx.lineTo(trackRight, sim.finishY);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 14px sans-serif';
      ctx.fillText('★ META ★', W / 2, sim.finishY + 24);

      // Meteoritos (sombra de alerta, bola de fuego cayendo y onda de impacto)
      sim.meteors.forEach((m) => {
        if (m.y < sim.cameraY - 80 || m.y > sim.cameraY + H + 80) return;
        ctx.save();
        if (!m.impacted) {
          const progress = Math.max(0, Math.min(1, 1 - m.fall));
          ctx.strokeStyle = `rgba(255, 87, 34, ${0.35 + progress * 0.55})`;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 87, 34, ${0.12 + progress * 0.25})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius * progress, 0, Math.PI * 2);
          ctx.fill();

          // Roca / bola de fuego cayendo desde arriba
          const my = m.y - m.fall * 180;
          ctx.fillStyle = '#F97316';
          ctx.shadowColor = '#FF5722';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(m.x, my, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#FFE600';
          ctx.beginPath();
          ctx.arc(m.x, my, 4.5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(255, 87, 34, 0.35)';
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius * 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // Estelas de turbo/aceleración
      sim.racers.forEach((r) => {
        if (!r.alive || !r.trail.length) return;
        r.trail.forEach((pt, idx) => {
          ctx.save();
          ctx.fillStyle = '#00F5FF';
          ctx.globalAlpha = Math.max(0, (idx / r.trail.length) * pt.life * 2.0);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, r.r * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      });

      // Beyblades (diseño huracán + Aura de Turbo + Barra de Aceleración arriba + Barra de Resistencia abajo)
      sim.racers.forEach((r) => {
        if (!r.alive) return;
        if (r.y < sim.cameraY - 60 || r.y > sim.cameraY + H + 60) return;
        const isAtk = r.attackTimer > 0;
        const isBoost = r.boosting;
        ctx.save();
        ctx.translate(r.x, r.y);

        // Aura pulsante cuando activa el Turbo/Nitro
        if (isBoost) {
          const pulse = 1 + Math.sin(now * 0.03) * 0.16;
          ctx.save();
          ctx.strokeStyle = '#00F5FF';
          ctx.lineWidth = 3;
          ctx.shadowColor = '#00F5FF';
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.arc(0, 0, (r.r + 7) * pulse, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (isAtk) {
          ctx.shadowColor = r.color;
          ctx.shadowBlur = 16;
        }

        ctx.rotate(r.spin);

        ctx.strokeStyle = isBoost ? '#00F5FF' : isAtk ? '#FFFFFF' : r.color;
        ctx.lineWidth = 1.6;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(0, 0, r.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;

        for (let b = 0; b < 3; b++) {
          ctx.save();
          ctx.rotate((b * Math.PI * 2) / 3);
          ctx.beginPath();
          ctx.moveTo(0, -r.r * 0.18);
          ctx.quadraticCurveTo(r.r * 0.95, -r.r * 0.85, r.r * 0.92, r.r * 0.12);
          ctx.quadraticCurveTo(r.r * 0.45, r.r * 0.05, r.r * 0.18, r.r * 0.28);
          ctx.closePath();
          ctx.fillStyle = isBoost ? '#00F5FF' : isAtk ? '#FFFFFF' : r.color;
          ctx.fill();
          ctx.strokeStyle = '#050609';
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.restore();
        }

        ctx.fillStyle = '#090b0f';
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, r.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Nombre del Blader arriba
        ctx.font = 'bold 9px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(0,0,0,0.85)';
        ctx.fillText(r.name, r.x + 1, r.y - r.r - 12);
        ctx.fillStyle = isBoost ? '#00F5FF' : '#FFFFFF';
        ctx.fillText(r.name, r.x, r.y - r.r - 13);

        // Barra de Aceleración (Turbo/Nitro) arriba del Beyblade (siempre visible)
        const barW = 28;
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.fillRect(r.x - barW / 2, r.y - r.r - 9, barW, 3.5);
        ctx.fillStyle = isBoost ? '#FFE600' : r.boost >= 10 ? '#00F5FF' : '#52525b';
        ctx.fillRect(r.x - barW / 2, r.y - r.r - 9, (barW * Math.max(0, Math.min(100, r.boost))) / 100, 3.5);

        // Barra de Resistencia (HP / Gasolina) debajo del Beyblade
        const hpRatio = Math.max(0, Math.min(1, r.hp / (r.maxHp || 300)));
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.fillRect(r.x - barW / 2, r.y + r.r + 4, barW, 3.5);
        ctx.fillStyle = hpRatio > 0.5 ? '#22C55E' : hpRatio > 0.25 ? '#F59E0B' : '#EF4444';
        ctx.fillRect(r.x - barW / 2, r.y + r.r + 4, barW * hpRatio, 3.5);
      });

      // Balas del Jefe y Beyblades negros "Borzdran"
      sim.bullets.forEach((b) => {
        if (b.type === 'burst_dran') {
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.spin || 0);
          ctx.fillStyle = '#09090b';
          ctx.strokeStyle = '#e4e4e7';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(0, 0, 11, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          for (let k = 0; k < 3; k++) {
            ctx.save();
            ctx.rotate((k * Math.PI * 2) / 3);
            ctx.fillStyle = '#18181b';
            ctx.strokeStyle = '#a1a1aa';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(0, -2);
            ctx.lineTo(10, -5);
            ctx.lineTo(9, 3);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
          }
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(0, 0, 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          ctx.font = 'bold 8px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#e4e4e7';
          ctx.fillText('Borzdran', b.x, b.y - 14);
        } else {
          ctx.fillStyle = '#FFE600';
          ctx.beginPath();
          ctx.arc(b.x, b.y, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Jefe (personaje con barba, pelo chino corto y esponjado, metralleta)
      if (sim.boss) {
        const boss = sim.boss;
        const bobY = Math.sin(boss.bob) * 2.5;
        ctx.save();
        ctx.translate(boss.x, boss.y + bobY);

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.beginPath();
        ctx.ellipse(0, 26, 20, 7, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cuerpo / torso
        ctx.fillStyle = '#18181b';
        ctx.strokeStyle = theme.accentHex;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-14, 2, 28, 22, 7);
        ctx.fill();
        ctx.stroke();

        // Cabeza
        ctx.fillStyle = '#e6b89c';
        ctx.beginPath();
        ctx.arc(0, -6, 13, 0, Math.PI * 2);
        ctx.fill();

        // Pelo chino corto pero esponjado (rizos alrededor de la cabeza)
        ctx.fillStyle = '#1c1917';
        const curls = [
          [-12, -13, 6], [-7, -18, 6.5], [0, -20, 7],
          [7, -18, 6.5], [12, -13, 6], [-13, -7, 5], [13, -7, 5],
        ];
        curls.forEach(([cx, cy, cr]) => {
          ctx.beginPath();
          ctx.arc(cx, cy, cr, 0, Math.PI * 2);
          ctx.fill();
        });

        // Barba completa
        ctx.fillStyle = '#1c1917';
        ctx.beginPath();
        ctx.arc(0, -1, 11.5, 0.12 * Math.PI, 0.88 * Math.PI);
        ctx.quadraticCurveTo(0, 12, -11, 2);
        ctx.fill();

        // Ojos / ceño
        ctx.fillStyle = '#09090b';
        ctx.fillRect(-6, -9, 3.5, 2.5);
        ctx.fillRect(2.5, -9, 3.5, 2.5);

        // Metralleta apuntando hacia abajo (persiguiendo detrás de los Beyblades)
        ctx.fillStyle = '#3f3f46';
        ctx.fillRect(9, 2, 8, 22);
        ctx.fillStyle = '#18181b';
        ctx.fillRect(11, 22, 4, 8);
        ctx.fillStyle = '#71717a';
        ctx.fillRect(16, 10, 6, 5);

        // Destello de disparo
        if (boss.muzzleFlash > 0) {
          ctx.save();
          ctx.fillStyle = '#FFE600';
          ctx.shadowColor = '#FF5722';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(13, 32, 5 + boss.muzzleFlash * 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Globo de diálogo temporal ("¡Arrg!" por 0.5s / "Se puso en modo llanta" por 1s)
        if (boss.speechTimer > 0 && boss.speechText) {
          const isKillLine = boss.speechText.length > 10;
          const bw = isKillLine ? 128 : 48;
          const bx = isKillLine ? -bw / 2 : 18;
          const by = isKillLine ? -56 : -32;
          ctx.fillStyle = '#FFFFFF';
          ctx.strokeStyle = theme.accentHex;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(bx, by, bw, 19, 6);
          ctx.fill();
          ctx.stroke();
          ctx.font = '900 9.5px sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = '#09090b';
          ctx.fillText(boss.speechText, bx + bw / 2, by + 13);
        }

        // Etiqueta GAMA
        ctx.font = '900 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFE600';
        ctx.fillText('GAMA', 0, -29);
        ctx.restore();
      }

      // Chispas
      sim.sparks.forEach((s) => {
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, s.life * 2.2);
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.3, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Textos flotantes
      sim.floatingTexts.forEach((ft) => {
        ctx.save();
        ctx.font = '900 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.fillStyle = '#000000';
        ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      });

      ctx.restore();

      if (sim.rafId !== null) {
        sim.rafId = requestAnimationFrame(step);
      }
    };

    raceSimRef.current.rafId = requestAnimationFrame(step);
  };

  const startRaffleBattle = () => {
    if (allRaffleParticipants.length < 2) {
      showToast('Selecciona al menos 2 participantes para el sorteo');
      return;
    }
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
      const dist = stadiumR * (0.45 + (i % 3) * 0.14);
      const speed = 3.2 + Math.random() * 2.4;
      const velAngle = angle + Math.PI / 2 + (Math.random() - 0.5) * 0.5;
      return {
        id: p.id,
        name: p.name,
        x: center + Math.cos(angle) * dist,
        y: center + Math.sin(angle) * dist,
        vx: Math.cos(velAngle) * speed,
        vy: Math.sin(velAngle) * speed,
        r: count > 14 ? 14 : 17,
        spinAngle: Math.random() * Math.PI * 2,
        color: palette[i % palette.length],
        hp: 10000,
        maxHp: 10000,
        alive: true,
        drainRate: 2.1 + Math.random() * 0.65,
        boost: 100,
        boosting: false,
        boostDecisionCooldown: 0.4 + Math.random() * 1.4,
        attackPower: 1.0,
        railCooldown: 0,
        railLockTimer: 0,
        railTheta: 0,
        railDir: 1,
        attackTimer: 0,
        attackCooldown: 1.5 + Math.random() * 3.5,
        targetId: null,
        trail: [],
        // Estadística interna para liberar Bestia Bit
        bitBeastType: null, // 'FÉNIX' | 'DRAGÓN' | 'TORTUGA' | 'TIGRE'
        bitBeastAuraTimer: 0,
        bitBeastReleased: false,
        bitBeastColor: null,
        peakSpeedScore: 0,
      };
    });

    // Función auxiliar del radio del riel Beyblade X con la muesca superior en "V" (como en el estadio real)
    const getXtremeRailRadius = (theta) => {
      let diff = theta + Math.PI / 2; // -PI/2 es arriba (12 en punto)
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const notchWidth = 0.36;
      if (Math.abs(diff) < notchWidth) {
        const t = 1 - Math.abs(diff) / notchWidth;
        return stadiumR - 14 - t * 28; // Muesca hacia adentro que catapulta al centro
      }
      return stadiumR - 14;
    };

    raffleSimRef.current = {
      tops,
      sparks: [],
      shockwaves: [],
      floatingTexts: [],
      shake: 0,
      rafId: null,
      lastTime: performance.now(),
      elapsed: 0,
      paused: false,
      bitBeastsReleasedCount: 0,
      nextBitBeastCheck: 0.5,
      lastSixBonusGiven: false,
      finalDuelBeastTriggered: false,
    };
    setRaffleAliveCount(tops.length);
    startRaceMusic();
    const spawnBurst = (x, y, colorA, colorB, n = 14) => {
      for (let k = 0; k < n; k++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.5 + Math.random() * 5.2;
        raffleSimRef.current.sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          life: 0.35 + Math.random() * 0.35,
          color: k % 2 === 0 ? colorA : colorB,
          size: 1.8 + Math.random() * 2.2,
        });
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
        if (sim.shake > 0) sim.shake = Math.max(0, sim.shake - dt * 28);

        const aliveTops = sim.tops.filter((t) => t.alive);

        // Bono de resistencia x5 para los últimos 6 Beyblades sobrevivientes (una sola vez por partida)
        if (!sim.lastSixBonusGiven && aliveTops.length <= 6 && aliveTops.length > 0 && sim.tops.length > 6) {
          sim.lastSixBonusGiven = true;
          aliveTops.forEach((t) => {
            t.hp = t.hp * 5;
            t.maxHp = t.maxHp * 5;
            t.drainRate = t.drainRate * 0.2;
            spawnBurst(t.x, t.y, '#22C55E', '#FFFFFF', 14);
            sim.floatingTexts.push({
              x: t.x,
              y: t.y - 26,
              text: '¡RESISTENCIA x5!',
              color: '#22C55E',
              life: 1.8,
            });
          });
          setRaffleLastElim('¡ÚLTIMOS 6! Bono de resistencia x5 activado');
        }

        // Duelo Final (cuando quedan 2): el que tenga menos vida activa la Bestia Bit por 15 segundos
        if (!sim.finalDuelBeastTriggered && aliveTops.length === 2) {
          sim.finalDuelBeastTriggered = true;
          const underdog = aliveTops[0].hp <= aliveTops[1].hp ? aliveTops[0] : aliveTops[1];
          const beastTypes = [
            { name: 'LLAMA ROJA', color: '#FF2D46' },
            { name: 'LLAMA AZUL', color: '#00F5FF' },
            { name: 'LLAMA VERDE', color: '#22C55E' },
            { name: 'LLAMA AMARILLA', color: '#FFE600' },
          ];
          const picked = beastTypes[Math.floor(Math.random() * beastTypes.length)];
          underdog.bitBeastReleased = true;
          underdog.bitBeastType = picked.name;
          underdog.bitBeastColor = picked.color;
          underdog.bitBeastAuraTimer = 15.0; // Dura 15 segundos
          underdog.boost = 100;
          underdog.boosting = true;
          underdog.attackPower = +((underdog.attackPower || 1) * 10).toFixed(2);
          underdog.hp = underdog.hp * 10;
          underdog.maxHp = underdog.maxHp * 10;
          underdog.drainRate = underdog.drainRate * 0.1;
          sim.shake = Math.min(12, sim.shake + 5);
          spawnBurst(underdog.x, underdog.y, picked.color, '#FFFFFF', 26);
          setRaffleLastElim(`¡${underdog.name} activó a ${picked.name} por 15s!`);
          sim.floatingTexts.push({
            x: underdog.x,
            y: underdog.y - 34,
            text: `¡BESTIA BIT 15s: ${picked.name}!`,
            color: picked.color,
            life: 2.5,
          });
          if (!raffleMutedRef.current) getRaffleAudio().playBeastRoar(picked.color, 15);
        }

        // Liberación de Bestia Bit desde el inicio de la partida (2 o 3 a la vez, sin esperar 30s)
        if (sim.elapsed >= sim.nextBitBeastCheck && aliveTops.length > 0) {
          const candidates = aliveTops.filter((t) => !t.bitBeastReleased);
          if (candidates.length > 0) {
            candidates.sort((x, y) => {
              const atkDiff = (y.attackPower || 1) - (x.attackPower || 1);
              if (Math.abs(atkDiff) > 0.01) return atkDiff;
              return (y.peakSpeedScore || 0) - (x.peakSpeedScore || 0);
            });
            const batchSize = Math.min(candidates.length, Math.random() < 0.5 ? 2 : 3);
            const selectedBatch = candidates.slice(0, batchSize);
            const beastTypes = [
              { name: 'LLAMA ROJA', color: '#FF2D46' },
              { name: 'LLAMA AZUL', color: '#00F5FF' },
              { name: 'LLAMA VERDE', color: '#22C55E' },
              { name: 'LLAMA AMARILLA', color: '#FFE600' },
            ];
            selectedBatch.forEach((chosen) => {
              const picked = beastTypes[Math.floor(Math.random() * beastTypes.length)];
              chosen.bitBeastReleased = true;
              chosen.bitBeastType = picked.name;
              chosen.bitBeastColor = picked.color;
              chosen.bitBeastAuraTimer = 10.0; // Dura 10 segundos
              chosen.boost = 100;
              chosen.boosting = true;
              // Bono extremo de Bestia Bit: Ataque x10, Resistencia x10 y Supervelocidad x10
              chosen.attackPower = +((chosen.attackPower || 1) * 10).toFixed(2);
              chosen.hp = chosen.hp * 10;
              chosen.maxHp = chosen.maxHp * 10;
              chosen.drainRate = chosen.drainRate * 0.1;
              chosen.vx *= 2.5;
              chosen.vy *= 2.5;
              sim.bitBeastsReleasedCount += 1;
              spawnBurst(chosen.x, chosen.y, picked.color, '#FFFFFF', 22);
              sim.floatingTexts.push({
                x: chosen.x,
                y: chosen.y - 34,
                text: `¡BESTIA BIT: ${picked.name} x10!`,
                color: picked.color,
                life: 2.2,
              });
              if (!raffleMutedRef.current) getRaffleAudio().playBeastRoar(picked.color, 10);
            });
            sim.nextBitBeastCheck = sim.elapsed + 10; // Siguiente oleada en 10s
            sim.shake = Math.min(10, sim.shake + 4);
            setRaffleLastElim(
              `¡${selectedBatch.map((c) => c.name).join(', ')} liberaron Bestia Bit!`
            );
          }
        }

        for (let i = 0; i < aliveTops.length; i++) {
          const a = aliveTops[i];
          a.attackCooldown -= dt;
          a.boostDecisionCooldown = Math.max(0, a.boostDecisionCooldown - dt);
          if (a.bitBeastAuraTimer > 0) {
            a.bitBeastAuraTimer = Math.max(0, a.bitBeastAuraTimer - dt);
          }
          const curSpd = Math.hypot(a.vx, a.vy);
          a.peakSpeedScore = Math.max(a.peakSpeedScore || 0, curSpd);

          // IA de Barra de Turbo (igual que en la Carrera Vertical: usable desde 10%, regeneración continua)
          if (a.boosting) {
            a.boost -= dt * 36;
            if (a.boost <= 0) {
              a.boost = 0;
              a.boosting = false;
              a.boostDecisionCooldown = 0.8 + Math.random() * 1.2;
            } else if (a.boost < 22 && a.boostDecisionCooldown <= 0 && Math.random() < 0.12) {
              a.boosting = false;
              a.boostDecisionCooldown = 0.6 + Math.random() * 1.0;
            }
          } else {
            a.boost = Math.min(100, a.boost + dt * 11);
            if (a.boost >= 10 && a.boostDecisionCooldown <= 0) {
              const chance = a.attackTimer > 0 ? 0.65 : a.boost > 80 ? 0.4 : 0.15;
              if (Math.random() < chance) {
                a.boosting = true;
                a.boostDecisionCooldown = 0.5 + Math.random() * 0.9;
              } else {
                a.boostDecisionCooldown = 0.4 + Math.random() * 0.8;
              }
            }
          }

          if (a.attackTimer <= 0 && a.attackCooldown <= 0 && aliveTops.length > 1) {
            if (Math.random() < 0.6) {
              a.attackTimer = 1.4 + Math.random() * 0.6;
              a.attackCooldown = 3.0 + Math.random() * 3.5;
              let nearest = null;
              let bestDist = Infinity;
              for (let j = 0; j < aliveTops.length; j++) {
                if (i === j) continue;
                const d = Math.hypot(aliveTops[j].x - a.x, aliveTops[j].y - a.y);
                if (d < bestDist) {
                  bestDist = d;
                  nearest = aliveTops[j];
                }
              }
              a.targetId = nearest?.id || null;
            } else {
              a.attackCooldown = 1.2 + Math.random() * 1.8;
            }
          }

          const isAttacking = a.attackTimer > 0;
          const isBoosting = a.boosting;
          const isBitBeastActive = a.bitBeastAuraTimer > 0;
          const boostMult = (isBoosting ? 1.48 : 1.0) * (isBitBeastActive ? 10.0 : 1.0);
          if (isAttacking) {
            a.attackTimer = Math.max(0, a.attackTimer - dt);
            const target = aliveTops.find((t) => t.id === a.targetId);
            if (target) {
              const dxT = target.x - a.x;
              const dyT = target.y - a.y;
              const dT = Math.hypot(dxT, dyT) || 1;
              a.vx += (dxT / dT) * (isBitBeastActive ? 2.4 : 0.72) * boostMult;
              a.vy += (dyT / dT) * (isBitBeastActive ? 2.4 : 0.72) * boostMult;
            }
            const spd = Math.hypot(a.vx, a.vy);
            const maxAtkSpd = isBitBeastActive ? 26.0 : 9.2 * boostMult;
            if (spd > maxAtkSpd) {
              a.vx = (a.vx / spd) * maxAtkSpd;
              a.vy = (a.vy / spd) * maxAtkSpd;
            }
          } else {
            const spd = Math.hypot(a.vx, a.vy);
            const targetCruise = isBitBeastActive ? 18.0 : 5.0 * boostMult;
            if (spd > targetCruise * 1.15) {
              a.vx *= 0.96;
              a.vy *= 0.96;
            } else if ((isBoosting || isBitBeastActive) && spd > 0.1) {
              a.vx *= isBitBeastActive ? 1.12 : 1.045;
              a.vy *= isBitBeastActive ? 1.12 : 1.045;
            }
          }

          if (isAttacking || isBoosting) {
            a.trail.push({ x: a.x, y: a.y, life: isBoosting ? 0.3 : 0.24, boost: isBoosting });
            if (a.trail.length > 12) a.trail.shift();
          }

          a.trail = a.trail
            .map((pt) => ({ ...pt, life: pt.life - dt }))
            .filter((pt) => pt.life > 0);

          a.x += a.vx;
          a.y += a.vy;
          a.spinAngle += (isBitBeastActive ? 3.2 : isBoosting ? 1.25 : isAttacking ? 0.95 : 0.48) + (a.hp / (a.maxHp || 10000)) * 0.35;
          a.hp -= a.drainRate * dt * (isAttacking ? 0.85 : 1.15);
          a.railCooldown = Math.max(0, (a.railCooldown || 0) - dt);

          const dxC = center - a.x;
          const dyC = center - a.y;
          const distC = Math.hypot(dxC, dyC) || 1;
          // Cuando quedan pocos Beyblades (2-3), atracción más fuerte al centro para que siempre choquen
          const centerPull = aliveTops.length === 2 ? 0.26 : aliveTops.length <= 3 ? 0.19 : 0.06;
          a.vx += (dxC / distC) * centerPull;
          a.vy += (dyC / distC) * centerPull;

          // Imán de Duelo Final: cuando quedan 2 y ninguno está en el riel, se atraen más fuerte para chocar en el centro
          if (aliveTops.length === 2 && a.railLockTimer <= 0) {
            const rival = aliveTops[0].id === a.id ? aliveTops[1] : aliveTops[0];
            if (rival && rival.railLockTimer <= 0) {
              const dxR = rival.x - a.x;
              const dyR = rival.y - a.y;
              const distR = Math.hypot(dxR, dyR) || 1;
              const magnetForce = distR > a.r + rival.r + 8 ? 0.78 : 0.18;
              a.vx += (dxR / distR) * magnetForce;
              a.vy += (dyR / distR) * magnetForce;
            }
          }

          // Enganche suave tipo engranaje al riel dentado Xtreme Line (sin rebotar)
          const theta = Math.atan2(a.y - center, a.x - center);
          const railR = getXtremeRailRadius(theta);
          const tangX = -Math.sin(theta);
          const tangY = Math.cos(theta);
          const spinDir = a.vx * tangX + a.vy * tangY >= 0 ? 1 : -1;

          if (a.railLockTimer > 0) {
            a.railLockTimer = Math.max(0, a.railLockTimer - dt);
            const angularSpd = 7.4; // Velocidad angular suave y constante sobre los dientes
            a.railTheta += a.railDir * angularSpd * dt;
            const lockedR = getXtremeRailRadius(a.railTheta) - a.r * 0.65;
            const nextX = center + Math.cos(a.railTheta) * lockedR;
            const nextY = center + Math.sin(a.railTheta) * lockedR;
            a.vx = nextX - a.x;
            a.vy = nextY - a.y;
            a.x = nextX;
            a.y = nextY;

            // Al llegar a la muesca superior en V o terminar el recorrido por el riel, sale disparado limpio al centro
            let notchDiff = a.railTheta + Math.PI / 2;
            while (notchDiff > Math.PI) notchDiff -= Math.PI * 2;
            while (notchDiff < -Math.PI) notchDiff += Math.PI * 2;
            if (Math.abs(notchDiff) < 0.24 || a.railLockTimer <= 0) {
              a.railLockTimer = 0;
              a.railCooldown = 1.4;
              const toCx = (center - a.x) / (Math.hypot(center - a.x, center - a.y) || 1);
              const toCy = (center - a.y) / (Math.hypot(center - a.x, center - a.y) || 1);
              a.vx = toCx * 14.5;
              a.vy = toCy * 14.5;
              spawnBurst(a.x, a.y, theme.accentHex, '#00F5FF', 16);
            }
          } else if (Math.abs(distC + a.r * 0.65 - railR) < 10 && a.railCooldown <= 0) {
            // Conectar suavemente como dos engranajes sin rebote brusco
            a.railLockTimer = 0.42 + Math.random() * 0.28;
            a.railTheta = theta;
            a.railDir = spinDir;
            a.boost = 100;
            a.boosting = true;
            a.attackTimer = Math.max(a.attackTimer, 2.2);
            a.attackPower = Math.min(8.0, +(a.attackPower + 0.8).toFixed(2));

            spawnBurst(a.x, a.y, theme.accentHex, '#FFE600', 14);
            sim.floatingTexts.push({
              x: a.x,
              y: a.y - 14,
              text: `¡XTREME DASH! ATK x${a.attackPower.toFixed(1)}`,
              color: '#FFE600',
              life: 0.9,
            });
            if (!raffleMutedRef.current) getRaffleAudio().playImpact(0.85, true);
          }

          const maxD = stadiumR - a.r * 0.6;
          if (a.railLockTimer <= 0 && distC > maxD) {
            const nx = (a.x - center) / distC;
            const ny = (a.y - center) / distC;
            a.x = center + nx * maxD;
            a.y = center + ny * maxD;
            // Deslizar tangencialmente en lugar de rebotar en seco
            const radialVel = a.vx * nx + a.vy * ny;
            if (radialVel > 0) {
              a.vx -= radialVel * nx;
              a.vy -= radialVel * ny;
            }
          }
        }

        // Choques entre Beyblades en el estadio (aplican el multiplicador de ataque del riel)
        for (let i = 0; i < aliveTops.length; i++) {
          for (let j = i + 1; j < aliveTops.length; j++) {
            const a = aliveTops[i];
            const b = aliveTops[j];
            if (!a.alive || !b.alive) continue;
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy) || 1;
            const minDist = a.r + b.r;
            if (dist < minDist) {
              const nx = dx / dist;
              const ny = dy / dist;
              const overlap = (minDist - dist) / 2;
              a.x -= nx * overlap;
              a.y -= ny * overlap;
              b.x += nx * overlap;
              b.y += ny * overlap;

              const rvx = b.vx - a.vx;
              const rvy = b.vy - a.vy;
              const rel = rvx * nx + rvy * ny;
              if (rel < 0) {
                const aBoosted = a.attackTimer > 0 || a.boosting;
                const bBoosted = b.attackTimer > 0 || b.boosting;
                const impulse = Math.min(13, Math.max(4.5, -rel * 1.18));
                a.vx -= nx * impulse * (bBoosted ? 1.3 : 1.0);
                a.vy -= ny * impulse * (bBoosted ? 1.3 : 1.0);
                b.vx += nx * impulse * (aBoosted ? 1.3 : 1.0);
                b.vy += ny * impulse * (aBoosted ? 1.3 : 1.0);

                const dmgToB = (16 + impulse * 3.2) * (a.attackPower || 1) * (aBoosted ? 1.45 : 1);
                const dmgToA = (16 + impulse * 3.2) * (b.attackPower || 1) * (bBoosted ? 1.45 : 1);
                a.hp -= dmgToA;
                b.hp -= dmgToB;

                const sx = (a.x + b.x) / 2;
                const sy = (a.y + b.y) / 2;
                const heavy = aBoosted || bBoosted || impulse > 7.5 || aliveTops.length === 2;
                const sparkCount = aliveTops.length === 2 ? 28 : heavy ? 16 : 8;
                spawnBurst(sx, sy, a.color, b.color, sparkCount);
                if (heavy) {
                  sim.shake = Math.min(9, sim.shake + 3.2);
                  sim.shockwaves.push({
                    x: sx,
                    y: sy,
                    r: 8,
                    maxR: 48,
                    life: 0.32,
                    color: aBoosted ? a.color : b.color,
                  });
                }
                if (!raffleMutedRef.current) {
                  getRaffleAudio().playImpact(Math.min(1, impulse / 10), heavy);
                }

                if (b.hp <= 0 && b.alive) {
                  b.alive = false;
                  spawnBurst(b.x, b.y, b.color, '#FFFFFF', 20);
                  setRaffleLastElim(`${a.name} sacó a ${b.name}`);
                  sim.floatingTexts.push({ x: b.x, y: b.y - 12, text: '¡KO!', color: '#FF1E42', life: 0.9 });
                  if (!raffleMutedRef.current) getRaffleAudio().playKnockout();
                }
                if (a.hp <= 0 && a.alive) {
                  a.alive = false;
                  spawnBurst(a.x, a.y, a.color, '#FFFFFF', 20);
                  setRaffleLastElim(`${b.name} sacó a ${a.name}`);
                  sim.floatingTexts.push({ x: a.x, y: a.y - 12, text: '¡KO!', color: '#FF1E42', life: 0.9 });
                  if (!raffleMutedRef.current) getRaffleAudio().playKnockout();
                }
              }
            }
          }
        }

        for (let i = 0; i < sim.tops.length; i++) {
          const t = sim.tops[i];
          if (t.alive && t.hp <= 0) {
            t.alive = false;
            spawnBurst(t.x, t.y, t.color, '#FFFFFF', 14);
            setRaffleLastElim(`${t.name} (sin estamina)`);
            if (!raffleMutedRef.current) getRaffleAudio().playKnockout();
          }
        }
      }

      const remaining = sim.tops.filter((t) => t.alive);
      setRaffleElapsed(Math.floor(sim.elapsed));
      setRaffleAliveCount(remaining.length);
      if (remaining.length === 2) {
        setRaffleFinalDuel([
          {
            id: remaining[0].id,
            name: remaining[0].name,
            color: remaining[0].color,
            hp: Math.max(0, Math.round(remaining[0].hp)),
            maxHp: Math.max(1, Math.round(remaining[0].maxHp || 10000)),
          },
          {
            id: remaining[1].id,
            name: remaining[1].name,
            color: remaining[1].color,
            hp: Math.max(0, Math.round(remaining[1].hp)),
            maxHp: Math.max(1, Math.round(remaining[1].maxHp || 10000)),
          },
        ]);
      } else {
        setRaffleFinalDuel(null);
      }

      ctx.save();
      if (sim.shake > 0.2) {
        ctx.translate((Math.random() - 0.5) * sim.shake, (Math.random() - 0.5) * sim.shake);
      }

      ctx.clearRect(-12, -12, size + 24, size + 24);

      // Carcasa exterior estilo Beystadium Beyblade X (4 esquinas / bolsillos)
      ctx.save();
      ctx.fillStyle = '#07090d';
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let k = 0; k < 8; k++) {
        const ang = (k * Math.PI) / 4 + Math.PI / 8;
        const rad = k % 2 === 0 ? stadiumR + 22 : stadiumR + 12;
        const px = center + Math.cos(ang) * rad;
        const py = center + Math.sin(ang) * rad;
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Bolsillos de las 4 esquinas (Over / Xtreme Zones)
      for (let c = 0; c < 4; c++) {
        const cAng = (c * Math.PI) / 2 + Math.PI / 4;
        const px = center + Math.cos(cAng) * (stadiumR + 2);
        const py = center + Math.sin(cAng) * (stadiumR + 2);
        ctx.fillStyle = '#020305';
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, py, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
      ctx.restore();

      // Plato cóncavo interior del estadio
      const grad = ctx.createRadialGradient(center, center, 16, center, center, stadiumR + 4);
      grad.addColorStop(0, '#141821');
      grad.addColorStop(0.65, '#0b0d13');
      grad.addColorStop(1, '#040508');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(center, center, stadiumR + 2, 0, Math.PI * 2);
      ctx.fill();

      // Líneas interiores del plato Beyblade X
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(center, center, stadiumR * 0.56, 0, Math.PI * 2);
      ctx.stroke();

      // Borde exterior transparente/metálico
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(center, center, stadiumR, 0, Math.PI * 2);
      ctx.stroke();

      // RIEL DENTADO XTREME LINE (con la muesca superior en V como en la foto)
      ctx.save();
      ctx.strokeStyle = theme.accentHex;
      ctx.shadowColor = theme.accentHex;
      ctx.shadowBlur = 10;
      ctx.lineWidth = 7;
      ctx.beginPath();
      const steps = 180;
      for (let s = 0; s <= steps; s++) {
        const ang = (s / steps) * Math.PI * 2 - Math.PI;
        const rr = getXtremeRailRadius(ang);
        const rx = center + Math.cos(ang) * rr;
        const ry = center + Math.sin(ang) * rr;
        if (s === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.stroke();

      // Dientes del riel (engranaje Xtreme Line)
      ctx.shadowBlur = 0;
      ctx.strokeStyle = '#090b0f';
      ctx.lineWidth = 4;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      for (let s = 0; s <= steps; s++) {
        const ang = (s / steps) * Math.PI * 2 - Math.PI;
        const rr = getXtremeRailRadius(ang) - 1.5;
        const rx = center + Math.cos(ang) * rr;
        const ry = center + Math.sin(ang) * rr;
        if (s === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Marca BEYBLADE X en la parte inferior del estadio
      ctx.save();
      ctx.font = '900 10px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillText('BEYBLADE X', center, center + stadiumR - 24);
      ctx.restore();

      sim.shockwaves = sim.shockwaves.filter((w) => w.life > 0);
      sim.shockwaves.forEach((w) => {
        w.life -= dt;
        w.r += (w.maxR - w.r) * Math.min(1, dt * 10);
        ctx.save();
        ctx.strokeStyle = w.color;
        ctx.lineWidth = 3 * Math.max(0.2, w.life * 2);
        ctx.globalAlpha = Math.max(0, w.life * 2.2);
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      });

      sim.sparks = sim.sparks.filter((s) => s.life > 0);
      sim.sparks.forEach((s) => {
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.96;
        s.vy *= 0.96;
        s.life -= dt;
        ctx.fillStyle = s.color;
        ctx.globalAlpha = Math.max(0, s.life * 2.4);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size || 2.2, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      remaining.forEach((t) => {
        t.trail.forEach((pt, idx) => {
          ctx.save();
          ctx.fillStyle = pt.boost ? '#00F5FF' : t.color;
          ctx.globalAlpha = Math.max(0, (idx / t.trail.length) * pt.life * 2.0);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, t.r * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });

        const isAttacking = t.attackTimer > 0;
        const isBoosting = t.boosting;
        const hasBitBeast = t.bitBeastAuraTimer > 0;

        ctx.save();
        ctx.translate(t.x, t.y);

        // Aura de fuego intenso (x2 más grande, sin tapar el Beyblade en el centro)
        if (hasBitBeast && t.bitBeastColor) {
          ctx.save();
          ctx.globalAlpha = Math.min(0.95, t.bitBeastAuraTimer * 0.35 + 0.55);

          // Llamas exteriores (grandes, orgánicas y parpadeantes)
          const outerFlames = 14;
          for (let f = 0; f < outerFlames; f++) {
            const fAng = (f / outerFlames) * Math.PI * 2 + now * 0.014;
            const flicker = 10 + Math.sin(now * 0.04 + f * 2.1) * 10;
            const baseR = t.r + 1;
            const tipR = t.r + 28 + flicker;
            const spread = 0.28;

            ctx.fillStyle = t.bitBeastColor;
            ctx.shadowColor = t.bitBeastColor;
            ctx.shadowBlur = 24;
            ctx.beginPath();
            ctx.moveTo(Math.cos(fAng - spread) * baseR, Math.sin(fAng - spread) * baseR);
            ctx.quadraticCurveTo(
              Math.cos(fAng + 0.16) * ((baseR + tipR) * 0.58),
              Math.sin(fAng + 0.16) * ((baseR + tipR) * 0.58),
              Math.cos(fAng) * tipR,
              Math.sin(fAng) * tipR
            );
            ctx.quadraticCurveTo(
              Math.cos(fAng - 0.16) * ((baseR + tipR) * 0.58),
              Math.sin(fAng - 0.16) * ((baseR + tipR) * 0.58),
              Math.cos(fAng + spread) * baseR,
              Math.sin(fAng + spread) * baseR
            );
            ctx.closePath();
            ctx.fill();
          }

          // Llamas interiores brillantes (núcleo de fuego blanco/dorado)
          const innerFlames = 10;
          for (let f = 0; f < innerFlames; f++) {
            const fAng = (f / innerFlames) * Math.PI * 2 - now * 0.02;
            const flicker = 6 + Math.sin(now * 0.055 + f * 1.4) * 6;
            const baseR = t.r;
            const tipR = t.r + 14 + flicker;
            const spread = 0.22;

            ctx.fillStyle = '#FFFFFF';
            ctx.globalAlpha = 0.55;
            ctx.beginPath();
            ctx.moveTo(Math.cos(fAng - spread) * baseR, Math.sin(fAng - spread) * baseR);
            ctx.quadraticCurveTo(
              Math.cos(fAng + 0.1) * ((baseR + tipR) * 0.55),
              Math.sin(fAng + 0.1) * ((baseR + tipR) * 0.55),
              Math.cos(fAng) * tipR,
              Math.sin(fAng) * tipR
            );
            ctx.quadraticCurveTo(
              Math.cos(fAng - 0.1) * ((baseR + tipR) * 0.55),
              Math.sin(fAng - 0.1) * ((baseR + tipR) * 0.55),
              Math.cos(fAng + spread) * baseR,
              Math.sin(fAng + spread) * baseR
            );
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }

        if (isBoosting) {
          const pulse = 1 + Math.sin(now * 0.032) * 0.16;
          ctx.save();
          ctx.strokeStyle = '#00F5FF';
          ctx.lineWidth = 3;
          ctx.shadowColor = '#00F5FF';
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.arc(0, 0, (t.r + 9) * pulse, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        } else if (isAttacking) {
          const pulse = 1 + Math.sin(now * 0.025) * 0.16;
          ctx.save();
          ctx.strokeStyle = t.color;
          ctx.lineWidth = 3;
          ctx.shadowColor = t.color;
          ctx.shadowBlur = 16;
          ctx.beginPath();
          ctx.arc(0, 0, (t.r + 10) * pulse, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, t.r + 3, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = t.color;
        ctx.beginPath();
        ctx.arc(0, 0, t.r + 3, -Math.PI / 2, -Math.PI / 2 + (Math.max(0, t.hp) / (t.maxHp || 10000)) * Math.PI * 2);
        ctx.stroke();

        ctx.rotate(t.spinAngle);
        ctx.fillStyle = isAttacking ? '#1a0b12' : '#090b0f';
        ctx.strokeStyle = isBoosting ? '#00F5FF' : isAttacking ? '#FFFFFF' : t.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, t.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = isBoosting ? '#00F5FF' : t.color;
        ctx.beginPath();
        ctx.moveTo(0, -t.r + 3);
        ctx.lineTo(5, 0);
        ctx.lineTo(0, t.r - 3);
        ctx.lineTo(-5, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        // Barra de Turbo arriba del Beyblade (siempre visible, igual que en la carrera)
        const barW = 28;
        ctx.fillStyle = 'rgba(0,0,0,0.75)';
        ctx.fillRect(t.x - barW / 2, t.y - t.r - 9, barW, 3.5);
        ctx.fillStyle = isBoosting ? '#FFE600' : t.boost >= 10 ? '#00F5FF' : '#52525b';
        ctx.fillRect(t.x - barW / 2, t.y - t.r - 9, (barW * Math.max(0, Math.min(100, t.boost))) / 100, 3.5);

        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        const label = t.attackPower > 1.05 ? `${rNameWithAtk(t)}` : t.name;
        ctx.fillStyle = 'rgba(4,5,7,0.88)';
        ctx.fillText(label, t.x + 1, t.y - t.r - (isAttacking || isBoosting ? 15 : 12));
        ctx.fillStyle = isBoosting ? '#00F5FF' : isAttacking ? t.color : '#FFFFFF';
        ctx.fillText(label, t.x, t.y - t.r - (isAttacking || isBoosting ? 16 : 13));
      });

      function rNameWithAtk(top) {
        return `${top.name} [x${top.attackPower.toFixed(1)}]`;
      }

      sim.floatingTexts = sim.floatingTexts.filter((ft) => ft.life > 0);
      sim.floatingTexts.forEach((ft) => {
        ft.life -= dt;
        ft.y -= dt * 26;
        ctx.save();
        ctx.font = '900 11px sans-serif';
        ctx.textAlign = 'center';
        ctx.globalAlpha = Math.max(0, ft.life);
        ctx.fillStyle = '#000000';
        ctx.fillText(ft.text, ft.x + 1, ft.y + 1);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      });

      ctx.restore();

      if (remaining.length <= 1) {
        stopRaffleLoop();
        setRaffleRunning(false);
        setRaffleFinalDuel(null);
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
  // RANKING TABLE (15 COLUMNAS ORDENABLES)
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

  const handleSort = (key) => {
    setSortConfig((prev) =>
      prev.key === key ? { key, dir: prev.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }
    );
  };

  const handleBeySort = (key) => {
    setBeySortConfig((prev) =>
      prev.key === key ? { key, dir: prev.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }
    );
  };

  const beyRankingRows = useMemo(() => {
    const rows = [];
    players.forEach((p) => {
      const statsObj = p.beyStats || {};
      Object.values(statsObj).forEach((st) => {
        const totalPts =
          (st.spin || 0) * 1 +
          (st.over || 0) * 2 +
          (st.burst || 0) * 2 +
          (st.xtreme || 0) * 3 +
          (st.xzero || 0) * 3 +
          (st.auto || 0) * 1;
        rows.push({
          id: `${p.id}__${st.beyLabel}`,
          beyLabel: st.beyLabel,
          playerId: p.id,
          playerName: p.name,
          wins: st.wins || 0,
          losses: st.losses || 0,
          spin: st.spin || 0,
          over: st.over || 0,
          burst: st.burst || 0,
          xtreme: st.xtreme || 0,
          xzero: st.xzero || 0,
          auto: st.auto || 0,
          totalPts,
        });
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

  const SortIcon = ({ col }) => {
    if (sortConfig.key !== col) return null;
    return sortConfig.dir === 'desc' ? (
      <ArrowDown className="w-3 h-3 inline ml-0.5" />
    ) : (
      <ArrowUp className="w-3 h-3 inline ml-0.5" />
    );
  };

  const BeySortIcon = ({ col }) => {
    if (beySortConfig.key !== col) return null;
    return beySortConfig.dir === 'desc' ? (
      <ArrowDown className="w-3 h-3 inline ml-0.5" />
    ) : (
      <ArrowUp className="w-3 h-3 inline ml-0.5" />
    );
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'bladers', label: 'Bladers', icon: Users },
    { id: 'tournaments', label: 'Torneos', icon: Swords },
    { id: 'ranking', label: 'Ranking', icon: Trophy },
    { id: 'sorteos', label: 'Sorteos', icon: Gift },
    { id: 'bans', label: 'Baneos', icon: Ban },
  ];

  const activeBlader = players.find((p) => p.id === selectedBladerId) || null;
  const filteredBladers = players.filter(
    (p) =>
      p.name.toLowerCase().includes(bladerSearch.toLowerCase()) ||
      (p.combo || '').toLowerCase().includes(bladerSearch.toLowerCase())
  );

  const groupAMatches = useMemo(
    () => (activeTournament?.matches || []).filter((m) => m.stage === 'group' && m.group === 'A'),
    [activeTournament]
  );
  const groupBMatches = useMemo(
    () => (activeTournament?.matches || []).filter((m) => m.stage === 'group' && m.group === 'B'),
    [activeTournament]
  );
  const top8Matches = useMemo(
    () => (activeTournament?.matches || []).filter((m) => m.stage === 'top8' || m.stage === 'final'),
    [activeTournament]
  );
  const standingsA = useMemo(
    () => computeGroupStandings(activeTournament?.groups?.A || [], groupAMatches, playersMap),
    [activeTournament, groupAMatches, playersMap]
  );
  const standingsB = useMemo(
    () => computeGroupStandings(activeTournament?.groups?.B || [], groupBMatches, playersMap),
    [activeTournament, groupBMatches, playersMap]
  );
  const pendingA = groupAMatches.filter((m) => m.status !== 'completed').length;
  const pendingB = groupBMatches.filter((m) => m.status !== 'completed').length;
  const totalPendingPhase1 = pendingA + pendingB;
  const phase1Complete = groupAMatches.length + groupBMatches.length > 0 && totalPendingPhase1 === 0;
  const hasTop8Generated = top8Matches.length > 0;

  const calendarMonthLabel = new Date(calendarMonth.year, calendarMonth.month, 1).toLocaleDateString('es-MX', {
    month: 'long',
    year: 'numeric',
  });

  const calendarKeyDates = useMemo(() => {
    const { year, month } = calendarMonth;
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const list = [];
    for (let d = 1; d <= daysInMonth; d++) {
      const dateObj = new Date(year, month, d);
      const dow = dateObj.getDay(); // 0 = Domingo, 4 = Jueves
      if (dow === 4 || dow === 0) {
        const key = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        list.push({
          key,
          dayNum: String(d).padStart(2, '0'),
          weekday: dow === 4 ? 'JUEVES' : 'DOMINGO',
          label: `${dow === 4 ? 'Jueves' : 'Domingo'} ${String(d).padStart(2, '0')}`,
        });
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
    setCalendarEvents((prev) => ({
      ...prev,
      [selectedCalDate]: {
        time: calEventTime.trim() || '17:00',
        desc: calEventDesc.trim(),
      },
    }));
    showToast('Evento guardado en el calendario');
  };

  const handleDeleteCalendarEvent = (dateKey) => {
    setCalendarEvents((prev) => {
      const next = { ...prev };
      delete next[dateKey];
      return next;
    });
    if (dateKey === selectedCalDate) setCalEventDesc('');
    showToast('Evento eliminado');
  };

  const handleSaveBanPollOptions = (e) => {
    e.preventDefault();
    setBanVoteOptions((prev) =>
      prev.map((opt, idx) => ({
        ...opt,
        name: (banDraftNames[idx] || '').trim() || `Opción ${idx + 1}`,
      }))
    );
    setBanVotedIds([]);
    showToast('Opciones de votación actualizadas (votos reiniciados)');
  };

  const handleVoteBanOption = (optionId) => {
    if (banVotedIds.includes(optionId)) {
      setBanVoteOptions((prev) =>
        prev.map((opt) =>
          opt.id === optionId ? { ...opt, votes: Math.max(0, (opt.votes || 0) - 1) } : opt
        )
      );
      setBanVotedIds((prev) => prev.filter((id) => id !== optionId));
      showToast('Voto eliminado');
      return;
    }
    setBanVoteOptions((prev) =>
      prev.map((opt) => (opt.id === optionId ? { ...opt, votes: (opt.votes || 0) + 1 } : opt))
    );
    setBanVotedIds((prev) => [...prev, optionId]);
    showToast('Voto registrado');
  };

  const totalBanVotes = useMemo(
    () => banVoteOptions.reduce((acc, opt) => acc + (opt.votes || 0), 0),
    [banVoteOptions]
  );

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
              await setDoc(doc(db, 'league_media', 'banned_photo'), {
                dataUrl,
                updatedAt: new Date().toISOString(),
              });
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
      <div
        className="w-full py-3 px-4 flex items-center justify-center relative"
        style={{
          background: `radial-gradient(ellipse at center, ${theme.accentGlow} 0%, #030406 68%)`,
        }}
      >
        <BeybladeXLogo className="h-8 sm:h-9" />
        {/* Raya luminosa sutil difuminada en ambas orillas igual a la referencia */}
        <div
          className="absolute bottom-0 left-4 right-4 h-[1px] pointer-events-none"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${theme.accentHex}33 20%, ${theme.accentHex}CC 50%, ${theme.accentHex}33 80%, transparent 100%)`,
            boxShadow: `0 0 10px ${theme.accentHex}66`,
          }}
        />
      </div>

      {/* CABECERA */}
      <header className="sticky top-0 z-30 bg-[#030406]/95 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-3.5 py-2.5 space-y-2.5">
          <div className="flex items-center gap-3">
            <GDLEmblem logoUrl={leagueLogo} theme={theme} onClick={() => logoInputRef.current?.click()} />
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-black text-white tracking-tight truncate">
                GAMA DELTA LEAGUE
              </h1>
              <p className={`text-[10px] font-black tracking-widest uppercase truncate ${theme.accentText}`}>
                BEYBLADE X OFFICIAL CIRCUIT
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 max-w-[190px]">
              <select
                value={themeId}
                onChange={(e) => setThemeId(e.target.value)}
                className="w-full appearance-none pl-3 pr-7 py-2 rounded-xl bg-[#0b0d12] border border-white/10 text-xs font-bold text-white focus:outline-none"
              >
                {Object.values(THEMES).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-400 pointer-events-none absolute right-2.5 top-2.5" />
            </div>

            <button
              type="button"
              onClick={handleExportData}
              className="p-2 rounded-xl bg-[#0b0d12] border border-white/10 hover:border-white/25 text-zinc-300 shrink-0"
              title="Exportar respaldo JSON"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab((prev) => (prev === 'calendar' ? 'dashboard' : 'calendar'))}
              className={`p-2 rounded-xl border shrink-0 transition ${
                activeTab === 'calendar'
                  ? theme.primaryBtn
                  : 'bg-[#0b0d12] border-white/10 hover:border-white/25 text-zinc-300'
              }`}
              title="Calendario de Torneos"
            >
              <Calendar className="w-4 h-4" />
            </button>

            {isAdmin && (
              <button
                type="button"
                onClick={() => setRoleManagerOpen(true)}
                className="p-2 rounded-xl bg-[#0b0d12] border border-white/10 hover:border-white/25 text-zinc-300 shrink-0"
                title="Gestionar Rangos (Juez / Admin)"
              >
                <Shield className={`w-4 h-4 ${theme.accentText}`} />
              </button>
            )}

            {currentUser ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="ml-auto px-2.5 py-2 rounded-xl bg-[#0b0d12] border border-white/10 hover:border-white/25 text-[11px] font-black text-white inline-flex items-center gap-1.5 shrink-0"
                title={`Cerrar sesión (${currentUser.email})`}
              >
                <span className={`px-1.5 py-0.5 rounded-md border text-[9px] uppercase ${theme.badgeBg}`}>
                  {userRole}
                </span>
                <LogOut className="w-3.5 h-3.5 text-zinc-400" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleGoogleSignIn}
                className={`ml-auto px-3 py-2 rounded-xl text-[11px] font-black inline-flex items-center gap-1.5 shrink-0 ${theme.primaryBtn}`}
              >
                <LogIn className="w-3.5 h-3.5" />
                Entrar
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-3.5 pt-4 space-y-4">
        {/* ======================== CALENDARIO (JUEVES Y DOMINGO) ======================== */}
        {activeTab === 'calendar' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 flex items-center justify-between gap-2 ${theme.cardBg}`}>
              <button
                type="button"
                onClick={() =>
                  setCalendarMonth((prev) =>
                    prev.month === 0
                      ? { year: prev.year - 1, month: 11 }
                      : { year: prev.year, month: prev.month - 1 }
                  )
                }
                className="p-2 rounded-xl bg-[#07080b] border border-white/10 text-zinc-300 hover:text-white"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="text-center">
                <h2 className="text-sm sm:text-base font-black text-white capitalize">
                  {calendarMonthLabel}
                </h2>
                <p className={`text-[10px] font-black uppercase tracking-widest ${theme.accentText}`}>
                  Jueves & Domingo · {calendarKeyDates.length} fechas
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setCalendarMonth((prev) =>
                    prev.month === 11
                      ? { year: prev.year + 1, month: 0 }
                      : { year: prev.year, month: prev.month + 1 }
                  )
                }
                className="p-2 rounded-xl bg-[#07080b] border border-white/10 text-zinc-300 hover:text-white"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className={`rounded-2xl border overflow-hidden divide-y divide-white/[0.08] ${theme.cardBg}`}>
              {calendarKeyDates.map((d) => {
                const ev = calendarEvents[d.key];
                const isSelected = selectedCalDate === d.key;
                return (
                  <button
                    key={d.key}
                    type="button"
                    onClick={() => {
                      setSelectedCalDate(d.key);
                      setCalEventTime(ev?.time || '17:00');
                      setCalEventDesc(ev?.desc || '');
                    }}
                    className={`w-full flex items-stretch text-left transition ${
                      isSelected ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="w-20 sm:w-24 shrink-0 flex items-center justify-center py-5 px-2 border-r border-white/15">
                      <span className={`text-3xl sm:text-4xl font-black leading-none ${isSelected ? theme.accentText : 'text-zinc-300'}`}>
                        {d.dayNum}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 py-4 px-4 flex flex-col justify-center gap-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-black tracking-wider text-white">
                          {d.weekday}
                        </span>
                        {ev?.time && (
                          <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg border ${theme.badgeBg}`}>
                            {ev.time}
                          </span>
                        )}
                      </div>
                      {ev?.desc ? (
                        <p className="text-sm sm:text-base font-black text-white leading-snug">
                          {ev.desc}
                        </p>
                      ) : (
                        <p className="text-xs text-zinc-500">
                          Sin torneo programado · Toca para agregar descripción y horario
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleSaveCalendarEvent} className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <h3 className="text-sm font-black text-white flex items-center gap-2">
                <Calendar className={`w-4 h-4 ${theme.accentText}`} />
                Configurar Evento
              </h3>
              {!isAdmin && (
                <p className="text-[11px] font-bold text-amber-400">
                  Solo el Admin puede modificar el calendario.
                </p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">¿Para qué día?</label>
                  <select
                    value={selectedCalDate}
                    onChange={(e) => {
                      const k = e.target.value;
                      setSelectedCalDate(k);
                      const ev = calendarEvents[k];
                      setCalEventTime(ev?.time || '17:00');
                      setCalEventDesc(ev?.desc || '');
                    }}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                  >
                    {calendarKeyDates.map((d) => (
                      <option key={d.key} value={d.key}>
                        {d.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-zinc-400">Hora del evento</label>
                  <input
                    type="time"
                    value={calEventTime}
                    onChange={(e) => setCalEventTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                  />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-zinc-400">Descripción del torneo</label>
                <input
                  value={calEventDesc}
                  onChange={(e) => setCalEventDesc(e.target.value)}
                  placeholder="Ej. Copa Gama Delta · Formato Dos Etapas"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={!isAdmin}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed ${theme.primaryBtn}`}
                >
                  <Save className="w-4 h-4" />
                  Guardar Evento
                </button>
                {isAdmin && calendarEvents[selectedCalDate] && (
                  <button
                    type="button"
                    onClick={() => handleDeleteCalendarEvent(selectedCalDate)}
                    className="px-4 py-2.5 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs font-black text-rose-400 inline-flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Borrar
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* ======================== DASHBOARD ======================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            <div
              className="rounded-3xl p-6 space-y-4 relative overflow-hidden border"
              style={{
                background: dashboardHeroImage
                  ? 'linear-gradient(160deg, rgba(9,16,23,0.55) 0%, rgba(5,8,13,0.72) 100%)'
                  : `linear-gradient(160deg, ${theme.accentSoft} 0%, #091017 42%, #05080d 100%)`,
                borderColor: theme.accentBorder,
                boxShadow: `0 0 14px ${theme.accentSoft}`,
              }}
            >
              {/* Fondo de ganadores con difuminado negro + color de tema (al tocar la foto se abre el modal del Campeón) */}
              {dashboardHeroImage && (
                <>
                  <img
                    src={dashboardHeroImage}
                    alt="Ganadores del torneo"
                    className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-90"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `linear-gradient(180deg, rgba(3,4,6,0.06) 0%, rgba(5,8,13,0.12) 38%, ${theme.accentSoft} 62%, ${theme.accentGlow} 100%)`,
                    }}
                  />
                  {/* Área táctil limpia sin botones que tapen la cara */}
                  {isAdmin && (
                    <button
                      type="button"
                      onClick={handleOpenChampionModal}
                      className="absolute inset-0 z-[5] w-full h-full cursor-pointer bg-transparent"
                      title="Toca para cambiar la foto y nombre del campeón"
                      aria-label="Editar foto y nombre del campeón"
                    />
                  )}
                </>
              )}

              <div className="relative z-10 flex items-center justify-between gap-3 pointer-events-none">
                <div className="pointer-events-auto">
                  <GDLEmblem logoUrl={leagueLogo} theme={theme} size="lg" onClick={() => logoInputRef.current?.click()} />
                </div>
                {!dashboardHeroImage && isAdmin && (
                  <button
                    type="button"
                    onClick={handleOpenChampionModal}
                    className="pointer-events-auto px-3.5 py-2 rounded-xl bg-black/60 backdrop-blur-sm border border-white/15 hover:border-white/35 text-[11px] font-black text-white inline-flex items-center gap-1.5 transition"
                  >
                    <Upload className={`w-3.5 h-3.5 ${theme.accentText}`} />
                    Foto ganadores
                  </button>
                )}
              </div>
              <div className="relative z-10 flex flex-col items-start gap-2 pointer-events-none">
                <span className={`px-3 py-1 rounded-full border text-[10px] font-black tracking-widest uppercase ${theme.badgeBg}`}>
                  CIRCUITO OFICIAL
                </span>

                <div className="w-full flex items-start justify-between gap-3 flex-nowrap">
                  <BeybladeXLogo className="h-5 sm:h-6 shrink-0" />

                  {championName && (
                    <button
                      type="button"
                      onClick={() => isAdmin && handleOpenChampionModal()}
                      className={`pointer-events-auto ml-auto shrink-0 flex flex-col items-end text-right transition ${isAdmin ? 'hover:opacity-90 cursor-pointer' : 'cursor-default'}`}
                      title={isAdmin ? 'Toca para editar el campeón' : 'Campeón actual'}
                    >
                      <div className="flex items-center gap-1.5 h-5 sm:h-6">
                        <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 drop-shadow-[0_0_12px_rgba(251,191,36,0.95)] shrink-0" />
                        <span
                          className="text-base sm:text-xl font-black tracking-[0.12em] uppercase leading-none bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent"
                          style={{ filter: 'drop-shadow(0 0 10px rgba(251,191,36,0.6))' }}
                        >
                          CAMPEÓN
                        </span>
                      </div>
                      <span
                        className="text-lg sm:text-2xl font-black text-white tracking-wide leading-tight mt-0.5"
                        style={{ textShadow: '0 2px 12px rgba(0,0,0,0.9)' }}
                      >
                        {championName}
                      </span>
                    </button>
                  )}
                </div>
              </div>
              <h2 className="relative z-10 text-[22px] sm:text-3xl font-black tracking-tight text-white whitespace-nowrap pointer-events-none">
                GAMA DELTA <span className={theme.accentText}>LEAGUE</span>
              </h2>
              <p className="relative z-10 text-xs sm:text-sm text-zinc-300 leading-relaxed pointer-events-none">
                Torneos Dos Etapas (Grupos + Top 8 Bo3), Modo Juez con Xtreme Zero (+3), Auto Over/Xtreme (+1), control automático de 3 faltas y perfiles individuales con gráfica de estilo y Deck visual.
              </p>
              <div className="relative z-10 flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setActiveTab('tournaments')}
                  className={`py-3 px-5 rounded-xl text-sm font-black inline-flex items-center justify-center gap-2 ${theme.primaryBtn}`}
                >
                  <Swords className="w-4 h-4" />
                  Gestionar Torneos
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
                <p className="text-[10px] font-black uppercase text-zinc-400">BLADERS ACTIVOS</p>
                <p className="text-2xl font-black text-white mt-1">{players.length}</p>
              </div>
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
                <p className="text-[10px] font-black uppercase text-zinc-400">TORNEOS</p>
                <p className="text-2xl font-black text-white mt-1">{tournaments.length}</p>
              </div>
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
                <p className="text-[10px] font-black uppercase text-zinc-400">PARTIDAS JUGADAS</p>
                <p className="text-2xl font-black text-white mt-1">{history.length}</p>
              </div>
              <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
                <p className="text-[10px] font-black uppercase text-zinc-400">LÍDER ELO</p>
                <p className={`text-lg font-black mt-1 truncate ${theme.accentText}`}>
                  {rankingRows[0]?.name || '—'}
                </p>
              </div>
            </div>

            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Crown className={`w-4 h-4 ${theme.accentText}`} />
                  Podio Actual
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveTab('ranking')}
                  className={`text-[11px] font-black ${theme.accentText}`}
                >
                  Ver Ranking Completo
                </button>
              </div>
              <div className="space-y-2">
                {rankingRows.slice(0, 3).map((b, i) => (
                  <div
                    key={b.id}
                    className="rounded-xl bg-[#07080b] border border-white/[0.06] px-3 py-2.5 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0 border"
                        style={{ borderColor: theme.accentHex, background: '#0b0d12' }}
                      >
                        {getInitials(b.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-black text-white truncate">
                          #{i + 1} {b.name}
                        </p>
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

        {/* ======================== BLADERS ======================== */}
        {activeTab === 'bladers' && !activeBlader && (
          <div className="space-y-4">
            <form onSubmit={handleRegisterBlader} className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewEntityType('blader')}
                  className={`py-2 rounded-xl border text-xs font-black transition ${
                    newEntityType === 'blader' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'
                  }`}
                >
                  Blader
                </button>
                <button
                  type="button"
                  onClick={() => setNewEntityType('team')}
                  className={`py-2 rounded-xl border text-xs font-black transition ${
                    newEntityType === 'team' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'
                  }`}
                >
                  Equipo
                </button>
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-zinc-400 block">
                  {newEntityType === 'team' ? 'Nombre del Equipo' : 'Nombre del Blader'}
                </label>
                <input
                  value={newBladerName}
                  onChange={(e) => setNewBladerName(e.target.value)}
                  placeholder={newEntityType === 'team' ? 'Ej. Team Gama Delta' : 'Ej. Shadow Delta'}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                />
              </div>
              {newEntityType === 'blader' && (
                <>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-zinc-400 block">Combo</label>
                    <input
                      value={newBladerCombo}
                      onChange={(e) => setNewBladerCombo(e.target.value)}
                      placeholder="Ej. Dran Buster 1-60A"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[11px] font-bold text-zinc-400 block">Poder Lanzamiento</label>
                    <input
                      type="number"
                      value={newBladerPower}
                      onChange={(e) => setNewBladerPower(e.target.value)}
                      placeholder="Ej. 10500"
                      className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                    />
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={() => newPhotoInputRef.current?.click()}
                className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-bold text-zinc-300 inline-flex items-center justify-center gap-2"
              >
                <Upload className="w-3.5 h-3.5" />
                {newBladerPhoto
                  ? 'Foto seleccionada'
                  : newEntityType === 'team'
                  ? 'Logo del Equipo (Opcional)'
                  : 'Foto Opcional'}
              </button>
              <button
                type="submit"
                className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}
              >
                <Plus className="w-4 h-4" />
                {newEntityType === 'team' ? 'Registrar Equipo' : 'Registrar'}
              </button>
            </form>

            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <h3 className="text-sm font-black text-white">Directorio de Bladers</h3>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-3" />
                <input
                  value={bladerSearch}
                  onChange={(e) => setBladerSearch(e.target.value)}
                  placeholder="Buscar por nombre, combo o estilo..."
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                />
              </div>
              <div className="space-y-2">
                {filteredBladers.map((b) => {
                  const rankPos = rankingRows.findIndex((r) => r.id === b.id) + 1;
                  const { dominant } = getPlaystyleBreakdown(b);
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => {
                        setSelectedBladerId(b.id);
                        setEditPowerVal(String(b.lp || 0));
                      }}
                      className="w-full rounded-2xl bg-[#07080b] border border-white/[0.06] hover:border-white/20 p-3 flex items-center justify-between gap-3 text-left transition"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-black text-white overflow-hidden shrink-0 border-2"
                          style={{ borderColor: theme.accentHex, background: '#0b0d12' }}
                        >
                          {b.avatarUrl ? (
                            <img src={b.avatarUrl} alt={b.name} className="w-full h-full object-cover" />
                          ) : (
                            getInitials(b.name)
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <p className="text-xs font-black text-white truncate">
                              #{rankPos} {b.name}
                            </p>
                            {b.isTeam && (
                              <span className="px-1.5 py-0.5 rounded-md bg-amber-500/20 border border-amber-400/40 text-[9px] font-black text-amber-300 shrink-0">
                                EQUIPO
                              </span>
                            )}
                          </div>
                          <p className="text-[10px] text-zinc-500 truncate">{b.combo || 'Combo por definir'}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className={`text-[10px] font-black ${theme.accentText}`}>{b.elo} Elo</span>
                            <span className="text-[10px] font-bold text-zinc-400">{b.lp || 0} LP</span>
                            <span
                              className="px-2 py-0.5 rounded-full text-[9px] font-black border"
                              style={{
                                color: dominant.color,
                                borderColor: `${dominant.color}55`,
                                backgroundColor: `${dominant.color}18`,
                              }}
                            >
                              {dominant.label}
                            </span>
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
                <button
                  type="button"
                  onClick={() => setSelectedBladerId(null)}
                  className="px-3 py-2 rounded-xl bg-[#0b0d12] border border-white/10 hover:border-white/25 text-xs font-bold text-white inline-flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Volver
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteBlader(activeBlader.id)}
                  className="px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs font-bold text-rose-400 inline-flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Eliminar
                </button>
              </div>

              <div className={`relative overflow-hidden rounded-3xl border p-5 flex flex-col items-center text-center space-y-3 ${theme.cardBg}`}>
                {/* Logo de categoría en grande difuminado como fondo */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
                  <BeybladeTypeLogo
                    type={dominant.label}
                    color={dominant.color}
                    className="w-72 h-72 sm:w-80 sm:h-80 opacity-[0.16] blur-[2px] scale-110"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'radial-gradient(circle at center, rgba(11,13,18,0.12) 0%, rgba(11,13,18,0.72) 72%, rgba(11,13,18,0.92) 100%)',
                    }}
                  />
                </div>

                <input
                  ref={avatarInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleUploadBladerAvatar(e, activeBlader.id)}
                />
                <div
                  className="relative z-10 w-24 h-24 rounded-full flex items-center justify-center text-2xl font-black text-white overflow-hidden border-2"
                  style={{ borderColor: theme.accentHex, background: '#07080b', boxShadow: `0 0 22px ${theme.accentGlow}` }}
                >
                  {activeBlader.avatarUrl ? (
                    <img src={activeBlader.avatarUrl} alt={activeBlader.name} className="w-full h-full object-cover" />
                  ) : (
                    getInitials(activeBlader.name)
                  )}
                </div>
                <div className="relative z-10">
                  <h2 className="text-xl font-black text-white">{activeBlader.name}</h2>
                  <p className="text-xs text-zinc-400">{activeBlader.combo || 'Combo por definir'}</p>
                </div>
                <span
                  className="relative z-10 px-3.5 py-1.5 rounded-full text-[11px] font-black border inline-flex items-center gap-1.5"
                  style={{
                    color: dominant.color,
                    borderColor: `${dominant.color}55`,
                    backgroundColor: `${dominant.color}18`,
                  }}
                >
                  <BeybladeTypeLogo type={dominant.label} color={dominant.color} className="w-4 h-4" />
                  Blader de {dominant.label}
                </span>
                <button
                  type="button"
                  onClick={() => avatarInputRef.current?.click()}
                  className="relative z-10 w-full py-2.5 rounded-xl bg-[#07080b]/90 border border-white/10 text-xs font-bold text-white inline-flex items-center justify-center gap-2"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Cambiar Foto de Perfil
                </button>

                <div className="relative z-10 w-full pt-2 space-y-1.5 text-left">
                  <label className="text-[10px] font-black uppercase text-zinc-400">Poder de Lanzamiento</label>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={editPowerVal}
                      onChange={(e) => setEditPowerVal(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-[#07080b]/90 border border-white/10 text-xs text-white"
                    />
                    <button
                      type="button"
                      onClick={() => handleSaveBladerPower(activeBlader.id)}
                      className={`px-4 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 ${theme.primaryBtn}`}
                    >
                      <Save className="w-3.5 h-3.5" />
                      Guardar
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}>
                  <p className="text-[10px] font-bold text-zinc-400">Puesto</p>
                  <p className="text-xl font-black text-white">#{rankPos}</p>
                </div>
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}>
                  <p className="text-[10px] font-bold text-zinc-400">Elo</p>
                  <p className={`text-xl font-black ${theme.accentText}`}>{activeBlader.elo}</p>
                </div>
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}>
                  <p className="text-[10px] font-bold text-zinc-400">V-D / Win Rate</p>
                  <p className="text-sm font-black text-white">
                    {activeBlader.wins}-{activeBlader.losses} ({winPct}%)
                  </p>
                </div>
                <div className={`rounded-2xl border p-3.5 ${theme.cardBg}`}>
                  <p className="text-[10px] font-bold text-zinc-400">Total / Contra / Faltas</p>
                  <p className="text-sm font-black text-white">
                    {activeBlader.pf} / {activeBlader.pc} / {activeBlader.fouls}
                  </p>
                </div>
              </div>

              <div className={`rounded-2xl border p-5 space-y-4 ${theme.cardBg}`}>
                <h3 className="text-sm font-black text-white">Gráfica de Estilo de Juego</h3>
                <PlaystyleDonutChart player={activeBlader} />
              </div>

              <div className={`rounded-2xl border p-5 space-y-3 ${theme.cardBg}`}>
                <h3 className="text-sm font-black text-white">Desglose de Remates</h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { label: 'Spin', val: activeBlader.spin },
                    { label: 'Over', val: activeBlader.over },
                    { label: 'Burst', val: activeBlader.burst },
                    { label: 'Xtreme', val: activeBlader.xtreme },
                    { label: 'Xtreme Zero', val: activeBlader.xzero },
                    { label: 'Auto Over/Xtreme', val: activeBlader.auto },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl bg-[#07080b] border border-white/[0.06] p-3">
                      <p className="text-[10px] font-bold text-zinc-400">{item.label}</p>
                      <p className="text-lg font-black text-white">{item.val}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* RESUMEN DE RENDIMIENTO DE SUS BEYBLADES */}
              <div className={`rounded-2xl border p-5 space-y-3 ${theme.cardBg}`}>
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Trophy className={`w-4 h-4 ${theme.accentText}`} />
                  Rendimiento de sus Beyblades
                </h3>
                {Object.keys(activeBlader.beyStats || {}).length === 0 ? (
                  <p className="text-xs text-zinc-400">
                    Aún no hay rondas registradas en el Modo Juez para los Beyblades de {activeBlader.name}.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {Object.values(activeBlader.beyStats).map((st) => {
                      const totalPts =
                        (st.spin || 0) * 1 +
                        (st.over || 0) * 2 +
                        (st.burst || 0) * 2 +
                        (st.xtreme || 0) * 3 +
                        (st.xzero || 0) * 3 +
                        (st.auto || 0) * 1;
                      return (
                        <div
                          key={st.beyLabel}
                          className="rounded-xl bg-[#07080b] border border-white/[0.06] p-3 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-black text-white truncate">{st.beyLabel}</p>
                            <span className={`text-[11px] font-black shrink-0 ${theme.accentText}`}>
                              {totalPts} pts
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold text-zinc-400">
                            <span className="text-emerald-400">V: {st.wins || 0}</span>
                            <span className="text-rose-400">D: {st.losses || 0}</span>
                            <span>Spin: {st.spin || 0}</span>
                            <span>Over: {st.over || 0}</span>
                            <span>Burst: {st.burst || 0}</span>
                            <span>Xtreme: {st.xtreme || 0}</span>
                            {(st.xzero || 0) > 0 && <span>X.Zero: {st.xzero}</span>}
                            {(st.auto || 0) > 0 && <span>Auto: {st.auto}</span>}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className={`rounded-2xl border p-5 space-y-4 ${theme.cardBg}`}>
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Shield className={`w-4 h-4 ${theme.accentText}`} />
                    Deck de Torneo (3 Beyblade X)
                  </h3>
                </div>
                {(() => {
                  // Calcular win rate de cada combo del Deck usando beyStats del jugador (o global de la liga como respaldo)
                  const normalizeCombo = (blade, ratchet, bit) =>
                    `${blade || ''} ${ratchet || ''} ${bit || ''}`.trim().toLowerCase().replace(/\s+/g, ' ');

                  const deckSlots = activeBlader.deck || DEFAULT_DECK();
                  const personalStats = Object.values(activeBlader.beyStats || {});
                  const globalStats = players.flatMap((p) => Object.values(p.beyStats || {}));

                  const slotBreakdowns = deckSlots.map((slot) => {
                    const key = normalizeCombo(slot.blade, slot.ratchet, slot.bit);
                    const personalMatches = personalStats.filter(
                      (st) => (st.beyLabel || '').trim().toLowerCase().replace(/\s+/g, ' ') === key
                    );
                    const usedGlobal = personalMatches.length === 0;
                    const pool = usedGlobal
                      ? globalStats.filter(
                          (st) => (st.beyLabel || '').trim().toLowerCase().replace(/\s+/g, ' ') === key
                        )
                      : personalMatches;

                    const wins = pool.reduce((acc, st) => acc + (st.wins || 0), 0);
                    const losses = pool.reduce((acc, st) => acc + (st.losses || 0), 0);
                    const total = wins + losses;
                    const winRate = total > 0 ? Math.round((wins / total) * 100) : null;
                    return { slot, wins, losses, total, winRate, usedGlobal };
                  });

                  const withData = slotBreakdowns.filter((s) => s.winRate !== null);
                  const deckWinProb =
                    withData.length > 0
                      ? Math.round(withData.reduce((acc, s) => acc + s.winRate, 0) / withData.length)
                      : null;

                  const probColor =
                    deckWinProb === null
                      ? '#71717a'
                      : deckWinProb >= 65
                      ? '#22C55E'
                      : deckWinProb >= 45
                      ? '#F59E0B'
                      : '#EF4444';

                  return (
                    <div className="rounded-2xl bg-[#07080b] border border-white/10 p-3.5 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                            Probabilidad de Victoria con este Deck
                          </p>
                          <p className="text-[10px] text-zinc-500">
                            {withData.length === 0
                              ? 'Juega más partidas en Modo Juez para calcular con datos reales.'
                              : `Basado en ${withData.length}/3 Beyblades con historial en el ranking.`}
                          </p>
                        </div>
                        <span className="text-xl font-black shrink-0" style={{ color: probColor }}>
                          {deckWinProb !== null ? `${deckWinProb}%` : '—'}
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-zinc-900 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${deckWinProb ?? 0}%`, backgroundColor: probColor }}
                        />
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 pt-0.5">
                        {slotBreakdowns.map((s, idx) => (
                          <div
                            key={idx}
                            className="rounded-lg bg-[#0b0d12] border border-white/[0.06] px-2 py-1.5 text-center"
                          >
                            <p className="text-[9px] font-black text-zinc-500 uppercase">#{idx + 1}</p>
                            <p className="text-xs font-black text-white">
                              {s.winRate !== null ? `${s.winRate}%` : 'Sin datos'}
                            </p>
                            {s.total > 0 && (
                              <p className="text-[9px] text-zinc-500">
                                {s.wins}V-{s.losses}D{s.usedGlobal ? ' · Liga' : ''}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
                <div className="space-y-3">
                  {(activeBlader.deck || DEFAULT_DECK()).map((slot, idx) => (
                    <div key={idx} className="rounded-2xl bg-[#07080b] border border-white/[0.06] p-3.5 space-y-2">
                      <p className="text-[10px] font-black uppercase text-zinc-400">COMBO #{idx + 1}</p>
                      <BeybladePartPreview bladeName={slot.blade} ratchetName={slot.ratchet} bitName={slot.bit} />
                      <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                        <input
                          type="text"
                          value={slot.blade}
                          onChange={(e) => handleUpdateDeckSlot(activeBlader.id, idx, 'blade', e.target.value)}
                          placeholder="Blade"
                          className="px-2 py-1.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white placeholder:text-zinc-500"
                        />
                        <input
                          type="text"
                          value={slot.ratchet}
                          onChange={(e) => handleUpdateDeckSlot(activeBlader.id, idx, 'ratchet', e.target.value)}
                          placeholder="Ratchet"
                          className="px-2 py-1.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white placeholder:text-zinc-500"
                        />
                        <input
                          type="text"
                          value={slot.bit}
                          onChange={(e) => handleUpdateDeckSlot(activeBlader.id, idx, 'bit', e.target.value)}
                          placeholder="Bit"
                          className="px-2 py-1.5 rounded-lg bg-[#0b0d12] border border-white/10 text-white placeholder:text-zinc-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {/* ======================== TORNEOS (DOS ETAPAS MEJORADO) ======================== */}
        {activeTab === 'tournaments' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              {!isJudgeOrAdmin && (
                <div className="rounded-xl bg-amber-500/10 border border-amber-500/35 px-3 py-2 flex items-center gap-2 text-[11px] font-bold text-amber-300">
                  <Lock className="w-3.5 h-3.5 shrink-0" />
                  Solo los usuarios con rango Juez o Admin pueden crear torneos. Como Blader sí puedes entrar a cualquier partida y llevar el marcador.
                </div>
              )}
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-400">Nombre del Torneo</label>
                <input
                  value={tournamentName}
                  onChange={(e) => setTournamentName(e.target.value)}
                  disabled={!isJudgeOrAdmin}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white disabled:opacity-50"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-zinc-400">Formato</label>
                <select
                  value={tournamentFormat}
                  onChange={(e) => setTournamentFormat(e.target.value)}
                  disabled={!isJudgeOrAdmin}
                  className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white disabled:opacity-50"
                >
                  <option value="two-stage">Dos Etapas (Grupos + Top 8 Bo3)</option>
                  <option value="round-robin">Round Robin</option>
                  <option value="ko">Eliminación Directa</option>
                  <option value="double-elim">Doble Eliminación (Winners + Losers)</option>
                </select>
                <p className="text-[10px] text-zinc-400">Grupos: 1 a 5 pts · Top 8: Bo3 a 5 pts</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[11px] font-bold text-zinc-400">
                    Participantes ({tournamentSelectedIds.filter((id) => playersMap[id]).length}/{players.length})
                  </label>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => setTournamentSelectedIds(players.map((p) => p.id))}
                      className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-white"
                    >
                      Todos
                    </button>
                    <button
                      type="button"
                      onClick={() => setTournamentSelectedIds([])}
                      className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-zinc-400"
                    >
                      Ninguno
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-1">
                  {players.map((p) => {
                    const sel = tournamentSelectedIds.includes(p.id);
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() =>
                          setTournamentSelectedIds((prev) =>
                            prev.includes(p.id)
                              ? prev.filter((id) => id !== p.id)
                              : [...prev, p.id]
                          )
                        }
                        className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold transition ${
                          sel ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-500'
                        }`}
                      >
                        {p.name}
                        {p.isTeam ? ' (EQ)' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
              <button
                type="button"
                disabled={!isJudgeOrAdmin}
                onClick={handleCreateTournament}
                className={`w-full py-3 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed ${theme.primaryBtn}`}
              >
                {isJudgeOrAdmin ? <Plus className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                {isJudgeOrAdmin ? 'Crear Torneo' : 'Crear Torneo (Solo Juez / Admin)'}
              </button>
            </div>

            {tournaments.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tournaments.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedTournamentId(t.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black border transition ${
                      activeTournament?.id === t.id
                        ? theme.primaryBtn
                        : 'bg-[#0b0d12] border-white/10 text-zinc-300'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            )}

            {activeTournament && activeTournament.format === 'two-stage' && (
              <div className="space-y-4">
                <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-lg font-black text-white">{activeTournament.name}</h3>
                      <p className="text-[11px] text-zinc-400">
                        {activeTournament.matches.length} partidas programadas
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <button
                        type="button"
                        disabled={!phase1Complete && !hasTop8Generated}
                        onClick={() =>
                          hasTop8Generated
                            ? setTournamentStageTab('FINAL')
                            : handleAdvanceToTop8(
                                activeTournament.id,
                                standingsA.slice(0, 4).map((x) => x.id),
                                standingsB.slice(0, 4).map((x) => x.id)
                              )
                        }
                        className={`px-4 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 ${
                          hasTop8Generated || phase1Complete
                            ? theme.primaryBtn
                            : 'bg-zinc-900 border border-white/10 text-zinc-500 cursor-not-allowed'
                        }`}
                      >
                        {hasTop8Generated ? (
                          <>
                            <Crown className="w-3.5 h-3.5" />
                            Fase Final (Top 8)
                          </>
                        ) : phase1Complete ? (
                          <>
                            <Unlock className="w-3.5 h-3.5" />
                            Pasar a la Fase Final
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        ) : (
                          <>
                            <Lock className="w-3.5 h-3.5" />
                            Pasar a la Fase Final
                          </>
                        )}
                      </button>
                      {!phase1Complete && !hasTop8Generated && (
                        <span className="text-[10px] font-bold text-amber-400 inline-flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          Faltan {totalPendingPhase1} partidas
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => setTournamentStageTab('A')}
                      className={`py-2.5 px-2 rounded-xl border text-center transition ${
                        tournamentStageTab === 'A'
                          ? theme.badgeBg
                          : 'bg-[#07080b] border-white/10 text-zinc-400'
                      }`}
                    >
                      <p className="text-xs font-black">Grupo A</p>
                      <p className="text-[9px]">{pendingA} pend.</p>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTournamentStageTab('B')}
                      className={`py-2.5 px-2 rounded-xl border text-center transition ${
                        tournamentStageTab === 'B'
                          ? theme.badgeBg
                          : 'bg-[#07080b] border-white/10 text-zinc-400'
                      }`}
                    >
                      <p className="text-xs font-black">Grupo B</p>
                      <p className="text-[9px]">{pendingB} pend.</p>
                    </button>
                    <button
                      type="button"
                      disabled={!hasTop8Generated}
                      onClick={() => hasTop8Generated && setTournamentStageTab('FINAL')}
                      className={`py-2.5 px-2 rounded-xl border text-center transition ${
                        !hasTop8Generated
                          ? 'bg-[#07080b] border-white/5 text-zinc-600 cursor-not-allowed'
                          : tournamentStageTab === 'FINAL'
                          ? theme.badgeBg
                          : 'bg-[#07080b] border-white/10 text-zinc-400'
                      }`}
                    >
                      <p className="text-xs font-black">Fase Final</p>
                      <p className="text-[9px]">{hasTop8Generated ? 'Top 8 Bo3' : 'Bloqueada'}</p>
                    </button>
                  </div>
                </div>

                {(tournamentStageTab === 'A' || tournamentStageTab === 'B') && (
                  <div className="space-y-4">
                    <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                      <div className="px-4 py-2.5 border-b border-white/[0.08] flex items-center justify-between">
                        <h4 className="text-xs font-black text-white">
                          Posiciones · Grupo {tournamentStageTab}
                        </h4>
                        <span className="text-[10px] font-black text-emerald-400 uppercase">
                          Top 4 clasifican
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-[11px] text-left">
                          <thead className="bg-black/50 text-zinc-400 uppercase text-[10px]">
                            <tr>
                              <th className="py-2 px-3">#</th>
                              <th className="py-2 px-3">Blader</th>
                              <th className="py-2 px-2 text-center">PJ</th>
                              <th className="py-2 px-2 text-center">V</th>
                              <th className="py-2 px-2 text-center">D</th>
                              <th className="py-2 px-2 text-center">PF</th>
                              <th className="py-2 px-2 text-center">Dif</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-white/[0.05]">
                            {(tournamentStageTab === 'A' ? standingsA : standingsB).map((row, idx) => (
                              <tr key={row.id} className={idx < 4 ? 'bg-emerald-500/[0.05]' : ''}>
                                <td className="py-2 px-3 font-black">{idx + 1}</td>
                                <td className="py-2 px-3 font-bold text-white">{row.name}</td>
                                <td className="py-2 px-2 text-center text-zinc-400">{row.pj}</td>
                                <td className="py-2 px-2 text-center font-black text-emerald-400">{row.wins}</td>
                                <td className="py-2 px-2 text-center text-rose-400">{row.losses}</td>
                                <td className="py-2 px-2 text-center">{row.pf}</td>
                                <td className="py-2 px-2 text-center font-bold">
                                  {row.diff > 0 ? `+${row.diff}` : row.diff}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      {(tournamentStageTab === 'A' ? groupAMatches : groupBMatches).map((m) => {
                        const done = m.status === 'completed';
                        return (
                          <div
                            key={m.id}
                            className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}
                          >
                            <div className="min-w-0">
                              <p className="text-[10px] font-black uppercase text-zinc-500">
                                GRUPO {m.group}
                              </p>
                              <p className="text-xs font-black text-white truncate">
                                {playersMap[m.player1Id]?.name || 'Blader 1'} vs{' '}
                                {playersMap[m.player2Id]?.name || 'Blader 2'}
                              </p>
                              <p className="text-[10px] text-zinc-400">
                                {done
                                  ? `Final: ${m.score1} - ${m.score2} pts`
                                  : 'Pendiente · 1 partida a 5 pts'}
                              </p>
                            </div>
                            {done ? (
                              <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300 shrink-0">
                                Cerrada
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleOpenJudge(activeTournament.id, m.id)}
                                className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 shrink-0 ${theme.primaryBtn}`}
                              >
                                <Play className="w-3.5 h-3.5" />
                                Juez
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {tournamentStageTab === 'FINAL' && (
                  <div className="space-y-2.5">
                    {top8Matches.map((m) => {
                      const done = m.status === 'completed';
                      return (
                        <div
                          key={m.id}
                          className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}
                        >
                          <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase text-amber-400">
                              {m.roundLabel}
                            </p>
                            <p className="text-xs font-black text-white truncate">
                              {playersMap[m.player1Id]?.name || 'Blader 1'} vs{' '}
                              {playersMap[m.player2Id]?.name || 'Blader 2'}
                            </p>
                            <p className="text-[10px] text-zinc-400">
                              {done
                                ? `Final: Sets ${m.sets1 ?? 0}-${m.sets2 ?? 0} (${m.score1}-${m.score2})`
                                : 'Pendiente · Bo3 a 5 pts'}
                            </p>
                          </div>
                          {done ? (
                            <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300 shrink-0">
                              Cerrada
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOpenJudge(activeTournament.id, m.id)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 shrink-0 ${theme.primaryBtn}`}
                            >
                              <Play className="w-3.5 h-3.5" />
                              Juez
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {activeTournament &&
              (activeTournament.format === 'round-robin' ||
                activeTournament.format === 'ko' ||
                activeTournament.format === 'double-elim') && (
                <div className="space-y-3">
                  <div className={`rounded-2xl border p-4 ${theme.cardBg}`}>
                    <h3 className="text-lg font-black text-white">{activeTournament.name}</h3>
                    <p className="text-[11px] text-zinc-400">
                      {activeTournament.format === 'double-elim'
                        ? 'Doble Eliminación (Winners Bracket)'
                        : activeTournament.format === 'ko'
                        ? 'Eliminación Directa'
                        : 'Round Robin'}{' '}
                      · {activeTournament.matches.length} partidas
                    </p>
                  </div>
                  <div className="space-y-2.5">
                    {activeTournament.matches.map((m) => {
                      const done = m.status === 'completed';
                      return (
                        <div
                          key={m.id}
                          className={`rounded-2xl border p-3.5 flex items-center justify-between gap-2 ${theme.cardBg}`}
                        >
                          <div className="min-w-0">
                            <p className="text-[10px] font-black uppercase text-amber-400">
                              {m.roundLabel}
                            </p>
                            <p className="text-xs font-black text-white truncate">
                              {playersMap[m.player1Id]?.name || 'Blader 1'} vs{' '}
                              {playersMap[m.player2Id]?.name || 'Blader 2'}
                            </p>
                            <p className="text-[10px] text-zinc-400">
                              {done
                                ? `Final: ${m.score1} - ${m.score2} pts`
                                : m.setsToWin >= 2
                                ? 'Pendiente · Bo3 a 5 pts'
                                : 'Pendiente · 1 partida a 5 pts'}
                            </p>
                          </div>
                          {done ? (
                            <span className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-white/10 text-[11px] font-bold text-zinc-300 shrink-0">
                              Cerrada
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleOpenJudge(activeTournament.id, m.id)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1 shrink-0 ${theme.primaryBtn}`}
                            >
                              <Play className="w-3.5 h-3.5" />
                              Juez
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
          </div>
        )}

        {/* ======================== RANKING (BLADERS Y BEYBLADES) ======================== */}
        {activeTab === 'ranking' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRankingView('bladers')}
                className={`py-2.5 rounded-xl border text-xs font-black transition ${
                  rankingView === 'bladers' ? theme.primaryBtn : 'bg-[#0b0d12] border-white/10 text-zinc-400'
                }`}
              >
                Ranking Bladers
              </button>
              <button
                type="button"
                onClick={() => setRankingView('beyblades')}
                className={`py-2.5 rounded-xl border text-xs font-black transition ${
                  rankingView === 'beyblades' ? theme.primaryBtn : 'bg-[#0b0d12] border-white/10 text-zinc-400'
                }`}
              >
                Ranking Beyblades
              </button>
            </div>

            {rankingView === 'bladers' ? (
              <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                <div className="px-4 py-3 border-b border-white/[0.08] space-y-1">
                  <h3 className="text-sm font-black text-white">Ranking Global Elo (K=32)</h3>
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    Total = (Spin×1) + (Over×2) + (Burst×2) + (Xtreme×3) + (X.Zero×3) + (Auto×1) · Faltas excluidas · Toca cualquier categoría para ordenar
                  </p>
                </div>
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
                        <th onClick={() => handleSort('pc')} className="py-2.5 px-2.5 text-center cursor-pointer text-zinc-300">CONTRA <SortIcon col="pc" /></th>
                        <th onClick={() => handleSort('fouls')} className="py-2.5 px-2.5 text-center cursor-pointer text-rose-400">FALTAS <SortIcon col="fouls" /></th>
                        <th onClick={() => handleSort('spin')} className="py-2.5 px-2.5 text-center cursor-pointer text-blue-400">SPIN <SortIcon col="spin" /></th>
                        <th onClick={() => handleSort('over')} className="py-2.5 px-2.5 text-center cursor-pointer text-amber-400">OVER <SortIcon col="over" /></th>
                        <th onClick={() => handleSort('burst')} className="py-2.5 px-2.5 text-center cursor-pointer text-red-400">BURST <SortIcon col="burst" /></th>
                        <th onClick={() => handleSort('xtreme')} className="py-2.5 px-2.5 text-center cursor-pointer text-purple-400">XTREME <SortIcon col="xtreme" /></th>
                        <th onClick={() => handleSort('xzero')} className="py-2.5 px-2.5 text-center cursor-pointer text-fuchsia-400">X.ZERO <SortIcon col="xzero" /></th>
                        <th onClick={() => handleSort('auto')} className="py-2.5 px-2.5 text-center cursor-pointer text-slate-300">AUTO <SortIcon col="auto" /></th>
                        <th onClick={() => handleSort('totalPts')} className="py-2.5 px-2.5 text-center cursor-pointer text-white">TOTAL <SortIcon col="totalPts" /></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05]">
                      {rankingRows.map((p, idx) => (
                        <tr key={p.id} className="hover:bg-white/[0.02]">
                          <td className="py-2.5 px-2.5 font-black text-zinc-400">{idx + 1}</td>
                          <td className="py-2.5 px-3 font-black text-white">{p.name}</td>
                          <td className="py-2.5 px-2.5 text-center font-black text-amber-400">{p.elo}</td>
                          <td className="py-2.5 px-2.5 text-center text-zinc-300">
                            {p.wins}-{p.losses}
                          </td>
                          <td className="py-2.5 px-2.5 text-center font-bold text-emerald-400">
                            {p.winPct}%
                          </td>
                          <td className="py-2.5 px-2.5 text-center text-cyan-400">{p.lp || 0}</td>
                          <td className="py-2.5 px-2.5 text-center text-zinc-300">{p.pc}</td>
                          <td className="py-2.5 px-2.5 text-center text-rose-400">{p.fouls}</td>
                          <td className="py-2.5 px-2.5 text-center text-blue-400">{p.spin}</td>
                          <td className="py-2.5 px-2.5 text-center text-amber-400">{p.over}</td>
                          <td className="py-2.5 px-2.5 text-center text-red-400">{p.burst}</td>
                          <td className="py-2.5 px-2.5 text-center text-purple-400">{p.xtreme}</td>
                          <td className="py-2.5 px-2.5 text-center text-fuchsia-400">{p.xzero}</td>
                          <td className="py-2.5 px-2.5 text-center text-slate-300">{p.auto}</td>
                          <td className="py-2.5 px-2.5 text-center font-black text-white">{p.totalPts}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className={`rounded-2xl border overflow-hidden ${theme.cardBg}`}>
                <div className="px-4 py-3 border-b border-white/[0.08] space-y-1">
                  <h3 className="text-sm font-black text-white">Ranking de Beyblades por Jugador</h3>
                  <p className="text-[10px] text-zinc-400 leading-relaxed">
                    Compara qué combo rinde mejor por cada Blader (Ej. Wizard Rod de EL MEME vs de VANTLER). Se llena automáticamente desde el Modo Juez.
                  </p>
                </div>
                {beyRankingRows.length === 0 ? (
                  <div className="p-6 text-center text-xs text-zinc-400">
                    Todavía no hay registros de Beyblades. Juega y guarda una partida en el Modo Juez para ver este ranking.
                  </div>
                ) : (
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
                          <th onClick={() => handleBeySort('auto')} className="py-2.5 px-2.5 text-center cursor-pointer text-slate-300">AUTO <BeySortIcon col="auto" /></th>
                          <th onClick={() => handleBeySort('totalPts')} className="py-2.5 px-2.5 text-center cursor-pointer text-white">TOTAL <BeySortIcon col="totalPts" /></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.05]">
                        {beyRankingRows.map((row, idx) => (
                          <tr key={row.id} className="hover:bg-white/[0.02]">
                            <td className="py-2.5 px-2.5 font-black text-zinc-400">{idx + 1}</td>
                            <td className="py-2.5 px-3 font-black text-white">{row.beyLabel}</td>
                            <td className="py-2.5 px-3 font-bold text-zinc-300">{row.playerName}</td>
                            <td className="py-2.5 px-2.5 text-center font-bold text-emerald-400">{row.wins}</td>
                            <td className="py-2.5 px-2.5 text-center font-bold text-rose-400">{row.losses}</td>
                            <td className="py-2.5 px-2.5 text-center text-blue-400">{row.spin}</td>
                            <td className="py-2.5 px-2.5 text-center text-amber-400">{row.over}</td>
                            <td className="py-2.5 px-2.5 text-center text-red-400">{row.burst}</td>
                            <td className="py-2.5 px-2.5 text-center text-purple-400">{row.xtreme}</td>
                            <td className="py-2.5 px-2.5 text-center text-fuchsia-400">{row.xzero}</td>
                            <td className="py-2.5 px-2.5 text-center text-slate-300">{row.auto}</td>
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

        {/* ======================== SORTEOS (BATALLA CAMPAL / CARRERA VERTICAL) ======================== */}
        {activeTab === 'sorteos' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    stopRaffleLoop();
                    setRaffleRunning(false);
                    setRaffleWinner(null);
                    setRaffleMode('battle');
                  }}
                  className={`py-2 rounded-xl border text-xs font-black ${
                    raffleMode === 'battle' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'
                  }`}
                >
                  Batalla Campal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    stopRaffleLoop();
                    setRaffleRunning(false);
                    setRaffleWinner(null);
                    setRaffleMode('race');
                  }}
                  className={`py-2 rounded-xl border text-xs font-black ${
                    raffleMode === 'race' ? theme.primaryBtn : 'bg-[#07080b] border-white/10 text-zinc-400'
                  }`}
                >
                  Carrera Vertical
                </button>
              </div>

              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-white flex items-center gap-2">
                  <Gift className={`w-4 h-4 ${theme.accentText}`} />
                  {raffleMode === 'race' ? 'Sorteos · Carrera Vertical' : 'Sorteos · Batalla Campal'} ({allRaffleParticipants.length})
                </h3>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setRaffleMuted((prev) => !prev)}
                    className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold inline-flex items-center gap-1 ${
                      raffleMuted
                        ? 'bg-rose-500/15 border-rose-500/35 text-rose-400'
                        : 'bg-[#07080b] border-white/10 text-white'
                    }`}
                    title={raffleMuted ? 'Activar sonido' : 'Silenciar sonido'}
                  >
                    {raffleMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    {raffleMuted ? 'Mute' : 'SFX'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setRaffleSelectedIds(players.map((p) => p.id))}
                    className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-white"
                  >
                    Todos
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRaffleSelectedIds([]);
                      setRaffleGuests([]);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[10px] font-bold text-zinc-400"
                  >
                    Limpiar
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <input
                  value={raffleGuestName}
                  onChange={(e) => setRaffleGuestName(e.target.value)}
                  placeholder="Invitado temporal..."
                  className="flex-1 px-3 py-2 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    const clean = raffleGuestName.trim();
                    if (!clean) return;
                    setRaffleGuests((prev) => [...prev, { id: `guest_${Date.now()}`, name: clean }]);
                    setRaffleGuestName('');
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-black ${theme.primaryBtn}`}
                >
                  <UserPlus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto">
                {players.map((p) => {
                  const sel = raffleSelectedIds.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() =>
                        setRaffleSelectedIds((prev) =>
                          prev.includes(p.id) ? prev.filter((id) => id !== p.id) : [...prev, p.id]
                        )
                      }
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${
                        sel ? theme.badgeBg : 'bg-[#07080b] border-white/10 text-zinc-500'
                      }`}
                    >
                      {p.name}
                    </button>
                  );
                })}
                {raffleGuests.map((g) => (
                  <span key={g.id} className={`px-2.5 py-1 rounded-lg border text-[11px] font-bold ${theme.badgeBg}`}>
                    {g.name}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={raffleMode === 'race' ? startRaceGame : startRaffleBattle}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-black inline-flex items-center justify-center gap-1.5 ${theme.primaryBtn}`}
                >
                  <Play className="w-4 h-4" />
                  {raffleRunning
                    ? 'Reiniciar'
                    : raffleMode === 'race'
                    ? 'Iniciar Carrera (~1 min)'
                    : 'Iniciar Batalla (~2 min)'}
                </button>
                {raffleRunning && (
                  <button
                    type="button"
                    onClick={toggleRafflePause}
                    className="px-4 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-black text-white inline-flex items-center gap-1"
                  >
                    {rafflePaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                    {rafflePaused ? 'Reanudar' : 'Pausar'}
                  </button>
                )}
              </div>
            </div>

            <div className={`rounded-2xl border p-4 flex flex-col items-center gap-3 ${theme.cardBg}`}>
              {raffleMode === 'battle' && raffleFinalDuel && raffleFinalDuel.length === 2 && (
                <div className="w-full rounded-xl bg-[#07080b] border border-white/15 p-3 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs font-black">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: raffleFinalDuel[0].color }}
                      />
                      <span className="text-white truncate">{raffleFinalDuel[0].name}</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black shrink-0 ${theme.badgeBg}`}>
                      VS
                    </span>
                    <div className="flex items-center gap-1.5 min-w-0 justify-end">
                      <span className="text-white truncate">{raffleFinalDuel[1].name}</span>
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: raffleFinalDuel[1].color }}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {raffleFinalDuel.map((f, idx) => {
                      const pct = Math.max(0, Math.min(100, (f.hp / f.maxHp) * 100));
                      return (
                        <div key={f.id} className="space-y-1">
                          <div className="w-full h-2.5 rounded-full bg-zinc-900 overflow-hidden border border-white/10">
                            <div
                              className="h-full transition-all duration-100"
                              style={{
                                width: `${pct}%`,
                                backgroundColor: pct > 50 ? '#22C55E' : pct > 25 ? '#F59E0B' : '#EF4444',
                                marginLeft: idx === 1 ? 'auto' : 0,
                              }}
                            />
                          </div>
                          <p className={`text-[10px] font-bold text-zinc-400 ${idx === 1 ? 'text-right' : 'text-left'}`}>
                            {f.hp.toLocaleString()} HP ({Math.round(pct)}%)
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="w-full grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-[#07080b] border border-white/[0.06] p-2">
                  <p className="text-[9px] font-bold text-zinc-500 uppercase">Tiempo</p>
                  <p className="text-sm font-black text-white">{raffleElapsed}s</p>
                </div>
                <div className="rounded-xl bg-[#07080b] border border-white/[0.06] p-2">
                  <p className="text-[9px] font-bold text-zinc-500 uppercase">Sobrevivientes</p>
                  <p className={`text-sm font-black ${theme.accentText}`}>{raffleAliveCount}</p>
                </div>
                <div className="rounded-xl bg-[#07080b] border border-white/[0.06] p-2">
                  <p className="text-[9px] font-bold text-zinc-500 uppercase">Último evento</p>
                  <p className="text-[10px] font-black text-rose-400 truncate">{raffleLastElim}</p>
                </div>
              </div>

              {raffleMode === 'battle' ? (
                <div
                  onDoubleClick={() => setRaffleFullscreen((prev) => !prev)}
                  title="Doble clic para pantalla grande"
                  className={
                    raffleFullscreen
                      ? 'fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out'
                      : 'relative w-full max-w-[440px] aspect-square flex items-center justify-center cursor-zoom-in'
                  }
                >
                  {raffleFullscreen && (
                    <button
                      type="button"
                      onClick={() => setRaffleFullscreen(false)}
                      className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-black text-white"
                    >
                      Salir (doble clic)
                    </button>
                  )}
                  <canvas
                    ref={raffleCanvasRef}
                    width={460}
                    height={460}
                    className={
                      raffleFullscreen
                        ? 'max-w-[92vmin] max-h-[92vmin] w-full h-full rounded-full'
                        : 'w-full h-full rounded-full'
                    }
                  />
                  {raffleWinner && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm rounded-full flex flex-col items-center justify-center p-6 text-center gap-3">
                      <Crown className={`w-12 h-12 ${theme.accentText}`} />
                      <p className="text-xs font-black uppercase text-zinc-400">Ganador del Sorteo</p>
                      <p className="text-2xl font-black text-white">{raffleWinner}</p>
                      <button
                        type="button"
                        onClick={startRaffleBattle}
                        className={`px-5 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}
                      >
                        Nuevo Sorteo
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div
                  onDoubleClick={() => setRaffleFullscreen((prev) => !prev)}
                  title="Doble clic para pantalla grande"
                  className={
                    raffleFullscreen
                      ? 'fixed inset-0 z-[80] bg-black/95 flex items-center justify-center p-4 cursor-zoom-out'
                      : 'relative w-full max-w-[540px] rounded-2xl overflow-hidden border border-white/10 bg-[#050609] cursor-zoom-in'
                  }
                >
                  {raffleFullscreen && (
                    <button
                      type="button"
                      onClick={() => setRaffleFullscreen(false)}
                      className="absolute top-4 right-4 z-10 px-3 py-1.5 rounded-xl bg-white/10 border border-white/20 text-xs font-black text-white"
                    >
                      Salir (doble clic)
                    </button>
                  )}
                  <canvas
                    ref={raceCanvasRef}
                    width={540}
                    height={600}
                    className={
                      raffleFullscreen
                        ? 'max-h-[92vh] max-w-[95vw] w-auto h-full block rounded-2xl border border-white/15'
                        : 'w-full h-auto block'
                    }
                  />
                  {raffleWinner && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center gap-3">
                      <Crown className={`w-12 h-12 ${theme.accentText}`} />
                      <p className="text-xs font-black uppercase text-zinc-400">Ganador de la Carrera</p>
                      <p className="text-2xl font-black text-white">{raffleWinner}</p>
                      <button
                        type="button"
                        onClick={startRaceGame}
                        className={`px-5 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}
                      >
                        Nueva Carrera
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ======================== BANEOS ======================== */}
        {activeTab === 'bans' && (
          <div className="space-y-4">
            <div className={`rounded-2xl border p-4 space-y-3 ${theme.cardBg}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-white flex items-center gap-2">
                    <Ban className={`w-4 h-4 ${theme.accentText}`} />
                    3 Beyblades Baneados
                  </h3>
                  <p className="text-[11px] text-zinc-400">
                    Sube la foto donde se muestran los 3 Beyblades baneados de la liga.
                  </p>
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => banPhotoInputRef.current?.click()}
                    className={`px-3.5 py-2 rounded-xl text-xs font-black inline-flex items-center gap-1.5 shrink-0 ${theme.primaryBtn}`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    {banPhotoUrl ? 'Cambiar Foto' : 'Subir Foto'}
                  </button>
                )}
              </div>

              {banPhotoUrl ? (
                <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#07080b]">
                  <img
                    src={banPhotoUrl}
                    alt="3 Beyblades baneados"
                    className="w-full max-h-80 object-cover"
                  />
                </div>
              ) : isAdmin ? (
                <button
                  type="button"
                  onClick={() => banPhotoInputRef.current?.click()}
                  className="w-full py-12 rounded-2xl border border-dashed border-white/15 bg-[#07080b] text-xs font-bold text-zinc-400 hover:text-white hover:border-white/30 transition"
                >
                  Toca aquí para subir la foto de los 3 Beyblades baneados
                </button>
              ) : (
                <div className="w-full py-10 rounded-2xl border border-white/10 bg-[#07080b] text-center text-xs text-zinc-500">
                  Aún no se ha subido la foto de los 3 Beyblades baneados.
                </div>
              )}
            </div>

            <div className={`rounded-2xl border p-4 space-y-4 ${theme.cardBg}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-black text-white">Votación de Baneos (3 Opciones)</h3>
                  <p className="text-[11px] text-zinc-400">
                    Cada jugador puede votar <strong className="text-white">1 sola vez por cada opción</strong> ({banVotedIds.length}/3 usados).
                  </p>
                </div>
                <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-black ${theme.badgeBg}`}>
                  {totalBanVotes} votos
                </span>
              </div>

              <div className="space-y-2.5">
                {banVoteOptions.map((opt, idx) => {
                  const alreadyVoted = banVotedIds.includes(opt.id);
                  const pct = totalBanVotes > 0 ? Math.round(((opt.votes || 0) / totalBanVotes) * 100) : 0;
                  return (
                    <div
                      key={opt.id}
                      className="rounded-2xl bg-[#07080b] border border-white/[0.08] p-3.5 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[10px] font-black uppercase text-zinc-500">Opción #{idx + 1}</p>
                          <p className="text-xs sm:text-sm font-black text-white truncate">{opt.name}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleVoteBanOption(opt.id)}
                          className={`px-3.5 py-2 rounded-xl text-xs font-black shrink-0 transition ${
                            alreadyVoted
                              ? 'bg-rose-500/15 border border-rose-500/35 text-rose-400 hover:bg-rose-500/25'
                              : theme.primaryBtn
                          }`}
                        >
                          {alreadyVoted ? 'Quitar voto' : 'Votar'}
                        </button>
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-zinc-400">
                          <span>{opt.votes || 0} votos</span>
                          <span className={theme.accentText}>{pct}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-zinc-900 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{ width: `${pct}%`, backgroundColor: theme.accentHex }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {isAdmin && (
                <form onSubmit={handleSaveBanPollOptions} className="pt-2 border-t border-white/[0.08] space-y-2.5">
                  <p className="text-[11px] font-black uppercase text-zinc-400">
                    Editar las 3 opciones de votación
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[0, 1, 2].map((idx) => (
                      <input
                        key={idx}
                        value={banDraftNames[idx] || ''}
                        onChange={(e) =>
                          setBanDraftNames((prev) => {
                            const next = [...prev];
                            next[idx] = e.target.value;
                            return next;
                          })
                        }
                        placeholder={`Opción ${idx + 1}`}
                        className="px-3 py-2 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                      />
                    ))}
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/15 hover:border-white/30 text-xs font-black text-white"
                  >
                    Guardar 3 Opciones y Reiniciar Votos
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ======================== MODO JUEZ ======================== */}
      {judgeSession && (
        <div className="fixed inset-0 z-50 bg-[#030406]/95 backdrop-blur-md overflow-y-auto p-3 sm:p-5">
          <div className="max-w-xl mx-auto space-y-3">
            <div className={`rounded-2xl border p-4 space-y-2 ${theme.cardBg}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[10px] font-black uppercase text-zinc-400">
                    {judgeSession.tournamentName} · {judgeSession.roundLabel}
                  </p>
                  <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full border text-[10px] font-black uppercase ${theme.badgeBg}`}>
                    {judgeSession.isTop8 ? 'TOP 8 · BO3 SETS A 5 PTS' : 'FASE DE GRUPOS · 1 PARTIDA A 5 PTS'}
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-[#07080b] border border-white/10 text-[10px] font-black text-amber-400">
                  TURNO #{(judgeSession.deckSlotIndex ?? 0) + 1} / 3
                </span>
              </div>
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={handleTriggerCoinFlip}
                  className="px-3.5 py-2 rounded-xl bg-[#07080b] border border-white/15 text-xs font-black text-white inline-flex items-center gap-1.5"
                >
                  <Coins className={`w-4 h-4 ${theme.accentText}`} />
                  Volado
                </button>
                <button
                  type="button"
                  onClick={() => setJudgeSession(null)}
                  className="px-3.5 py-2 rounded-xl bg-[#07080b] border border-white/15 text-xs font-bold text-zinc-300"
                >
                  Cancelar
                </button>
              </div>
            </div>

            {/* ORDEN DEL DECK (3 BEYBLADES POR JUGADOR) */}
            <div className={`rounded-2xl border p-3.5 space-y-3 ${judgeSession.deckOrderConfirmed ? 'bg-[#0b0d12] border-emerald-500/35' : 'bg-[#0b0d12] border-amber-500/50'}`}>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-black text-white">
                    {judgeSession.needsReorder
                      ? 'Se reacomodan los Beyblades'
                      : judgeSession.deckOrderConfirmed
                      ? `Orden confirmado · Jugando #${(judgeSession.deckSlotIndex ?? 0) + 1}`
                      : 'Acomoda el orden de los 3 Beyblades'}
                  </p>
                  <p className="text-[10px] text-zinc-400">
                    {judgeSession.deckOrderConfirmed
                      ? 'Los puntos se asignan solos al Beyblade en turno (Auto repite).'
                      : 'Usa ▲ / ▼ para ordenar y presiona LISTO para desbloquear los puntos.'}
                  </p>
                </div>
                {!judgeSession.deckOrderConfirmed && (
                  <button
                    type="button"
                    onClick={handleConfirmJudgeDeckOrder}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-black shrink-0 shadow-[0_0_16px_rgba(16,185,129,0.35)]"
                  >
                    LISTO
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { side: 1, id: judgeSession.p1Id, deck: judgeSession.deck1 || [] },
                  { side: 2, id: judgeSession.p2Id, deck: judgeSession.deck2 || [] },
                ].map((col) => (
                  <div key={col.side} className="space-y-1.5">
                    <p className="text-[10px] font-black uppercase text-zinc-400 truncate">
                      {playersMap[col.id]?.name || `Blader ${col.side}`}
                    </p>
                    {col.deck.map((bey, idx) => {
                      const isActive = judgeSession.deckOrderConfirmed && idx === (judgeSession.deckSlotIndex ?? 0);
                      return (
                        <div
                          key={idx}
                          className={`rounded-xl border px-2 py-1.5 flex items-center justify-between gap-1 text-[10px] ${
                            isActive
                              ? 'bg-emerald-500/15 border-emerald-400 text-white'
                              : 'bg-[#07080b] border-white/10 text-zinc-300'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="font-black text-amber-400 mr-1">{idx + 1}º</span>
                            <span className="font-bold truncate">
                              {bey.blade} {bey.ratchet} {bey.bit}
                            </span>
                          </div>
                          {!judgeSession.deckOrderConfirmed && (
                            <div className="flex flex-col shrink-0">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => handleMoveJudgeDeckSlot(col.side, idx, -1)}
                                className="p-0.5 text-zinc-400 hover:text-white disabled:opacity-25"
                              >
                                <ArrowUp className="w-3 h-3" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === col.deck.length - 1}
                                onClick={() => handleMoveJudgeDeckSlot(col.side, idx, 1)}
                                className="p-0.5 text-zinc-400 hover:text-white disabled:opacity-25"
                              >
                                <ArrowDown className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                { side: 1, id: judgeSession.p1Id, score: judgeSession.score1, sets: judgeSession.sets1, fouls: judgeSession.fouls1, totalF: judgeSession.totalFouls1 },
                { side: 2, id: judgeSession.p2Id, score: judgeSession.score2, sets: judgeSession.sets2, fouls: judgeSession.fouls2, totalF: judgeSession.totalFouls2 },
              ].map((pl) => (
                <div key={pl.side} className={`rounded-2xl border p-3 space-y-2.5 ${theme.cardBg}`}>
                  <div>
                    <p className="text-xs font-black text-white truncate">{playersMap[pl.id]?.name || 'Blader'}</p>
                    <p className="text-[10px] font-bold text-zinc-400">
                      F:{pl.fouls}/3 · Acum:{pl.totalF}
                      {judgeSession.isTop8 ? ` · Sets:${pl.sets}/2` : ''}
                    </p>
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

                  <button
                    type="button"
                    disabled={Boolean(judgeSession.winnerId)}
                    onClick={() => handleJudgeFoul(pl.side)}
                    className="w-full py-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-[11px] font-black text-rose-400 disabled:opacity-35"
                  >
                    Falta ({pl.fouls}/3)
                  </button>
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={!judgeSession.historyStack.length}
                onClick={handleUndoLastAction}
                className="flex-1 py-2.5 rounded-xl bg-[#0b0d12] border border-white/15 text-xs font-black text-zinc-300 inline-flex items-center justify-center gap-1.5 disabled:opacity-35"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Deshacer
              </button>
              {judgeSession.winnerId ? (
                <button
                  type="button"
                  onClick={handleCommitMatch}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}
                >
                  Guardar Resultado
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => handleManualClose(judgeSession.score1 >= judgeSession.score2 ? judgeSession.p1Id : judgeSession.p2Id)}
                  className="flex-1 py-2.5 rounded-xl bg-[#0b0d12] border border-white/15 text-xs font-black text-amber-400"
                >
                  Cerrar Partida
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================== MODAL GESTIÓN DE ROLES (SOLO ADMIN) ======================== */}
      {roleManagerOpen && isAdmin && (
        <div className="fixed inset-0 z-[65] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-md rounded-3xl border p-5 space-y-4 ${theme.cardBg}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Shield className={`w-5 h-5 ${theme.accentText}`} />
                <h3 className="text-sm font-black tracking-wider uppercase text-white">
                  Rangos de la Liga
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRoleManagerOpen(false)}
                className="px-2.5 py-1 rounded-lg bg-[#07080b] border border-white/10 text-[11px] font-bold text-zinc-400 hover:text-white"
              >
                Cerrar
              </button>
            </div>
            <p className="text-[11px] text-zinc-400 leading-relaxed">
              Los <strong className="text-white">Bladers</strong> pueden editar su perfil y llevar puntos/faltas en partidas. Los <strong className="text-white">Jueces</strong> además pueden armar torneos.
            </p>
            <form onSubmit={handleAssignUserRole} className="space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="email"
                  value={roleEmailInput}
                  onChange={(e) => setRoleEmailInput(e.target.value)}
                  placeholder="correo@gmail.com"
                  className="sm:col-span-2 px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs text-white"
                />
                <select
                  value={roleDraftValue}
                  onChange={(e) => setRoleDraftValue(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-bold text-white"
                >
                  <option value="juez">Juez</option>
                  <option value="admin">Admin</option>
                  <option value="blader">Blader</option>
                </select>
              </div>
              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}
              >
                Asignar Rango
              </button>
            </form>

            {/* LISTA PERMANENTE DE JUECES ACTIVOS */}
            <div className="space-y-2 pt-2 border-t border-white/[0.08]">
              {(() => {
                const judgesList = Object.entries(roleDirectory).filter(
                  ([, role]) => String(role).toLowerCase() === 'juez'
                );
                return (
                  <>
                    <div className="flex items-center justify-between">
                      <h4 className="text-[11px] font-black uppercase tracking-wider text-white">
                        Jueces Activos
                      </h4>
                      <span className={`px-2 py-0.5 rounded-md border text-[10px] font-black ${theme.badgeBg}`}>
                        {judgesList.length}
                      </span>
                    </div>
                    <div className="space-y-2 max-h-40 overflow-y-auto">
                      {judgesList.length === 0 ? (
                        <p className="text-[11px] text-zinc-500 text-center py-2.5 rounded-xl bg-[#07080b] border border-white/5">
                          Aún no hay jueces agregados.
                        </p>
                      ) : (
                        judgesList.map(([email]) => (
                          <div
                            key={email}
                            className="flex items-center justify-between gap-2 rounded-xl bg-[#07080b] border border-emerald-500/30 px-3 py-2"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-white truncate">{email}</p>
                              <span className="text-[10px] font-black uppercase text-emerald-400">
                                JUEZ OFICIAL
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemoveUserRole(email)}
                              className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400"
                              title="Quitar rango de juez"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))
                      )}
                    </div>
                  </>
                );
              })()}
            </div>

            <div className="space-y-2 max-h-36 overflow-y-auto pt-2 border-t border-white/[0.08]">
              <h4 className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
                Otros Rangos Asignados
              </h4>
              {Object.entries(roleDirectory).filter(([, role]) => String(role).toLowerCase() !== 'juez').length === 0 ? (
                <p className="text-[11px] text-zinc-500 text-center py-2">
                  Sin otros correos asignados.
                </p>
              ) : (
                Object.entries(roleDirectory)
                  .filter(([, role]) => String(role).toLowerCase() !== 'juez')
                  .map(([email, role]) => (
                    <div
                      key={email}
                      className="flex items-center justify-between gap-2 rounded-xl bg-[#07080b] border border-white/10 px-3 py-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-white truncate">{email}</p>
                        <span className={`text-[10px] font-black uppercase ${theme.accentText}`}>
                          {role}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveUserRole(email)}
                        className="p-1.5 rounded-lg bg-rose-500/15 border border-rose-500/35 text-rose-400"
                        title="Quitar rango"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================== MODAL CAMPEÓN DASHBOARD ======================== */}
      {championModalOpen && (
        <div className="fixed inset-0 z-[65] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveChampion}
            className={`w-full max-w-sm rounded-3xl border p-5 space-y-4 ${theme.cardBg}`}
          >
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-black tracking-wider uppercase text-white">
                Campeón del Torneo
              </h3>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-zinc-400 block">
                Foto de ganadores
              </label>
              <button
                type="button"
                onClick={() => dashboardHeroInputRef.current?.click()}
                className="w-full py-3 rounded-xl bg-[#07080b] border border-white/15 hover:border-white/30 text-xs font-black text-white inline-flex items-center justify-center gap-2"
              >
                <Upload className={`w-4 h-4 ${theme.accentText}`} />
                {draftChampionImage ? 'Cambiar foto seleccionada' : 'Subir foto de ganadores'}
              </button>
              {draftChampionImage && (
                <img
                  src={draftChampionImage}
                  alt="Vista previa"
                  className="w-full h-32 object-cover rounded-xl border border-white/10"
                />
              )}
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-zinc-400 block">
                ¿Quién ganó el torneo?
              </label>
              <input
                value={draftChampionName}
                onChange={(e) => setDraftChampionName(e.target.value)}
                placeholder="Ej. EL MEME"
                className="w-full px-3 py-2.5 rounded-xl bg-[#07080b] border border-white/10 text-xs font-bold text-white"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => setChampionModalOpen(false)}
                className="flex-1 py-2.5 rounded-xl bg-[#07080b] border border-white/15 text-xs font-bold text-zinc-300"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className={`flex-1 py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}
              >
                Guardar Campeón
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ======================== MODAL VOLADO ======================== */}
      {coinFlipState && (
        <div className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`w-full max-w-xs rounded-3xl border p-6 text-center space-y-5 ${theme.cardBg}`}>
            <h3 className="text-sm font-black tracking-widest uppercase text-white">
              VOLADO · BEYBLADE X
            </h3>
            <div className="flex justify-center py-2">
              <div className={coinFlipState.spinning ? 'animate-spin' : ''}>
                <BeybladeXCoinSvg
                  accentHex={
                    coinFlipState.spinning
                      ? '#FFFFFF'
                      : coinFlipState.result === 'SELLO'
                      ? theme.accentHex
                      : '#FFFFFF'
                  }
                />
              </div>
            </div>
            {coinFlipState.spinning ? (
              <p className="text-xs font-bold text-zinc-400">Lanzando moneda...</p>
            ) : (
              <div className="rounded-2xl bg-[#07080b] border border-white/10 py-3">
                <p className="text-[10px] font-bold text-zinc-400 uppercase">RESULTADO</p>
                <p className={`text-2xl font-black mt-0.5 ${theme.accentText}`}>
                  ¡{coinFlipState.result}!
                </p>
              </div>
            )}
            <div className="space-y-2">
              <button
                type="button"
                disabled={coinFlipState.spinning}
                onClick={handleTriggerCoinFlip}
                className="w-full py-2.5 rounded-xl bg-[#07080b] border border-white/15 text-xs font-black text-white uppercase disabled:opacity-40"
              >
                LANZAR DE NUEVO
              </button>
              <button
                type="button"
                onClick={() => setCoinFlipState(null)}
                className={`w-full py-2.5 rounded-xl text-xs font-black ${theme.primaryBtn}`}
              >
                Volver a la partida
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. BARRA DE NAVEGACIÓN INFERIOR FIJA (6 PESTAÑAS) */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#07080c]/95 backdrop-blur-md border-t border-white/[0.08] grid grid-cols-6">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative py-2.5 flex flex-col items-center justify-center gap-1 text-[9px] font-black transition ${
                active ? theme.navActiveText : 'text-zinc-500'
              }`}
            >
              {active && (
                <span
                  className="absolute top-0 left-2 right-2 h-0.5 rounded-full"
                  style={{ backgroundColor: theme.accentHex, boxShadow: `0 0 8px ${theme.accentHex}` }}
                />
              )}
              <Icon className="w-4 h-4" />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
