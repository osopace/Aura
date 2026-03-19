import { Icon } from "@iconify/react";

const NoiseRomoval = () => {
  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-6 flex flex-col h-full">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2 font-semibold text-sm">
          <Icon icon="lucide:ear" width={16} />
          Noise Removal
        </div>
        <div className="w-9 h-5 bg-blue-600 rounded-full relative">
          <div className="absolute right-1 top-1 h-3 w-3 bg-white rounded-full" />
        </div>
      </div>
      <p className="text-xs text-gray-500 mb-4">
        AI removes hum, chatter, and static.
      </p>
      <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full mb-3">
        <div className="h-full w-full bg-green-500 rounded-full" />
      </div>
      <div className="flex gap-3">
        <button className="flex-1 border rounded-md py-2 text-sm">
          Preview
        </button>
        <button className="flex-1 bg-blue-600 text-white rounded-md py-2 text-sm">
          Apply
        </button>
      </div>
    </div>
  );
};

export default NoiseRomoval;
