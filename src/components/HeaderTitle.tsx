import { Icon } from "@iconify/react";

const HeaderTitle = () => {
  return (
    <div className="lg:max-w-7xl w-full mx-auto flex items-center justify-between px-4 lg:px-6 py-2 lg:py-4">
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
          <Icon icon="lucide:sparkles" width={18} />
        </div>
        <div>
          <h1 className="lg:text-4xl text-3xl font-semibold">Aura</h1>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Professional Ai Media Tools
          </p>
        </div>
      </div>

      <div className=" lg:flex  hidden items-center gap-2 text-xs font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
        <Icon icon="lucide:check-circle-2" width={14} />
        All Formats supported
      </div>

      <div className="flex lg:hidden items-center gap-2 text-xs font-medium bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
        <Icon icon="lucide:check-circle-2" width={14} />
        All Formats
      </div>
    </div>
  );
};

export default HeaderTitle;
