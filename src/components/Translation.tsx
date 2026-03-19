import { Icon } from "@iconify/react";

export const Translation: React.FC = () => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 font-semibold text-sm mb-3">
        <Icon icon="lucide:globe" width={16} />
        Audio Translation
      </div>
      <p className="text-xs text-gray-500 mb-4">
        Translate spoken audio into another language.
      </p>
      <button className="w-full flex justify-between items-center border rounded-md px-3 py-2 text-sm">
        Spanish (ES)
        <Icon icon="lucide:chevron-down" width={14} />
      </button>
    </div>
  );
};
