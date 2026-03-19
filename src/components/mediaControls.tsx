import { Icon } from "@iconify/react";

interface ControlsProps {
  isPlaying: boolean;
  isMuted: boolean;
  speed: number;
  onSkipBack: () => void;
  onTogglePlay: () => void;
  onSkipForward: () => void;
  onToggleMute: () => void;
  onCycleSpeed: () => void;
}
const mediaControls: React.FC<ControlsProps> = ({
  isPlaying,
  isMuted,
  speed,
  onSkipBack,
  onTogglePlay,
  onSkipForward,
  onToggleMute,
  onCycleSpeed,
}) => (
  <>
    <button
      onClick={onSkipBack}
      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
    >
      <Icon icon="lucide:skip-back" width={16} />
    </button>
    <button
      onClick={onTogglePlay}
      className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition"
    >
      <Icon icon={isPlaying ? "lucide:pause" : "lucide:play"} width={16} />
    </button>
    <button
      onClick={onSkipForward}
      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
    >
      <Icon icon="lucide:skip-forward" width={16} />
    </button>
    <button
      onClick={onToggleMute}
      className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
    >
      <Icon icon={isMuted ? "lucide:volume-x" : "lucide:volume-2"} width={16} />
    </button>
    <button
      onClick={onCycleSpeed}
      className="px-3 py-1 text-xs border border-gray-200 dark:border-gray-700 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition min-w-11"
    >
      {speed}x
    </button>
  </>
);

export default mediaControls;
