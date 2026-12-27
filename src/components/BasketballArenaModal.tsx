import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Play, RotateCcw, Trophy, Volume2, VolumeX, X } from 'lucide-react';

interface BasketballArenaModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

/* Realistic Web Audio Arena SFX Helper */
function playCourtSound(kind: 'shoot' | 'swish' | 'rim' | 'backboard' | 'buzzer' | 'crowd', muted = false) {
  if (muted) return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (kind === 'swish') {
      // Crisp filtered white-noise net swish + warm chord chime
      const bufferSize = ctx.sampleRate * 0.24;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(3400, now);
      filter.frequency.exponentialRampToValueAtTime(1400, now + 0.22);
      filter.Q.value = 1.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.18, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
      noise.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      noise.start(now);

      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.16);
      og.gain.setValueAtTime(0.09, now);
      og.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(og);
      og.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.23);
    } else if (kind === 'crowd') {
      const bufferSize = ctx.sampleRate * 0.55;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const out = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) out[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 900;
      bp.Q.value = 0.6;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(now);
    } else {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      if (kind === 'shoot') {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210, now);
        osc.frequency.exponentialRampToValueAtTime(115, now + 0.1);
        gain.gain.setValueAtTime(0.11, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.start(now);
        osc.stop(now + 0.12);
      } else if (kind === 'backboard') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(195, now);
        osc.frequency.exponentialRampToValueAtTime(88, now + 0.08);
        gain.gain.setValueAtTime(0.16, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
        osc.start(now);
        osc.stop(now + 0.1);
      } else if (kind === 'rim') {
        osc.type = 'square';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(92, now + 0.11);
        gain.gain.setValueAtTime(0.07, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.13);
      } else {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(155, now);
        osc.frequency.linearRampToValueAtTime(140, now + 0.36);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        osc.start(now);
        osc.stop(now + 0.44);
      }
    }
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 620);
  } catch {
    // ignore audio restrictions
  }
}

/* ================= MODE A: REALISTIC STEPH CURRY #30 SHOOTING GAME ================= */
const COURT_W = 720;
const COURT_H = 380;
const HOOP_LEFT_X = 576;
const HOOP_RIGHT_X = 626;
const HOOP_CENTER_X = 601;
const HOOP_Y = 152;
const BACKBOARD_X = 640;
const FLOOR_Y = 332;
const GRAVITY = 760;
const BEST_STORAGE_KEY = 'shreshtha_scrapbook_curry_hoops_best_v2';

type SpotPreset = {
  id: string;
  label: string;
  x: number;
  pts: 2 | 3;
};

const COURT_SPOTS: SpotPreset[] = [
  { id: 'logo', label: 'LOGO 3PT', x: 108, pts: 3 },
  { id: 'wing', label: 'TOP ARC 3', x: 182, pts: 3 },
  { id: 'elbow', label: 'MID-RANGE', x: 266, pts: 2 },
  { id: 'corner', label: 'DEEP WING', x: 144, pts: 3 },
];

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  r: number;
}

