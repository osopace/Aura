import { Icon } from "@iconify/react";

export default function TranscriptCard() {
  const transcripts = [
    {
      time: "01:10",
      text: "So when we look at the data from the last quarter, it becomes extremely clear that our user engagement metrics have shifted.",
    },
    {
      time: "01:24",
      text: "Exactly. And I think that primarily stems from the new onboarding flow we introduced back in October. Users are finding value much quicker now.",
      active: true,
    },
    {
      time: "01:38",
      text: "That makes sense. Have we cross-referenced these engagement numbers with our retention rate over a 30-day period?",
    },
    {
      time: "01:45",
      text: "We have, and the correlation is incredibly strong. Churn has dropped by nearly fifteen percent among the cohort that experienced the new flow.",
    },
    {
      time: "02:01",
      text: "That's a massive win for the product team. Let's make sure we highlight this in the all-hands meeting tomorrow.",
    },
    {
      time: "02:10",
      text: "Absolutely, I've already started pulling the charts together.",
    },
  ];

  return (
    <div
      className={`bg-white  dark:bg-zinc-900 shadow-lg rounded-2xl p-6 lg:max-w-3xl h-full w-full`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="flex items-center gap-2 text-base font-semibold text-zinc-800 dark:text-zinc-200">
          <Icon icon="lucide:align-left" className="w-4 h-4" />
          Synchronized Transcript
        </h3>

        <button className="p-2 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition">
          <Icon icon="lucide:download" className="w-5 h-5" />
        </button>
      </div>

      {/* Transcript List */}
      <div className="space-y-3 max-h-full overflow-y-auto pr-2">
        {transcripts.map((item, index) => (
          <div
            key={index}
            className={`flex lg:gap-2 p-3 md:gap-4 rounded-lg cursor-pointer transition ${
              item.active
                ? "bg-green-100 dark:bg-green-900/40"
                : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
            }`}
          >
            <span className="text-sm font-mono text-zinc-500 min-w-12.5">
              {item.time}
            </span>
            <span className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
