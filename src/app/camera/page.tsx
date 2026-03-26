'use client';

import { useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, SwitchCamera, X, Check, ImageIcon } from 'lucide-react';
import { useStyleEcho } from '@/lib/store';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';

export default function CameraPage() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [isActive, setIsActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logs = useStyleEcho((s) => s.logs);
  const addLog = useStyleEcho((s) => s.addLog);
  const updateLog = useStyleEcho((s) => s.updateLog);

  const startCamera = useCallback(async (facing: 'user' | 'environment') => {
    try {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: facing, width: { ideal: 1080 }, height: { ideal: 1440 } },
        audio: false,
      });
      setStream(mediaStream);
      setIsActive(true);
      setError(null);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch {
      setError('Camera access denied. Please allow camera permissions.');
    }
  }, [stream]);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
    }
    setStream(null);
    setIsActive(false);
  }, [stream]);

  const takePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
    setPhoto(dataUrl);
    stopCamera();
  };

  const switchCamera = () => {
    const newFacing = facingMode === 'user' ? 'environment' : 'user';
    setFacingMode(newFacing);
    startCamera(newFacing);
  };

  const savePhoto = () => {
    if (!photo) return;
    const today = new Date().toISOString().split('T')[0];
    const todayLog = logs.find((l) => l.date === today);

    if (todayLog) {
      updateLog(todayLog.id, { photoUrl: photo });
    } else {
      addLog({
        id: `log-${Date.now()}`,
        date: today,
        photoUrl: photo,
        mood: null,
        moodScore: 5,
        aiSuggestion: null,
        notes: '',
      });
    }
    router.push('/');
  };

  const retake = () => {
    setPhoto(null);
    startCamera(facingMode);
  };

  return (
    <div className="px-4 pt-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-xl font-bold tracking-tight mb-1">Camera</h1>
        <p className="text-xs text-[var(--muted-foreground)] mb-5">Capture your OOTD</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[var(--border)]"
      >
        <div className="relative aspect-[3/4] bg-[var(--secondary)]">
          <AnimatePresence mode="wait">
            {photo ? (
              <motion.img
                key="photo"
                src={photo}
                alt="Captured"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full object-cover"
              />
            ) : isActive ? (
              <motion.video
                key="video"
                ref={videoRef}
                autoPlay
                playsInline
                muted
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full object-cover"
              />
            ) : (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full h-full flex flex-col items-center justify-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-[var(--primary)]/10 flex items-center justify-center">
                  <Camera size={28} className="text-[var(--primary)]" />
                </div>
                <p className="text-sm text-[var(--muted-foreground)]">Tap below to start camera</p>
                {error && <p className="text-xs text-[var(--destructive)] px-4 text-center">{error}</p>}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Camera switch button */}
          {isActive && !photo && (
            <button
              onClick={switchCamera}
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/30 backdrop-blur-sm flex items-center justify-center"
            >
              <SwitchCamera size={16} className="text-white" />
            </button>
          )}
        </div>

        {/* Controls */}
        <div className="p-4 flex items-center justify-center gap-4">
          {photo ? (
            <>
              <Button onClick={retake} variant="outline" className="rounded-xl flex-1 h-11">
                <X size={16} className="mr-2" /> Retake
              </Button>
              <Button onClick={savePhoto} className="rounded-xl flex-1 h-11 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white">
                <Check size={16} className="mr-2" /> Save
              </Button>
            </>
          ) : isActive ? (
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={takePhoto}
              className="w-16 h-16 rounded-full border-4 border-[var(--primary)] flex items-center justify-center"
            >
              <div className="w-12 h-12 rounded-full bg-[var(--primary)]" />
            </motion.button>
          ) : (
            <Button
              onClick={() => startCamera(facingMode)}
              className="rounded-xl h-11 bg-[var(--primary)] hover:bg-[var(--primary)]/90 text-white px-6"
            >
              <Camera size={16} className="mr-2" /> Open Camera
            </Button>
          )}
        </div>
      </motion.div>

      {/* Upload fallback */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-center"
      >
        <label className="inline-flex items-center gap-2 text-xs text-[var(--muted-foreground)] cursor-pointer hover:text-[var(--foreground)] transition-colors">
          <ImageIcon size={14} />
          Or upload from gallery
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => setPhoto(reader.result as string);
              reader.readAsDataURL(file);
              stopCamera();
            }}
          />
        </label>
      </motion.div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}