const ShootingGameView: React.FC<{ cleanName: string }> = ({ cleanName }) => {
  const [spotIndex, setSpotIndex] = useState(0);
  const currentSpot = COURT_SPOTS[spotIndex];
  const shooterX = currentSpot.x;
  const shooterHandY = 236;

  const [angleDeg, setAngleDeg] = useState(52);
  const [powerPct, setPowerPct] = useState(74);
  const [score, setScore] = useState(0);
  const [shotsLeft, setShotsLeft] = useState(10);
  const [streak, setStreak] = useState(0);
  const [shotClock, setShotClock] = useState(24);
  const [muted, setMuted] = useState(false);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(BEST_STORAGE_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  });
  const [madeCount, setMadeCount] = useState(0);
  const [callout, setCallout] = useState<string>('Aim Steph Curry’s release arc — drag on the court or dial sliders!');
  const [isShooting, setIsShooting] = useState(false);
  const [curryJump, setCurryJump] = useState(false);
  const [netSwing, setNetSwing] = useState(0);
  const [flashBanner, setFlashBanner] = useState<{ text: string; tone: 'gold' | 'blue' | 'plum' } | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const isDraggingAimRef = useRef(false);
  const ballStateRef = useRef<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    rot: number;
    active: boolean;
    trail: { x: number; y: number }[];
  }>({
    x: shooterX + 26,
    y: shooterHandY,
    vx: 0,
    vy: 0,
    rot: 0,
    active: false,
    trail: [],
  });
  const particlesRef = useRef<SparkParticle[]>([]);
  const netSwingRef = useRef(0);

  const getInitialVelocity = useCallback((angDeg: number, pwrPct: number) => {
    const speed = 445 + (pwrPct / 100) * 390;
    const rad = (angDeg * Math.PI) / 180;
    return {
      vx: Math.cos(rad) * speed,
      vy: -Math.sin(rad) * speed,
    };
  }, []);

  const showBanner = useCallback((text: string, tone: 'gold' | 'blue' | 'plum') => {
    setFlashBanner({ text, tone });
    window.setTimeout(() => {
      setFlashBanner((curr) => (curr?.text === text ? null : curr));
    }, 1150);
  }, []);

  // Shot clock ticking while waiting to release
  useEffect(() => {
    if (isShooting || shotsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setShotClock((c) => {
        if (c <= 1) {
          playCourtSound('buzzer', muted);
          setShotsLeft((s) => Math.max(0, s - 1));
          setStreak(0);
          setCallout('Shot clock expired! Quick release next possession.');
          return 24;
        }
        return c - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isShooting, shotsLeft, muted]);

  // Continuous canvas render loop for crisp shadows, aim arc, glass backboard, woven net, leather ball & sparks
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTs = performance.now();

    const drawBasket = (swingAmt: number) => {
      // Stanchion & steel support arm
      ctx.save();
      ctx.fillStyle = '#1d2642';
      ctx.fillRect(658, 134, 18, FLOOR_Y - 134 + 6);
      ctx.fillStyle = '#2e3e6e';
      ctx.fillRect(646, 132, 22, 10);
      ctx.fillRect(626, 148, 22, 6);

      // Tempered glass backboard with glowing border
      ctx.fillStyle = 'rgba(225, 238, 255, 0.28)';
      ctx.fillRect(BACKBOARD_X, 82, 10, 86);
      ctx.strokeStyle = '#eef4ff';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(BACKBOARD_X, 82, 10, 86);
      // Red shooter's box
      ctx.fillStyle = '#e03a3e';
      ctx.fillRect(BACKBOARD_X - 1, 118, 5, 32);

      // Realistic woven cord net (behind front rim)
      const sway = Math.sin(swingAmt * 12) * swingAmt * 16;
      const topL = HOOP_LEFT_X + 3;
      const topR = HOOP_RIGHT_X - 3;
      const botL = HOOP_CENTER_X - 14 + sway;
      const botR = HOOP_CENTER_X + 14 + sway;
      const botY = 196 + Math.abs(swingAmt) * 5;

      ctx.strokeStyle = 'rgba(248, 250, 255, 0.92)';
      ctx.lineWidth = 1.6;
      const cols = 6;
      for (let i = 0; i <= cols; i++) {
        const f = i / cols;
        const tx = topL + (topR - topL) * f;
        const bx = botL + (botR - botL) * f;
        ctx.beginPath();
        ctx.moveTo(tx, HOOP_Y + 2);
        ctx.quadraticCurveTo((tx + bx) / 2 + sway * 0.4, (HOOP_Y + botY) / 2, bx, botY);
        ctx.stroke();
      }
      // Diagonal criss-cross mesh rings
      for (let r = 1; r <= 3; r++) {
        const rf = r / 4;
        const ly = HOOP_Y + (botY - HOOP_Y) * rf;
        const lx = topL + (botL - topL) * rf;
        const rx = topR + (botR - topR) * rf;
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(rx, ly);
        ctx.stroke();
      }

      // Metallic breakaway rim
      const rimGrad = ctx.createLinearGradient(HOOP_LEFT_X, HOOP_Y - 3, HOOP_LEFT_X, HOOP_Y + 4);
      rimGrad.addColorStop(0, '#ff8d4d');
      rimGrad.addColorStop(0.5, '#e84e1b');
      rimGrad.addColorStop(1, '#9e2908');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(HOOP_LEFT_X, HOOP_Y);
      ctx.lineTo(HOOP_RIGHT_X, HOOP_Y);
      ctx.stroke();
      ctx.restore();
    };

    const drawLeatherBall = (x: number, y: number, rot: number, radius = 14) => {
      ctx.save();
      // Court contact shadow underneath ball
      const distToFloor = Math.max(0, FLOOR_Y - y);
      const shadowScale = Math.max(0.28, 1 - distToFloor / 360);
      ctx.fillStyle = `rgba(10, 12, 26, ${0.38 * shadowScale})`;
      ctx.beginPath();
      ctx.ellipse(x, FLOOR_Y + 4, radius * 1.15 * shadowScale, 5.5 * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.translate(x, y);
      ctx.rotate(rot);

      const ballGrad = ctx.createRadialGradient(-4, -5, 2, 0, 0, radius);
      ballGrad.addColorStop(0, '#ff9c4a');
      ballGrad.addColorStop(0.55, '#d9621e');
      ballGrad.addColorStop(1, '#7a2b09');
      ctx.fillStyle = ballGrad;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle pebbled rim highlight
      ctx.strokeStyle = '#331507';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Classic seam lines
      ctx.strokeStyle = '#291005';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-radius, 0);
      ctx.lineTo(radius, 0);
      ctx.moveTo(0, -radius);
      ctx.lineTo(0, radius);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(-radius * 0.72, 0, radius * 0.65, -0.95, 0.95);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(radius * 0.72, 0, radius * 0.65, Math.PI - 0.95, Math.PI + 0.95);
      ctx.stroke();

      // Glossy arena spotlight highlight
      ctx.fillStyle = 'rgba(255, 240, 220, 0.25)';
      ctx.beginPath();
      ctx.ellipse(-4.5, -5.5, 4.2, 2.5, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const render = (now: number) => {
      const dt = Math.min(0.032, (now - lastTs) / 1000);
      lastTs = now;

      ctx.clearRect(0, 0, COURT_W, COURT_H);

      // Court 3-PT / Mid-Range chalk markings on the hardwood floor
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(24, FLOOR_Y);
      ctx.lineTo(COURT_W - 24, FLOOR_Y);
      ctx.stroke();

      // Glowing 3-PT arc threshold marker
      ctx.strokeStyle = '#ffc72c';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(222, FLOOR_Y - 8);
      ctx.lineTo(222, FLOOR_Y + 8);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 199, 44, 0.92)';
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.fillText('3-PT LINE', 152, FLOOR_Y + 22);
      ctx.fillStyle = 'rgba(218, 228, 255, 0.85)';
      ctx.fillText('MID-RANGE +2', 240, FLOOR_Y + 22);

      // Spot indicator circle beneath Steph Curry
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.006);
      ctx.strokeStyle = currentSpot.pts === 3 ? `rgba(255, 199, 44, ${0.5 + pulse * 0.4})` : 'rgba(130, 170, 255, 0.7)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(shooterX, FLOOR_Y + 2, 34, 8, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Aim trajectory dots when aiming
      const ball = ballStateRef.current;
      if (!ball.active && shotsLeft > 0) {
        const { vx, vy } = getInitialVelocity(angleDeg, powerPct);
        for (let i = 1; i <= 14; i++) {
          const t = i * 0.068;
          const px = shooterX + 26 + vx * t;
          const py = shooterHandY + vy * t + 0.5 * GRAVITY * t * t;
          if (px > COURT_W - 14 || py < 10 || py > FLOOR_Y) break;
          ctx.fillStyle =
            streak >= 2
              ? `rgba(255, 199, 44, ${0.9 - i * 0.055})`
              : `rgba(220, 232, 255, ${0.88 - i * 0.055})`;
          ctx.beginPath();
          ctx.arc(px, py, Math.max(2, 4.4 - i * 0.18), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Ball trail when airborne
      if (ball.active && ball.trail.length > 1) {
        for (let i = 0; i < ball.trail.length; i++) {
          const pt = ball.trail[i];
          const f = i / ball.trail.length;
          ctx.fillStyle =
            streak >= 2
              ? `rgba(255, 165, 45, ${f * 0.42})`
              : `rgba(180, 200, 255, ${f * 0.28})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 4 + f * 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Update net swing decay
      if (netSwingRef.current > 0.01) {
        netSwingRef.current = Math.max(0, netSwingRef.current - dt * 1.9);
      }

      drawBasket(netSwingRef.current);

      // Draw ball
      if (ball.active) {
        drawLeatherBall(ball.x, ball.y, ball.rot, 14);
      } else if (shotsLeft > 0) {
        drawLeatherBall(shooterX + 26, shooterHandY - (curryJump ? 18 : 0), 0, 13.5);
      }

      // Update & draw celebration particles
      const alive: SparkParticle[] = [];
      for (const p of particlesRef.current) {
        p.life -= dt;
        if (p.life <= 0) continue;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        alive.push(p);
      }
      ctx.globalAlpha = 1;
      particlesRef.current = alive;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [angleDeg, powerPct, shooterX, shotsLeft, streak, curryJump, currentSpot.pts, getInitialVelocity]);

  const fireShot = useCallback(() => {
    if (isShooting || shotsLeft <= 0) return;

    setIsShooting(true);
    setCurryJump(true);
    window.setTimeout(() => setCurryJump(false), 380);
    playCourtSound('shoot', muted);
    setShotsLeft((prev) => prev - 1);
    setShotClock(24);

    const { vx: initVx, vy: initVy } = getInitialVelocity(angleDeg, powerPct);
    const ball = ballStateRef.current;
    ball.x = shooterX + 26;
    ball.y = shooterHandY - 14;
    ball.vx = initVx;
    ball.vy = initVy;
    ball.rot = 0;
    ball.active = true;
    ball.trail = [];

    let hitBackboard = false;
    let hitRim = false;
    let scored = false;
    let lastTs = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.03, (now - lastTs) / 1000);
      lastTs = now;

      const prevY = ball.y;
      ball.vx *= 0.999;
      ball.vy += GRAVITY * dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      ball.rot += ball.vx * dt * 0.035;
      ball.trail.push({ x: ball.x, y: ball.y });
      if (ball.trail.length > 14) ball.trail.shift();

      // Backboard collision
      if (
        !hitBackboard &&
        ball.x + 14 >= BACKBOARD_X &&
        ball.x - 14 <= BACKBOARD_X + 10 &&
        ball.y >= 82 &&
        ball.y <= 168
      ) {
        hitBackboard = true;
        ball.x = BACKBOARD_X - 14;
        ball.vx = -Math.abs(ball.vx) * 0.54;
        ball.vy *= 0.85;
        playCourtSound('backboard', muted);
      }

      // Front rim lip collision
      const rimDx = ball.x - HOOP_LEFT_X;
      const rimDy = ball.y - HOOP_Y;
      const rimDist = Math.hypot(rimDx, rimDy);
      if (rimDist < 16) {
        hitRim = true;
        const nx = rimDx / (rimDist || 1);
        const ny = rimDy / (rimDist || 1);
        ball.x = HOOP_LEFT_X + nx * 16.5;
        ball.y = HOOP_Y + ny * 16.5;
        const dot = ball.vx * nx + ball.vy * ny;
        if (dot < 0) {
          ball.vx = (ball.vx - 2 * dot * nx) * 0.58;
          ball.vy = (ball.vy - 2 * dot * ny) * 0.58;
        }
        playCourtSound('rim', muted);
      }

      // Back rim lip collision
      const rDx = ball.x - HOOP_RIGHT_X;
      const rDy = ball.y - HOOP_Y;
      const rDist = Math.hypot(rDx, rDy);
      if (rDist < 15) {
        hitRim = true;
        const nx = rDx / (rDist || 1);
        const ny = rDy / (rDist || 1);
        ball.x = HOOP_RIGHT_X + nx * 15.5;
        ball.y = HOOP_Y + ny * 15.5;
        const dot = ball.vx * nx + ball.vy * ny;
        if (dot < 0) {
          ball.vx = (ball.vx - 2 * dot * nx) * 0.55;
          ball.vy = (ball.vy - 2 * dot * ny) * 0.55;
        }
        playCourtSound('rim', muted);
      }

      // Score detection
      if (
        !scored &&
        ball.vy > 0 &&
        prevY <= HOOP_Y &&
        ball.y >= HOOP_Y &&
        ball.x > HOOP_LEFT_X + 6 &&
        ball.x < HOOP_RIGHT_X - 6
      ) {
        scored = true;
        const pts = currentSpot.pts;
        netSwingRef.current = 1.0;
        setNetSwing((n) => n + 1);
        playCourtSound('swish', muted);
        setMadeCount((m) => m + 1);

        // Celebration sparks around hoop
        for (let i = 0; i < 24; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = 60 + Math.random() * 190;
          particlesRef.current.push({
            x: HOOP_CENTER_X,
            y: HOOP_Y + 8,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 60,
            life: 0.6 + Math.random() * 0.35,
            maxLife: 0.95,
            color: i % 3 === 0 ? '#ffc72c' : i % 3 === 1 ? '#7d5cc6' : '#5e96ff',
            r: 2.2 + Math.random() * 2.5,
          });
        }

        setScore((s) => {
          const next = s + pts;
          if (next > bestScore) {
            setBestScore(next);
            try {
              localStorage.setItem(BEST_STORAGE_KEY, String(next));
            } catch {
              // ignore storage error
            }
          }
          return next;
        });

        setStreak((st) => {
          const nextSt = st + 1;
          if (nextSt >= 3) {
            playCourtSound('crowd', muted);
            showBanner(`BANG! CURRY ×${nextSt} +${pts}`, 'gold');
            setCallout(`CHEF CURRY IS COOKING! ×${nextSt} streak · Nothing but net (+${pts}).`);
          } else if (hitBackboard) {
            showBanner(`BANK SHOT +${pts}`, 'blue');
            setCallout(`Glass and in! Steph banks it home for +${pts}.`);
          } else {
            showBanner(pts === 3 ? 'SPLASH! +3' : 'SWISH! +2', pts === 3 ? 'gold' : 'plum');
            setCallout(pts === 3 ? 'FROM DOWNTOWN — SPLASH! +3 pts.' : 'Silky mid-range pull-up! +2 pts.');
          }
          return nextSt;
        });
      }

      if (ball.y > FLOOR_Y + 12 || ball.x > COURT_W + 30 || ball.x < -30) {
        if (!scored) {
          setStreak(0);
          setCallout(
            hitRim || hitBackboard
              ? 'Rimmed out! Slight tweak on arc or power will drain it.'
              : 'Short off the release — boost power slightly for Curry range!'
          );
        }
        ball.active = false;
        setIsShooting(false);
        setSpotIndex((idx) => (idx + 1) % COURT_SPOTS.length);
        return;
      }

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [angleDeg, bestScore, currentSpot.pts, getInitialVelocity, isShooting, muted, powerPct, shooterX, shotsLeft, showBanner]);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (shotsLeft === 0 && !isShooting) {
      playCourtSound('buzzer', muted);
      playCourtSound('crowd', muted);
    }
  }, [shotsLeft, isShooting, muted]);

  const updateAimFromPointer = (clientX: number, clientY: number) => {
    if (!canvasRef.current || isShooting) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const cx = ((clientX - rect.left) / rect.width) * COURT_W;
    const cy = ((clientY - rect.top) / rect.height) * COURT_H;

    const dx = Math.max(24, cx - (shooterX + 26));
    const dy = Math.max(20, shooterHandY - cy);
    const rawAngle = Math.round((Math.atan2(dy, dx) * 180) / Math.PI);
    const dist = Math.hypot(dx, dy);

    setAngleDeg(Math.max(28, Math.min(74, rawAngle)));
    setPowerPct(Math.max(32, Math.min(100, Math.round((dist / 420) * 100))));
  };

  const handleResetGame = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    ballStateRef.current.active = false;
    particlesRef.current = [];
    setIsShooting(false);
    setScore(0);
    setMadeCount(0);
    setShotsLeft(10);
    setStreak(0);
    setShotClock(24);
    setSpotIndex(0);
    setCallout('Fresh 10-shot rack with Steph Curry #30! Drain deep threes for the record.');
  };

  const fgPct = 10 - shotsLeft > 0 ? Math.round((madeCount / (10 - shotsLeft)) * 100) : 0;

  return (
    <div className="space-y-3" data-net-swing={netSwing}>
      {/* Realistic Arena LED Scoreboard */}
      <div className="grid grid-cols-5 gap-1.5 bg-gradient-to-b from-[#0d1329] to-[#172145] border-2 border-[#43568f] p-2.5 text-white shadow-lg">
        <div className="text-center border-r border-white/15">
          <p className="font-mono-tabular text-[8px] uppercase tracking-widest text-[#9db4ed]">
            {cleanName} · #30
          </p>
          <p className="font-mono-tabular text-2xl font-black text-[#ffc72c] tabular-nums">{score}</p>
        </div>
        <div className="text-center border-r border-white/15">
          <p className="font-mono-tabular text-[8px] uppercase tracking-widest text-[#9db4ed]">
            Clock
          </p>
          <p
            className={`font-mono-tabular text-2xl font-black tabular-nums ${
              shotClock <= 5 ? 'text-[#ff595e]' : 'text-[#8ec5ff]'
            }`}
          >
            {String(shotClock).padStart(2, '0')}
          </p>
        </div>
        <div className="text-center border-r border-white/15">
          <p className="font-mono-tabular text-[8px] uppercase tracking-widest text-[#9db4ed]">
            Rack
          </p>
          <p className="font-mono-tabular text-2xl font-black text-[#d4c4ff] tabular-nums">{shotsLeft}</p>
        </div>
        <div className="text-center border-r border-white/15">
          <p className="font-mono-tabular text-[8px] uppercase tracking-widest text-[#9db4ed]">
            Streak
          </p>
          <p className="font-mono-tabular text-2xl font-black text-[#ffae42] tabular-nums">{streak}</p>
        </div>
        <div className="text-center">
          <p className="font-mono-tabular text-[8px] uppercase tracking-widest text-[#9db4ed]">
            Best · FG%
          </p>
          <p className="font-mono-tabular text-lg font-black text-white tabular-nums mt-0.5">
            {bestScore} <span className="text-[10px] text-[#a5b7e8]">{fgPct}%</span>
          </p>
        </div>
      </div>

      {/* Illustrated Royal Blue & Purple Arena Stage with Playable Steph Curry #30 */}
      <div className="relative w-full aspect-[720/380] border-2 border-[#4f64a3] bg-gradient-to-b from-[#16214a] via-[#26265e] to-[#1a2957] shadow-2xl overflow-hidden select-none rounded-[2px]">
        {/* Illustrated Blueprint Grid & Court Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(195,212,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(195,212,255,0.12) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        {/* Illustrated Lower Hardwood / Slate Floor Perspective */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-b from-[#2e386e] to-[#1d254d] border-t-2 border-[#8aa3e0]/55"
        >
          <div className="absolute inset-x-10 top-3 bottom-3 border-2 border-dashed border-[#c9d7fa]/35 rounded-t-[24px]" />
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-[#c9d7fa]/30" />
        </div>
        {/* Arena Overhead Spotlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_15%,rgba(167,139,250,0.22),transparent_62%)]"
        />

        {/* Spot Label Pill */}
        <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex items-center gap-2">
          <span className="px-2 py-0.5 bg-[#1d428a]/92 border border-[#ffc72c] text-[#ffc72c] font-mono-tabular text-[9px] font-black tracking-wider shadow-sm">
            {currentSpot.label} · +{currentSpot.pts} PTS
          </span>
          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Unmute arena audio' : 'Mute arena audio'}
            className="pointer-events-auto p-1 bg-[#141a36]/85 hover:bg-[#233061] border border-white/25 text-white cursor-pointer"
          >
            {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Animated Callout Flash Banner */}
        {flashBanner && (
          <div className="pointer-events-none absolute top-4 left-1/2 -translate-x-1/2 z-30 animate-bounce">
            <span
              className={`px-3.5 py-1 border-2 font-mono-tabular text-xs font-black tracking-widest uppercase shadow-xl ${
                flashBanner.tone === 'gold'
                  ? 'bg-[#1d428a] border-[#ffc72c] text-[#ffc72c]'
                  : flashBanner.tone === 'plum'
                    ? 'bg-[#4f367a] border-[#d9c9ff] text-white'
                    : 'bg-[#1e356b] border-[#9ec2ff] text-white'
              }`}
            >
              {flashBanner.text}
            </span>
          </div>
        )}

        {/* Playable Steph Curry #30 Cutout Sticker */}
        <div
          style={{
            left: `${(shooterX / COURT_W) * 100}%`,
            bottom: `${((COURT_H - FLOOR_Y) / COURT_H) * 100 - 1}%`,
          }}
          className={`pointer-events-none absolute -translate-x-1/2 z-10 flex flex-col items-center transition-all duration-300 ${
            curryJump ? '-translate-y-7 scale-[1.06] -rotate-2' : 'translate-y-0'
          }`}
        >
          <span className="mb-0.5 px-1.5 py-0.5 bg-[#1d428a]/95 border border-[#ffc72c]/90 font-mono-tabular text-[7.5px] font-black tracking-wider text-[#ffc72c] whitespace-nowrap shadow">
            STEPH CURRY · #30
          </span>
          <img
            src="/assets/stickers/curry_sticker.png"
            alt="Steph Curry #30"
            referrerPolicy="no-referrer"
            draggable={false}
            className={`w-[86px] sm:w-[98px] h-[108px] sm:h-[122px] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)] ${
              streak >= 3 ? 'ring-2 ring-[#ffc72c]/50 rounded-full' : ''
            }`}
          />
        </div>

        {/* Interactive Physics Canvas */}
        <canvas
          ref={canvasRef}
          width={COURT_W}
          height={COURT_H}
          onPointerDown={(e) => {
            if (isShooting || shotsLeft <= 0) return;
            isDraggingAimRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            updateAimFromPointer(e.clientX, e.clientY);
          }}
          onPointerMove={(e) => {
            if (!isDraggingAimRef.current) return;
            updateAimFromPointer(e.clientX, e.clientY);
          }}
          onPointerUp={() => {
            if (!isDraggingAimRef.current) return;
            isDraggingAimRef.current = false;
            fireShot();
          }}
          className="relative z-20 w-full h-full cursor-crosshair touch-none block"
        />

        {/* End of Round Summary Overlay */}
        {shotsLeft === 0 && !isShooting && (
          <div className="absolute inset-0 z-40 bg-[#0d1229]/86 backdrop-blur-[2px] flex items-center justify-center p-4">
            <div className="bg-[#f6f4fb] border-2 border-[#4f367a] p-5 text-center max-w-sm shadow-2xl space-y-2.5">
              <div className="w-11 h-11 mx-auto rounded-full bg-[#1d428a] border-2 border-[#ffc72c] flex items-center justify-center text-[#ffc72c]">
                <Trophy className="w-5 h-5" />
              </div>
              <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#4f367a] font-bold">
                Final Buzzer · Steph Curry #30 Rack
              </p>
              <h3 className="font-display italic font-bold text-3xl text-[#18203d]">
                Final Score: {score} pts
              </h3>
              <p className="font-mono-tabular text-[11px] text-[#233c73]">
                {madeCount}/10 Made ({fgPct}%) · Best: {bestScore} pts
              </p>
              <p className="font-handwriting text-xl text-[#312652]">
                {score >= 18
                  ? `Splash Queen, ${cleanName}! Courtside cameras are flashing!`
                  : `Clutch shootaround! Ready to break your ${bestScore}-point record?`}
              </p>
              <button
                type="button"
                onClick={handleResetGame}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#1e2d5c] hover:bg-[#4f367a] text-white text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Play New 10-Shot Round
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Live Commentary & Precision Release Dials */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f5f3fa] border border-[#96a4cc] p-3 text-[#192240]">
        <div className="min-w-[190px] flex-1">
          <p className="font-mono-tabular text-[8.5px] uppercase tracking-widest text-[#4f367a] font-bold">
            Arena Call · Drag directly on court or tune sliders
          </p>
          <p className="font-handwriting text-xl leading-tight text-[#1e2d5c]">
            {callout}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="text-[10px] font-mono-tabular uppercase text-[#233c73] font-bold flex flex-col gap-0.5">
            <span>Arc: {angleDeg}°</span>
            <input
              type="range"
              min={28}
              max={74}
              value={angleDeg}
              disabled={isShooting}
              onChange={(e) => setAngleDeg(Number(e.target.value))}
              className="w-24 accent-[#2b4d91]"
            />
          </label>
          <label className="text-[10px] font-mono-tabular uppercase text-[#4f367a] font-bold flex flex-col gap-0.5">
            <span>Power: {powerPct}%</span>
            <input
              type="range"
              min={32}
              max={100}
              value={powerPct}
              disabled={isShooting}
              onChange={(e) => setPowerPct(Number(e.target.value))}
              className="w-24 accent-[#4f367a]"
            />
          </label>
          <button
            type="button"
            disabled={isShooting || shotsLeft <= 0}
            onClick={fireShot}
            className="px-4 py-2 bg-[#1d428a] hover:bg-[#4f367a] disabled:opacity-45 text-[#ffc72c] border border-[#ffc72c]/70 text-xs font-black uppercase tracking-wider cursor-pointer transition-colors"
          >
            Shoot #30
          </button>
          <button
            type="button"
            onClick={handleResetGame}
            title="Restart 10-shot round"
            className="p-2 bg-[#e8eaf7] hover:bg-[#d8def2] border border-[#96a4cc] text-[#1e2d5c] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= MINIATURE ARENA MODAL SHELL ================= */
export const BasketballArenaModal: React.FC<BasketballArenaModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Steph Curry 30 Basketball Arena"
      onClick={onClose}
      className="no-print fixed inset-0 z-[75] flex items-center justify-center bg-[#0d1124]/86 backdrop-blur-xs p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-[#f6f4fb] border-2 border-[#4f367a] shadow-2xl rounded-[4px] overflow-hidden"
      >
        <div className="h-2.5 w-full bg-gradient-to-r from-[#1e2d5c] via-[#4f367a] to-[#2b4d91]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Leave basketball arena"
          className="absolute top-4 right-3.5 p-1.5 text-[#1e2d5c] hover:bg-[#e3e7f5] rounded-xs transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-4 sm:p-6 max-h-[90vh] overflow-y-auto text-[#192240]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[#96a4cc] pb-3 mb-4 pr-8">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#4f367a] font-bold">
                Golden State Arena · Play As Steph Curry #30
              </p>
              <h2 className="font-display font-semibold text-2xl text-[#18203d]">
                Game Night · {cleanName}’s Three-Point Shootout
              </h2>
            </div>
            <span className="font-mono-tabular text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 bg-[#1d428a] text-[#ffc72c] border border-[#ffc72c]/70">
              10-Shot Rack · Real Arc Physics
            </span>
          </div>

          <ShootingGameView cleanName={cleanName} />
        </div>
      </div>
    </div>
  );
};

/* ================= PLAYBOOK STRATEGIST DATA & DRAG-AND-DROP BOARD (ZERO SVG) ================= */
interface PlayToken {
  id: string;
  label: string;
  kind: 'curry' | 'shreshtha' | 'offense' | 'defense' | 'ball' | 'cone';
  x: number;
  y: number;
}

interface PlayRoute {
  fromX: number;
  fromY: number;
  cx: number;
  cy: number;
  toX: number;
  toY: number;
  style: 'cut' | 'pass' | 'screen';
  tokenId?: string;
}

interface StrategyPreset {
  id: string;
  name: string;
  subtitle: string;
  coachTip: string;
  tokens: PlayToken[];
  routes: PlayRoute[];
}

const POPULAR_PLAY_STRATEGIES: StrategyPreset[] = [
  {
    id: 'curry_relocate',
    name: 'Relocation 3PT',
    subtitle: 'Steph Curry signature screen & splash',
    coachTip: 'Center pins the defender while Steph Curry (#30) sprints off the flare screen to the deep wing for an open catch-and-shoot three.',
    tokens: [
      { id: 'curry', label: '#30', kind: 'curry', x: 52, y: 74 },
      { id: 'c', label: 'C', kind: 'offense', x: 40, y: 56 },
      { id: 'shreshtha', label: 'MVP', kind: 'shreshtha', x: 18, y: 42 },
      { id: 'pg', label: 'SG', kind: 'offense', x: 84, y: 42 },
      { id: 'x1', label: 'X1', kind: 'defense', x: 50, y: 61 },
      { id: 'x2', label: 'X2', kind: 'defense', x: 41, y: 44 },
      { id: 'ball', label: '●', kind: 'ball', x: 56, y: 72 },
    ],
    routes: [
      { fromX: 40, fromY: 56, cx: 45, cy: 61, toX: 49, toY: 63, style: 'screen', tokenId: 'c' },
      { fromX: 52, fromY: 74, cx: 34, cy: 62, toX: 28, toY: 38, style: 'cut', tokenId: 'curry' },
      { fromX: 49, fromY: 63, cx: 52, cy: 42, toX: 49, toY: 24, style: 'pass', tokenId: 'c' },
      { fromX: 56, fromY: 72, cx: 40, cy: 52, toX: 28, toY: 38, style: 'pass', tokenId: 'ball' },
    ],
  },
  {
    id: 'give_and_go',
    name: 'Give & Go Cut',
    subtitle: 'Pass, relocate, backdoor flash',
    coachTip: 'Hit Curry (#30) on the wing, jab-step high, then sprint backdoor down the lane for a crisp bounce pass layup.',
    tokens: [
      { id: 'shreshtha', label: 'MVP', kind: 'shreshtha', x: 50, y: 72 },
      { id: 'curry', label: '#30', kind: 'curry', x: 78, y: 48 },
      { id: 'pg', label: 'SF', kind: 'offense', x: 18, y: 48 },
      { id: 'c', label: 'PF', kind: 'offense', x: 24, y: 20 },
      { id: 'x1', label: 'X1', kind: 'defense', x: 52, y: 58 },
      { id: 'x2', label: 'X2', kind: 'defense', x: 67, y: 44 },
      { id: 'ball', label: '●', kind: 'ball', x: 54, y: 69 },
    ],
    routes: [
      { fromX: 54, fromY: 69, cx: 68, cy: 56, toX: 76, toY: 48, style: 'pass', tokenId: 'ball' },
      { fromX: 50, fromY: 72, cx: 46, cy: 48, toX: 50, toY: 22, style: 'cut', tokenId: 'shreshtha' },
      { fromX: 78, fromY: 48, cx: 66, cy: 36, toX: 52, toY: 22, style: 'pass' },
    ],
  },
  {
    id: 'split_action',
    name: 'Split Action',
    subtitle: 'Post entry + double shooter curl',
    coachTip: 'Drop the pass to the post and watch Steph Curry (#30) curl around the pin-down screen toward the elbow jumper.',
    tokens: [
      { id: 'curry', label: '#30', kind: 'curry', x: 74, y: 64 },
      { id: 'shreshtha', label: 'MVP', kind: 'shreshtha', x: 72, y: 30 },
      { id: 'pg', label: 'PG', kind: 'offense', x: 46, y: 68 },
      { id: 'c', label: 'C', kind: 'offense', x: 26, y: 26 },
      { id: 'x1', label: 'X1', kind: 'defense', x: 63, y: 33 },
      { id: 'x2', label: 'X2', kind: 'defense', x: 65, y: 53 },
      { id: 'ball', label: '●', kind: 'ball', x: 76, y: 59 },
    ],
    routes: [
      { fromX: 76, fromY: 59, cx: 78, cy: 44, toX: 73, toY: 32, style: 'pass', tokenId: 'ball' },
      { fromX: 74, fromY: 64, cx: 88, cy: 46, toX: 84, toY: 22, style: 'cut', tokenId: 'curry' },
      { fromX: 46, fromY: 68, cx: 56, cy: 56, toX: 60, toY: 46, style: 'cut', tokenId: 'pg' },
    ],
  },
  {
    id: 'clutch_iso',
    name: 'Logo #30 ISO',
    subtitle: 'Buzzer-beater stepback',
    coachTip: 'Everyone clears to the corners—Steph Curry (#30) isolates near the logo and rises up for the cold-blooded game-winning three.',
    tokens: [
      { id: 'curry', label: '#30', kind: 'curry', x: 50, y: 74 },
      { id: 'shreshtha', label: 'MVP', kind: 'shreshtha', x: 14, y: 20 },
      { id: 'pg', label: 'SG', kind: 'offense', x: 86, y: 20 },
      { id: 'c', label: 'C', kind: 'offense', x: 16, y: 50 },
      { id: 'x1', label: 'X1', kind: 'defense', x: 50, y: 58 },
      { id: 'cone1', label: 'CONE', kind: 'cone', x: 38, y: 44 },
      { id: 'ball', label: '●', kind: 'ball', x: 54, y: 70 },
    ],
    routes: [
      { fromX: 50, fromY: 74, cx: 62, cy: 62, toX: 56, toY: 56, style: 'cut', tokenId: 'curry' },
      { fromX: 54, fromY: 70, cx: 52, cy: 36, toX: 50, toY: 16, style: 'pass', tokenId: 'ball' },
    ],
  },
];

function sampleQuadBezier(
  x0: number,
  y0: number,
  cx: number,
  cy: number,
  x1: number,
  y1: number,
  t: number
) {
  const mt = 1 - t;
  return {
    x: mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
    y: mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
  };
}

export const BasketballPlaybookModal: React.FC<{
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}> = ({ isOpen, recipientName, onClose }) => {
  const [activeStratId, setActiveStratId] = useState<string>(POPULAR_PLAY_STRATEGIES[0].id);
  const [tokens, setTokens] = useState<PlayToken[]>(() =>
    structuredClone(POPULAR_PLAY_STRATEGIES[0].tokens)
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(0);
  const boardRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<{ id: string } | null>(null);

  const activeStrat =
    POPULAR_PLAY_STRATEGIES.find((s) => s.id === activeStratId) || POPULAR_PLAY_STRATEGIES[0];

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    const start = performance.now();
    const duration = 2200;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      setPlayProgress(t);
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        playCourtSound('swish');
        setIsPlaying(false);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying]);

  if (!isOpen) return null;

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  const selectStrategy = (strat: StrategyPreset) => {
    setIsPlaying(false);
    setPlayProgress(0);
    setActiveStratId(strat.id);
    setTokens(structuredClone(strat.tokens));
  };

  const resetStrategy = () => {
    setIsPlaying(false);
    setPlayProgress(0);
    setTokens(structuredClone(activeStrat.tokens));
  };

  const handleRunPlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      setPlayProgress(0);
      return;
    }
    setPlayProgress(0);
    setIsPlaying(true);
    playCourtSound('shoot');
  };

  const addExtraPiece = (kind: 'defense' | 'cone' | 'offense') => {
    const count = tokens.filter((t) => t.kind === kind).length + 1;
    const id = `${kind}-${Date.now()}`;
    const label =
      kind === 'defense' ? `X${count}` : kind === 'cone' ? 'CONE' : `P${count}`;
    setTokens((prev) => [
      ...prev,
      {
        id,
        label,
        kind,
        x: 22 + ((count * 13) % 56),
        y: 35 + ((count * 11) % 30),
      },
    ]);
  };

  const updateDraggedToken = (clientX: number, clientY: number) => {
    if (!draggingRef.current || !boardRef.current) return;
    const rect = boardRef.current.getBoundingClientRect();
    const x = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(6, Math.min(94, ((clientY - rect.top) / rect.height) * 100));
    const targetId = draggingRef.current.id;
    setTokens((prev) => prev.map((t) => (t.id === targetId ? { ...t, x, y } : t)));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Basketball Playbook Strategist"
      onClick={onClose}
      className="no-print fixed inset-0 z-[76] flex items-center justify-center bg-[#0d1124]/86 backdrop-blur-xs p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#f6f4fb] border-2 border-[#4f367a] shadow-2xl rounded-[4px] overflow-hidden"
      >
        <div className="h-2.5 w-full bg-gradient-to-r from-[#1e2d5c] via-[#4f367a] to-[#2b4d91]" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close playbook"
          className="absolute top-4 right-3.5 p-1.5 text-[#1e2d5c] hover:bg-[#e1e6f2] rounded-xs transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-4 sm:p-6 max-h-[89vh] overflow-y-auto text-[#192240] space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#96a4cc] pb-3 pr-8">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#4f367a] font-bold">
                Coach {cleanName} · Steph Curry #30 Clipboard
              </p>
              <h2 className="font-display font-semibold text-2xl text-[#18203d]">
                Courtside Playbook &amp; Strategy Board
              </h2>
            </div>
            <button
              type="button"
              onClick={handleRunPlay}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#4f367a] hover:bg-[#1d428a] text-white text-xs font-semibold uppercase tracking-wider shadow-sm cursor-pointer whitespace-nowrap transition-colors"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isPlaying ? 'Stop Play' : 'Run Play'}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {POPULAR_PLAY_STRATEGIES.map((strat) => (
              <button
                key={strat.id}
                type="button"
                onClick={() => selectStrategy(strat)}
                className={`px-2.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                  activeStratId === strat.id
                    ? 'bg-[#1e2d5c] border-[#1e2d5c] text-white shadow-xs'
                    : 'bg-[#efedf7] border-[#a8b3d4] text-[#1e2d5c] hover:bg-[#e1def2]'
                }`}
              >
                {strat.name}
              </button>
            ))}
          </div>

          {/* Photorealistic Hardwood Half-Court Surface + Pure CSS Markings (Zero SVG) */}
          <div
            ref={boardRef}
            onPointerMove={(e) => updateDraggedToken(e.clientX, e.clientY)}
            onPointerUp={() => {
              draggingRef.current = null;
            }}
            onPointerLeave={() => {
              draggingRef.current = null;
            }}
            className="relative w-full aspect-[16/10] bg-[#1b2957] border-2 border-[#4f64a3] shadow-inner overflow-hidden select-none touch-none"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(196,210,247,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(196,210,247,0.12)_1px,transparent_1px)] bg-[size:28px_28px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1e2d5c]/80 via-[#2a3875]/40 to-[#392963]/75"
            />

            {/* Pure CSS Half-Court Lines */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-3 border-2 border-white/60 rounded-[2px]" />
            {/* Paint / Key */}
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-3 w-[30%] h-[34%] bg-[#4f367a]/55 border-2 border-white/65" />
            {/* Free throw semicircle */}
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[30%] w-[20%] aspect-square rounded-full border-2 border-white/60" />
            {/* 3-PT Arc */}
            <div aria-hidden="true" className="pointer-events-none absolute left-[11%] right-[11%] top-3 h-[68%] border-2 border-t-0 border-[#ffc72c]/70 rounded-b-full" />
            {/* Backboard & Rim */}
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[8%] w-[16%] h-1 bg-white shadow" />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[10%] w-5 h-5 rounded-full border-[3px] border-[#ff7034]" />

            {/* Route Breadcrumb Dots (Pure CSS, Zero SVG) */}
            {activeStrat.routes.map((r, ri) =>
              [0.18, 0.36, 0.54, 0.72, 0.9].map((t) => {
                const pt = sampleQuadBezier(r.fromX, r.fromY, r.cx, r.cy, r.toX, r.toY, t);
                return (
                  <span
                    key={`${ri}-${t}`}
                    style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                    aria-hidden="true"
                    className={`pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full ${
                      r.style === 'pass'
                        ? 'w-2 h-2 bg-[#ffc72c]'
                        : r.style === 'screen'
                          ? 'w-2.5 h-2.5 bg-[#85baff]'
                          : 'w-2 h-2 bg-[#d9c6ff]'
                    } opacity-80`}
                  />
                );
              })
            )}

            {/* Draggable Players, Steph Curry #30, Defenders, Ball & Cones */}
            {tokens.map((tok) => {
              let x = tok.x;
              let y = tok.y;
              if (playProgress > 0) {
                const route = activeStrat.routes.find((r) => r.tokenId === tok.id);
                if (route) {
                  const pt = sampleQuadBezier(
                    route.fromX,
                    route.fromY,
                    route.cx,
                    route.cy,
                    route.toX,
                    route.toY,
                    playProgress
                  );
                  x = pt.x;
                  y = pt.y;
                }
              }

              const badgeStyle =
                tok.kind === 'curry'
                  ? 'bg-[#1d428a] border-[#ffc72c] text-[#ffc72c] w-11 h-11 text-[11px] font-black shadow-[0_0_16px_rgba(255,199,44,0.65)]'
                  : tok.kind === 'shreshtha'
                    ? 'bg-[#5b4294] border-white text-white w-10 h-10 text-[9px] font-bold shadow-lg'
                    : tok.kind === 'offense'
                      ? 'bg-[#2b4d91] border-[#dce7ff] text-white w-8 h-8 text-[10px] font-bold'
                      : tok.kind === 'defense'
                        ? 'bg-[#1b2038] border-[#a1a9c4] text-[#ebeffa] w-8 h-8 text-[10px] font-bold'
                        : tok.kind === 'cone'
                          ? 'bg-[#f0873c] border-[#fff0d9] text-[#261607] w-7 h-7 text-[7px] font-black rounded-sm!'
                          : 'bg-[#e3691e] border-[#ffd8b8] text-white w-7 h-7 text-xs shadow-md';

              return (
                <div
                  key={tok.id}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    setIsPlaying(false);
                    draggingRef.current = { id: tok.id };
                  }}
                  style={{ left: `${x}%`, top: `${y}%` }}
                  title="Drag anywhere on the court"
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 flex items-center justify-center cursor-grab active:cursor-grabbing hover:scale-110 transition-transform select-none z-20 ${badgeStyle}`}
                >
                  {tok.label}
                </div>
              );
            })}

            <div className="pointer-events-none absolute bottom-2 left-2.5 bg-[#11152c]/90 border border-[#7282b5]/60 px-2 py-0.5 text-[10px] font-mono-tabular uppercase tracking-wider text-[#e2e8fa]">
              Drag Steph Curry #30, teammates, or ball
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 bg-[#f0eef7] border border-[#b8c4e0] p-3">
            <div className="min-w-[210px] flex-1">
              <p className="font-mono-tabular text-[9px] uppercase tracking-widest text-[#4f367a] font-bold">
                {activeStrat.name} · {activeStrat.subtitle}
              </p>
              <p className="font-handwriting text-lg leading-snug text-[#1e2d5c]">
                {activeStrat.coachTip}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => addExtraPiece('offense')}
                className="px-2 py-1 text-[10px] font-mono-tabular uppercase bg-[#e7ecf7] hover:bg-[#d7e0f2] border border-[#96a7cc] text-[#1e2d5c] cursor-pointer"
              >
                + Player
              </button>
              <button
                type="button"
                onClick={() => addExtraPiece('defense')}
                className="px-2 py-1 text-[10px] font-mono-tabular uppercase bg-[#ece8f5] hover:bg-[#ddd6ed] border border-[#a39bbd] text-[#2a253d] cursor-pointer"
              >
                + Defender
              </button>
              <button
                type="button"
                onClick={() => addExtraPiece('cone')}
                className="px-2 py-1 text-[10px] font-mono-tabular uppercase bg-[#e8edf7] hover:bg-[#d6e0f2] border border-[#8e9ec7] text-[#233c73] cursor-pointer"
              >
                + Cone
              </button>
              <button
                type="button"
                onClick={resetStrategy}
                title="Reset pieces to play formation"
                className="p-1.5 bg-[#e6e9f5] hover:bg-[#d4daf0] border border-[#96a4cc] text-[#1e2d5c] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface PlayerGreetingModalProps {
  isOpen: boolean;
  recipientName: string;
  onClose: () => void;
}

