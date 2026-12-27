import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  Check,
  FlipHorizontal2,
  RefreshCw,
  Sparkles,
  Timer,
  Upload,
  X,
} from 'lucide-react';
import { PageSide } from '../types/scrapbook';
import { processUploadedPhoto } from '../utils/imageUtils';

export interface PolaroidCameraTarget {
  spreadId: string;
  side?: PageSide;
  polaroidId?: string;
  targetKind?: 'polaroid' | 'digicam' | 'denimFrame';
  frameId?: string;
}

interface PolaroidCameraModalProps {
  isOpen: boolean;
  initialTarget: PolaroidCameraTarget | null;
  spreadLabel: string;
  onClose: () => void;
  onSaveShot: (shot: {
    imageSrc: string;
    caption: string;
    dateStamp: string;
    targetKind: 'polaroid' | 'digicam' | 'denimFrame';
    side: PageSide;
    polaroidId?: string;
    frameId?: string;
  }) => void;
}

function playShutterClick() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.08);
    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);
  } catch {
    // Ignore audio context block
  }
}

export const PolaroidCameraModal: React.FC<PolaroidCameraModalProps> = ({
  isOpen,
  initialTarget,
  spreadLabel,
  onClose,
  onSaveShot,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [cameraStatus, setCameraStatus] = useState<'starting' | 'ready' | 'unavailable'>('starting');
  const [cameraError, setCameraError] = useState<string>('');
  const [mirrored, setMirrored] = useState(true);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [flashActive, setFlashActive] = useState(false);
  const [capturedDataUrl, setCapturedDataUrl] = useState<string | null>(null);
  const [developing, setDeveloping] = useState(false);
  const [caption, setCaption] = useState("Shreshtha's Sweet 16");
  const [dateStamp, setDateStamp] = useState('12.28.26');
  const [side, setSide] = useState<PageSide>(initialTarget?.side || 'right');
  const [targetKind, setTargetKind] = useState<'polaroid' | 'digicam' | 'denimFrame'>(
    initialTarget?.targetKind || 'polaroid'
  );

  useEffect(() => {
    if (isOpen) {
      setSide(initialTarget?.side || 'right');
      setTargetKind(initialTarget?.targetKind || 'polaroid');
      setCapturedDataUrl(null);
      setDeveloping(false);
      setCountdown(null);
      setCaption("Shreshtha's Sweet 16");
    }
  }, [isOpen, initialTarget]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  const startCamera = useCallback(async () => {
    stopCamera();
    setCameraStatus('starting');
    setCameraError('');
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraStatus('unavailable');
      setCameraError('Live webcam preview is not available in this browser context. You can still upload a photo directly into the Polaroid developer below.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 1080 },
          height: { ideal: 1080 },
        },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      setCameraStatus('ready');
    } catch {
      setCameraStatus('unavailable');
      setCameraError(
        'Camera access was blocked or no webcam was found. Allow camera permissions or pick a photo below to develop an instant Polaroid!'
      );
    }
  }, [stopCamera]);

  useEffect(() => {
    if (!isOpen) {
      stopCamera();
      return;
    }
    if (!capturedDataUrl) {
      void startCamera();
    }
    return () => {
      stopCamera();
    };
  }, [isOpen, capturedDataUrl, startCamera, stopCamera]);

  const takeSnapshot = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth || !video.videoHeight) return;

    playShutterClick();
    setFlashActive(true);
    window.setTimeout(() => setFlashActive(false), 260);

    const vw = video.videoWidth;
    const vh = video.videoHeight;
    const sideLen = Math.min(vw, vh);
    const sx = Math.floor((vw - sideLen) / 2);
    const sy = Math.floor((vh - sideLen) / 2);

    canvas.width = 960;
    canvas.height = 960;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    if (mirrored) {
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, sx, sy, sideLen, sideLen, 0, 0, canvas.width, canvas.height);
    ctx.restore();

    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    setCapturedDataUrl(dataUrl);
    setDeveloping(true);
    stopCamera();
    window.setTimeout(() => setDeveloping(false), 1200);
  }, [mirrored, stopCamera]);

  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 0) {
      setCountdown(null);
      takeSnapshot();
      return;
    }
    const timer = window.setTimeout(() => {
      setCountdown((prev) => (prev !== null ? prev - 1 : null));
    }, 850);
    return () => window.clearTimeout(timer);
  }, [countdown, takeSnapshot]);

  if (!isOpen) return null;

  const handleUploadFallback = async (file: File) => {
    try {
      const processed = await processUploadedPhoto(file);
      playShutterClick();
      setFlashActive(true);
      window.setTimeout(() => setFlashActive(false), 220);
      setCapturedDataUrl(processed);
      setDeveloping(true);
      stopCamera();
      window.setTimeout(() => setDeveloping(false), 900);
    } catch {
      // Ignore invalid file
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#0d1024]/82 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-[#f7f2e7] paper-fibers border-2 border-[#3c59b8]/50 rounded-md shadow-2xl overflow-hidden"
      >
        {/* Top Retro Polaroid Camera Strip */}
        <div className="bg-gradient-to-r from-[#231d46] via-[#342a6b] to-[#1e376d] px-4 py-3 text-[#f5f0ff] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-7 h-7 rounded bg-white/15 border border-white/25 flex items-center justify-center">
              <Camera className="w-4 h-4 text-[#ffd97d]" />
            </span>
            <div>
              <h3 className="font-display italic text-base leading-none">
                Instant Polaroid Camera
              </h3>
              <p className="text-[10px] font-mono-tabular uppercase tracking-wider text-[#cfd8f8] mt-0.5">
                {spreadLabel}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Polaroid camera"
            className="w-8 h-8 rounded bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Camera Rainbow Ribbon */}
        <div className="h-1.5 w-full flex">
          <div className="flex-1 bg-[#6948a8]" />
          <div className="flex-1 bg-[#4361ba]" />
          <div className="flex-1 bg-[#8e63d6]" />
          <div className="flex-1 bg-[#294c96]" />
          <div className="flex-1 bg-[#f0b95b]" />
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {!capturedDataUrl ? (
            <div className="space-y-3">
              {/* Viewfinder */}
              <div className="relative mx-auto w-full max-w-[340px] aspect-square bg-[#121420] rounded-sm border-4 border-[#27233f] shadow-inner overflow-hidden">
                {cameraStatus === 'ready' || cameraStatus === 'starting' ? (
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    autoPlay
                    className={`w-full h-full object-cover ${
                      mirrored ? '-scale-x-100' : ''
                    } ${cameraStatus === 'starting' ? 'opacity-40' : 'opacity-100'}`}
                  />
                ) : null}

                {cameraStatus === 'starting' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-[#dfe4ff]">
                    <Camera className="w-7 h-7 animate-pulse text-[#b8a5f5]" />
                    <span className="text-xs font-mono-tabular">Warming up shutter...</span>
                  </div>
                )}

                {cameraStatus === 'unavailable' && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-5 text-center bg-gradient-to-b from-[#1f1c38] to-[#13172e] text-[#eae6ff]">
                    <Camera className="w-8 h-8 text-[#b9a3f2]" />
                    <p className="text-xs leading-relaxed text-[#d2cef0]">{cameraError}</p>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs bg-[#4b388c] hover:bg-[#5e48ab] text-white text-xs font-medium shadow cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      Choose Photo to Develop
                    </button>
                  </div>
                )}

                {/* Rule-of-thirds & Polaroid crop guide */}
                {cameraStatus === 'ready' && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-4 border border-white/25"
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 border border-white/40 rounded-full" />
                  </div>
                )}

                {/* 3-2-1 Countdown Overlay */}
                {countdown !== null && (
                  <div className="absolute inset-0 bg-black/35 flex items-center justify-center z-20">
                    <span className="font-display italic text-7xl text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.65)]">
                      {countdown}
                    </span>
                  </div>
                )}

                {flashActive && (
                  <div className="absolute inset-0 bg-white z-30 pointer-events-none" />
                )}
              </div>

              {/* Camera Controls */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setMirrored((m) => !m)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs border border-[#b9afe0] bg-white text-[#2f2b52] hover:bg-[#ede9fa] text-xs font-medium cursor-pointer"
                >
                  <FlipHorizontal2 className="w-3.5 h-3.5" />
                  {mirrored ? 'Mirrored' : 'Normal'}
                </button>

                <button
                  type="button"
                  disabled={cameraStatus !== 'ready' || countdown !== null}
                  onClick={() => setCountdown(3)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs border border-[#b9afe0] bg-white text-[#2f2b52] hover:bg-[#ede9fa] disabled:opacity-45 text-xs font-medium cursor-pointer"
                >
                  <Timer className="w-3.5 h-3.5" />
                  3s Timer
                </button>

                <button
                  type="button"
                  disabled={cameraStatus !== 'ready' || countdown !== null}
                  onClick={takeSnapshot}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xs bg-[#2c4b96] hover:bg-[#233d7c] disabled:opacity-45 text-white text-xs font-semibold shadow-md cursor-pointer"
                >
                  <Camera className="w-4 h-4" />
                  Snap Polaroid
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xs border border-[#b9afe0] bg-white text-[#2f2b52] hover:bg-[#ede9fa] text-xs font-medium cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  Upload
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Instant Developing Polaroid Print */}
              <div className="mx-auto w-64 bg-[#faf6ec] paper-fibers p-3 pb-4 border border-[#d6cab2] shadow-xl -rotate-1 relative">
                {flashActive && (
                  <div className="absolute inset-0 bg-white/80 z-20 pointer-events-none" />
                )}
                <div className="relative w-full aspect-square bg-[#181a24] overflow-hidden border border-[#d6cab2]">
                  <img
                    src={capturedDataUrl}
                    alt="Instant Polaroid snapshot"
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover transition-all duration-1000 ${
                      developing
                        ? 'opacity-30 contrast-50 brightness-125 saturate-0'
                        : 'opacity-100 contrast-[1.03] sepia-[0.04]'
                    }`}
                  />
                  {developing && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="inline-flex items-center gap-1 bg-black/65 text-white text-[10px] font-mono-tabular px-2 py-1 rounded-xs">
                        <Sparkles className="w-3 h-3 text-[#f3cf7a] animate-spin" />
                        Developing...
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-2 space-y-1">
                  <input
                    type="text"
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    placeholder="Write Polaroid caption..."
                    className="w-full bg-transparent text-center font-handwriting text-lg text-[#242038] border-b border-[#d4cab7] focus:border-[#3c59b8] focus:outline-none"
                  />
                  <input
                    type="text"
                    value={dateStamp}
                    onChange={(e) => setDateStamp(e.target.value)}
                    placeholder="12.28.26"
                    className="w-full bg-transparent text-right font-mono-tabular text-[10px] uppercase tracking-wider text-[#6f6880] focus:outline-none"
                  />
                </div>
              </div>

              {/* Destination Selector (when adding brand new shot) */}
              {!initialTarget?.polaroidId && !initialTarget?.frameId && (
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
                  <label className="inline-flex items-center gap-1.5 text-[#383254] font-medium">
                    <span>Place on:</span>
                    <select
                      value={targetKind === 'digicam' ? 'digicam' : side}
                      onChange={(e) => {
                        const v = e.target.value;
                        if (v === 'digicam') {
                          setTargetKind('digicam');
                        } else {
                          setTargetKind('polaroid');
                          setSide(v as PageSide);
                        }
                      }}
                      className="bg-white border border-[#bdb5d8] rounded-xs px-2 py-1 text-xs text-[#25213e]"
                    >
                      <option value="left">Left Page (New Polaroid)</option>
                      <option value="right">Right Page (New Polaroid)</option>
                      <option value="digicam">Spread Digicam Screen</option>
                    </select>
                  </label>
                </div>
              )}

              <div className="flex items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setCapturedDataUrl(null);
                    setDeveloping(false);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xs border border-[#bdb5d8] bg-white hover:bg-[#efecfa] text-[#2c284a] text-xs font-medium cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Retake
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onSaveShot({
                      imageSrc: capturedDataUrl,
                      caption: caption.trim() || "Shreshtha's Sweet 16",
                      dateStamp: dateStamp.trim() || '12.28.26',
                      targetKind,
                      side,
                      polaroidId: initialTarget?.polaroidId,
                      frameId: initialTarget?.frameId,
                    });
                    onClose();
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xs bg-[#533a91] hover:bg-[#412b78] text-white text-xs font-semibold shadow-md cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Paste Into Scrapbook
                </button>
              </div>
            </div>
          )}
        </div>

        <canvas ref={canvasRef} className="hidden" />
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) void handleUploadFallback(file);
            e.target.value = '';
          }}
          className="hidden"
        />
      </div>
    </div>
  );
};
