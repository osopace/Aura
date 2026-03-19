import AudioCaption from "./components/AudioCaption";
import { Header } from "./components/header";
import MediaUpload from "./components/mediaUpload";
import FeaturesSection from "./components/FeaturesSection";
import PlayerCard from "./components/playerCard";
import NoiseRomoval from "./components/NoiseRomoval";
import { Translation } from "./components/Translation";
import { useAnonymousAuth } from "./hooks/firbasehooks/AnonymousAuth";
import { useUploadAudio } from "./hooks/firbasehooks/Audio/uploadAudio";

const App: React.FC = () => {
  const { mutate, isPending, progress } = useUploadAudio();

  const handleUpload = (file: File) => {
    // const allowedTypes = ["audio/mpeg", "audio/wav", "audio/m4a"];

    // if (!allowedTypes.includes(file.type)) {
    //   alert("Invalid file type. Please upload MP3, WAV, or M4A audio.");
    //   return;
    // }

    const audio = new Audio(URL.createObjectURL(file));

    audio.onloadedmetadata = () => {
      const maxDurationSec = 11 * 60; // 11 minutes
      if (audio.duration > maxDurationSec) {
        alert("Audio is too long. Maximum duration is 11 minutes.");
        return;
      }

      // All checks passed → upload
      mutate({ file, slot: "original" });
    };

    audio.onerror = () => {
      alert("Could not read audio file. Please try a different file.");
    };
  };

  const user = useAnonymousAuth();
  if (!user) {
    return <div>Loading...</div>;
  } else {
    return (
      <div className=" w-full block  bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        {/* HEADER */}
        <Header />

        {/* MAIN */}
        <main className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* LEFT COLUMN */}
          <div className=" lg:col-span-2 col-span-3  space-y-8">
            {/* Upload */}
            <MediaUpload
              media="audio"
              onFileSelect={handleUpload}
              isPending={isPending}
              progress={progress}
            />

            {/* Feature Chips */}
            <FeaturesSection />

            {/* PLAYER CARD */}
            <PlayerCard />

            {/* TOOLS BELOW PLAYER & WAVEFORM */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Noise Removal Tool */}
              <NoiseRomoval />

              {/* Translation Tool */}
              <Translation />
            </div>
          </div>

          {/* RIGHT COLUMN: AUDIO CAPTION ONLY */}

          <div className="w-full h-full lg:col-span-1 col-span-3">
            <AudioCaption />
          </div>
        </main>
      </div>
    );
  }
};

export default App;