export const LeBronGreetingModal: React.FC<PlayerGreetingModalProps> = ({
  isOpen,
  recipientName,
  onClose,
}) => {
  const [confettiSeed, setConfettiSeed] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey, true);
    return () => window.removeEventListener('keydown', handleKey, true);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const cleanName = recipientName.replace(/^For\s+/i, '').trim() || 'Shreshtha';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Steph Curry #30 Birthday Shoutout"
      onClick={onClose}
      className="no-print fixed inset-0 z-[88] flex items-center justify-center bg-[#090d24]/82 backdrop-blur-sm p-4 select-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl overflow-hidden bg-[#f5f4fb] border-2 border-[#34498a] shadow-[0_28px_72px_rgba(12,18,48,0.58)]"
      >
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#13214d] via-[#2b2a66] to-[#1b2957] border-b-2 border-[#ffc72c]/70">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hp-tile-night-stars opacity-60"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-0 h-16 border-t-2 border-x-2 border-[#b5c8f5]/35 rounded-t-[18px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1330] via-[#1b2b66]/35 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close greeting"
            className="absolute top-3 right-3 z-20 p-1.5 bg-[#0f1738]/85 hover:bg-[#1d2e6b] border border-[#8aa0d4]/50 text-[#f5f7ff] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute inset-x-5 bottom-3 flex items-end justify-between gap-3">
            <div>
              <p className="font-mono-tabular text-[10px] uppercase tracking-[0.22em] text-[#ffd966]">
                Chase Center · Jersey #30 · Dec 28
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#ffffff] leading-tight">
                Steph Curry Shoutout!
              </h2>
            </div>
            <img
              key={confettiSeed}
              src="/assets/stickers/curry_sticker.png"
              alt="Steph Curry #30"
              referrerPolicy="no-referrer"
              className="w-28 h-28 object-contain sticker-cutout-shadow -mb-2 shrink-0"
            />
          </div>
        </div>

        <div className="p-5 sm:p-6 bg-gradient-to-b from-[#f8f6fc] to-[#edf0fa]">
          <div className="border border-dashed border-[#6b7bb5] bg-[#ffffff]/80 p-4">
            <p className="font-handwriting text-2xl text-[#1d2e6b] leading-snug">
              “Happy Sweet 16, {cleanName}! Step past the logo, trust the release, and go make Year 16 nothing but net!”
            </p>
            <p className="mt-2 font-mono-tabular text-[10px] uppercase tracking-[0.18em] text-[#4f367a]">
              Signed · #30 · Splash Zone VIP · December 28
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setConfettiSeed((s) => s + 1);
                playCourtSound('swish', false);
              }}
              className="px-3.5 py-2 bg-[#1d428a] hover:bg-[#2652a8] border border-[#122a5c] text-[#f5f7ff] font-mono-tabular text-[11px] uppercase tracking-[0.14em] cursor-pointer"
            >
              Swish Cheers!
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 bg-[#4f367a] hover:bg-[#614594] border border-[#322052] text-[#f7f4ff] font-mono-tabular text-[11px] uppercase tracking-[0.14em] cursor-pointer"
            >
              Back to Court
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
