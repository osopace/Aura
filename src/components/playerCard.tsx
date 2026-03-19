import { useAudioRecords } from "../hooks/firbasehooks/Audio/useAudioRecord";
import { useState, useCallback } from "react";
import AudioCard from "./Audiocard";

// ── Controls pulled OUTSIDE to prevent remount shaking ──

const PlayerCard: React.FC = () => {
  const { data, isLoading, isError, error } = useAudioRecords();
  const [activeId, setActiveId] = useState<"original" | "edited" | null>(null);

  const handlePlay = useCallback((slot: "original" | "edited") => {
    setActiveId((prev) => (prev === slot ? null : slot));
  }, []);

  if (isLoading)
    return <p className="text-sm text-gray-500">Loading audios...</p>;
  if (isError)
    return <p className="text-sm text-red-500">Error: {error?.message}</p>;
  if (!data) return <p className="text-sm text-gray-500">No audios found</p>;

  return (
    <div className="space-y-4">
      {/* Original Audio */}
      {data.original ? (
        <AudioCard
          url={data.original.url}
          fileName={`🎙 Original · ${data.original.fileName}`}
          createdAt={data.original.createdAt}
          isActive={activeId === "original"}
          onPlay={() => handlePlay("original")}
        />
      ) : (
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl p-6 text-center">
          <p className="text-sm text-gray-400">
            No original audio uploaded yet
          </p>
        </div>
      )}

      {/* Edited Audio */}
      {data.edited ? (
        <AudioCard
          url={data.edited.url}
          fileName={`✨ Edited · ${data.edited.fileName}`}
          createdAt={data.edited.createdAt}
          isActive={activeId === "edited"}
          onPlay={() => handlePlay("edited")}
        />
      ) : (
        <div className="border-2 border-dashed border-gray-200 dark:border-gray-800 rounded-xl p-6 text-center">
          <p className="text-sm text-gray-400">
            No edited audio yet — coming soon
          </p>
        </div>
      )}
    </div>
  );
};

export default PlayerCard;
