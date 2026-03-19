import { useRef, useState, useEffect, useCallback } from "react";
import Controls from "./mediaControls";
import { Icon } from "@iconify/react";

interface AudioCardProps {
  url: string;
  fileName: string;
  createdAt: Date;
  isActive: boolean; // ← controlled by parent
  onPlay: () => void; // ← tell parent "I started playing"
}
const waveformHeights = [
  20, 40, 70, 50, 90, 60, 30, 80, 100, 70, 40, 60, 85, 50, 30, 50, 20, 60, 90,
  40, 70, 50, 30, 80, 100, 60, 40, 50, 20, 40,
];

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

const AudioCard: React.FC<AudioCardProps> = ({
  url,
  fileName,
  createdAt,
  isActive,
  onPlay,
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const speeds = [0.5, 1, 1.5, 2];

  // Sync play/pause with parent's isActive
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isActive) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [isActive]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => setCurrentTime(audio.currentTime);
    const onLoad = () => setDuration(audio.duration);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onLoad);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onLoad);
    };
  }, []);

  const togglePlay = useCallback(() => {
    onPlay(); // tell parent this card wants to play (parent handles pausing others)
  }, [onPlay]);

  const toggleMute = useCallback(() => {
    if (audioRef.current) audioRef.current.muted = !isMuted;
    setIsMuted((m) => !m);
  }, [isMuted]);

  const skipBack = useCallback(() => {
    if (audioRef.current) audioRef.current.currentTime -= 10;
  }, []);

  const skipForward = useCallback(() => {
    if (audioRef.current) audioRef.current.currentTime += 10;
  }, []);

  const cycleSpeed = useCallback(() => {
    setSpeed((prev) => {
      const next = speeds[(speeds.indexOf(prev) + 1) % speeds.length];
      if (audioRef.current) audioRef.current.playbackRate = next;
      return next;
    });
  }, []);

  const progress = duration ? currentTime / duration : 0;
  const activeBars = Math.floor(progress * waveformHeights.length);

  const handleWaveformClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (audioRef.current && duration) {
      audioRef.current.currentTime = ratio * duration;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 shadow-sm">
      <audio
        ref={audioRef}
        src={url}
        preload="metadata"
        crossOrigin="anonymous"
      />

      {/* Header */}
      <div className="flex lg:items-center justify-start lg:justify-between lg:flex-row flex-col gap-y-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 rounded bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <Icon icon="lucide:music" width={18} />
          </div>
          <div>
            <h4 className="text-sm font-medium truncate max-w-xs">
              {fileName}
            </h4>
            <p className="text-xs text-gray-500">
              {createdAt.toLocaleString()}
            </p>
          </div>
        </div>

        {/* Desktop controls */}
        <div className="hidden lg:flex items-center gap-3">
          <Controls
            isPlaying={isActive}
            isMuted={isMuted}
            speed={speed}
            onSkipBack={skipBack}
            onTogglePlay={togglePlay}
            onSkipForward={skipForward}
            onToggleMute={toggleMute}
            onCycleSpeed={cycleSpeed}
          />
        </div>
      </div>

      {/* Waveform */}
      <div
        className="flex items-end h-20 mb-2 cursor-pointer w-full"
        onClick={handleWaveformClick}
      >
        {waveformHeights.map((h, i) => (
          <div
            key={i}
            className={`shrink-0 rounded-sm transition-colors duration-150 ${
              i < activeBars ? "bg-blue-600" : "bg-gray-200 dark:bg-gray-700"
            }`}
            style={{
              height: `${h}%`,
              width: `${100 / waveformHeights.length}%`,
            }}
          />
        ))}
      </div>

      {/* Timestamps */}
      <div className="flex justify-between text-xs text-gray-500 mb-4">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>

      {/* Mobile controls */}
      <div className="flex lg:hidden items-center justify-around w-full gap-3">
        <Controls
          isPlaying={isActive}
          isMuted={isMuted}
          speed={speed}
          onSkipBack={skipBack}
          onTogglePlay={togglePlay}
          onSkipForward={skipForward}
          onToggleMute={toggleMute}
          onCycleSpeed={cycleSpeed}
        />
      </div>
    </div>
  );
};

export default AudioCard;
