import { Icon } from "@iconify/react";
import MediaUploadLoader from "./loaders/medialoader";
import { useState } from "react";

interface MediaUploadProps {
  onFileSelect: (file: File) => void;
  media: "audio" | "image" | "video";
  isPending: boolean;
  progress: number;
}

const MediaUpload: React.FC<MediaUploadProps> = ({
  onFileSelect,
  media,
  isPending,
  progress,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  // 📁 Handle file input selection
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  // 🖱️ Drag over (VERY IMPORTANT)
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // ← allows drop
    setIsDragging(true);
  };

  // 🖱️ Drag leave
  const handleDragLeave = () => {
    setIsDragging(false);
  };

  // 📦 Drop file
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);

    const file = e.dataTransfer.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div>
      {isPending ? (
        <MediaUploadLoader media={media} progress={progress} />
      ) : (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-10 text-center transition
            ${
              isDragging
                ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                : "border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900"
            }`}
        >
          <div className="h-14 w-14 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <Icon icon="lucide:upload-cloud" width={24} />
          </div>

          <h3 className="font-semibold mb-2">Drag & Drop your {media}</h3>

          <p className="text-sm text-gray-500 mb-4">
            {media === "audio" && "Supports MP3, WAV, M4A"}
            {media === "image" && "Supports JPG, PNG, WEBP"}
            {media === "video" && "Supports MP4, MOV"}
          </p>

          <label className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition cursor-pointer">
            Browse Files
            <input
              type="file"
              accept={
                media === "audio"
                  ? "audio/*"
                  : media === "image"
                    ? "image/*"
                    : "video/*"
              }
              onChange={handleChange}
              className="hidden"
            />
          </label>
        </div>
      )}
    </div>
  );
};

export default MediaUpload;
