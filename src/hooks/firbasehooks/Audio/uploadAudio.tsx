import { useMutation } from "@tanstack/react-query";
import type { UseMutationResult } from "@tanstack/react-query";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../../../lib/firebase";
import { useState } from "react";

const CLOUDINARY_CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const CLOUDINARY_UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

type UploadResult = { url: string };
type UploadInput = {
  file: File;
  slot: "original" | "edited";
};

export function useUploadAudio(): UseMutationResult<
  UploadResult,
  Error,
  UploadInput
> & { progress: number } {
  const [progress, setProgress] = useState(0);

  const mutation = useMutation<UploadResult, Error, UploadInput>({
    mutationFn: async ({ file, slot }) => {
      if (!auth.currentUser) throw new Error("User not signed in");
      const uid = auth.currentUser.uid;

      setProgress(0);

      // Step 1: Upload to Cloudinary with XHR for progress tracking
      const audioUrl = await new Promise<string>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
        formData.append("folder", "Audios");

        // ← real progress updates
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            const percent = Math.round((e.loaded / e.total) * 100);
            setProgress(percent);
          }
        };

        xhr.onload = () => {
          if (xhr.status === 200) {
            const data = JSON.parse(xhr.responseText);
            resolve(data.secure_url);
          } else {
            reject(new Error("Cloudinary upload failed"));
          }
        };

        xhr.onerror = () => reject(new Error("Network error during upload"));

        xhr.open(
          "POST",
          `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`,
        );
        xhr.send(formData);
      });

      // Step 2: Save to Firestore
      const docRef = doc(db, "audio", uid);
      await setDoc(
        docRef,
        {
          [slot]: {
            url: audioUrl,
            fileName: file.name,
            createdAt: new Date(),
          },
          uploadedBy: uid,
        },
        { merge: true },
      );

      setProgress(100);
      return { url: audioUrl };
    },
  });

  return { ...mutation, progress };
}
