import { Icon } from "@iconify/react";
// import { useAudioRecords } from "../hooks/firbasehooks/Audio/useAudioRecord";
import { useAudioRecords } from "../hooks/firbasehooks/Audio/useAudioRecord";
import { useCleanAudio } from "../hooks/firbasehooks/Audio/noiseCancellation";

const FeaturesSection = () => {
  const { data } = useAudioRecords();
  const { mutate: cleanAudio, isPending: isCleaning } = useCleanAudio();

  const handleRemoveNoise = () => {
    if (!data?.original?.url) {
      alert("Please upload an audio file first.");
      return;
    }
    cleanAudio(data.original.url); // ← pass the original URL
  };

  const chips = [
    {
      icon: "lucide:mic-off",
      label: "Remove Noise",
      onClick: handleRemoveNoise,
      loading: isCleaning,
    },
    {
      icon: "lucide:file-text",
      label: "Generate Transcript",
      onClick: () => {},
      loading: false,
    },
    {
      icon: "lucide:languages",
      label: "Translate Audio",
      onClick: () => {},
      loading: false,
    },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {chips.map((chip) => (
        <button
          key={chip.label}
          onClick={chip.onClick}
          disabled={chip.loading}
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 dark:border-gray-700 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {chip.loading ? (
            <div className="h-3.5 w-3.5 rounded-full border-2 border-transparent border-t-current animate-spin" />
          ) : (
            <Icon icon={chip.icon} width={14} />
          )}
          {chip.loading && chip.label === "Remove Noise"
            ? "Removing Noise..."
            : chip.label}
        </button>
      ))}
    </div>
  );
};

export default FeaturesSection;
