// const medialoader = ({ media }: { media: string }) => {
//   return (
//     <div className="flex flex-col items-center justify-center gap-4">
//       {/* Animated ring spinner */}
//       <div className="relative h-14 w-14">
//         <div className="absolute inset-0 rounded-full border-4 border-gray-100 dark:border-gray-800" />
//         <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin" />
//       </div>

//       <div>
//         <p className="font-semibold text-gray-700 dark:text-gray-200">
//           Uploading {media}...
//         </p>
//         <p className="text-sm text-gray-400 mt-1">Please wait</p>
//       </div>

//       {/* Progress bar */}
//       <div className="w-full max-w-xs h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
//         <div className="h-full bg-blue-600 rounded-full animate-pulse w-2/3" />
//       </div>
//     </div>
//   );
// };

// export default medialoader;
const MediaLoader = ({
  media,
  progress,
}: {
  media: string;
  progress: number;
}) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Animated ring spinner */}
      <div className="relative h-14 w-14">
        <div className="absolute inset-0 rounded-full border-4 border-gray-100 dark:border-gray-800" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 animate-spin" />
      </div>

      <div className="text-center">
        <p className="font-semibold text-gray-700 dark:text-gray-200">
          Uploading {media}...
        </p>
        <p className="text-sm text-gray-400 mt-1">{progress}% — Please wait</p>
      </div>

      {/* Real progress bar */}
      <div className="w-full max-w-xs h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-blue-600 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }} // ← driven by real upload progress
        />
      </div>
    </div>
  );
};

export default MediaLoader;
