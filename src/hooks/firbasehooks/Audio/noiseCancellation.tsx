import { useMutation, useQueryClient } from "@tanstack/react-query";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../../../lib/firebase";

const CLEANVOICE_API_KEY = import.meta.env.VITE_CLEANVOICE_API_KEY;

type CleanResult = { url: string };

async function pollJobStatus(taskId: string): Promise<string> {
  const statusUrl = `https://api.cleanvoice.ai/v2/edits/${taskId}`;

  while (true) {
    const response = await fetch(statusUrl, {
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": CLEANVOICE_API_KEY,
      },
    });

    const result = await response.json();

    if (result.status === "SUCCESS") {
      return result.result.files[0]; // ← cleaned audio URL
    } else if (result.status === "FAILED") {
      throw new Error(`CleanVoice job failed: ${result.error}`);
    } else {
      console.log(`Progress: ${result.progress || 0}% — waiting...`);
      await new Promise((resolve) => setTimeout(resolve, 5000)); // wait 5s
    }
  }
}

export function useCleanAudio() {
  const queryClient = useQueryClient();

  return useMutation<CleanResult, Error, string>({
    mutationFn: async (originalUrl: string) => {
      if (!auth.currentUser) throw new Error("User not signed in");
      const uid = auth.currentUser.uid;

      // Step 1: Submit job to CleanVoice
      const response = await fetch("https://api.cleanvoice.ai/v2/edits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": CLEANVOICE_API_KEY,
        },
        body: JSON.stringify({
          input: {
            files: [originalUrl],
            config: {
              normalize: true,
              studio_sound: true,
            },
          },
        }),
      });

      if (!response.ok) throw new Error("Failed to submit CleanVoice job");

      const { id: taskId } = await response.json();
      console.log("CleanVoice job submitted, ID:", taskId);

      // Step 2: Poll until done
      const cleanedUrl = await pollJobStatus(taskId);
      console.log("Cleaned audio URL:", cleanedUrl);

      // Step 3: Save to Firestore as "edited" slot
      const docRef = doc(db, "audio", uid);
      await setDoc(
        docRef,
        {
          edited: {
            url: cleanedUrl,
            fileName: "cleaned_audio.mp3",
            createdAt: new Date(),
          },
        },
        { merge: true },
      );

      return { url: cleanedUrl };
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["audioRecords"] });
    },
  });
}
