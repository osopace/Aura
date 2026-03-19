import { useQuery } from "@tanstack/react-query";
import { doc, getDoc } from "firebase/firestore";
import { db, auth } from "../../../lib/firebase";

type AudioSlot = {
  url: string;
  fileName: string;
  createdAt: Date;
} | null;

export type AudioRecord = {
  original: AudioSlot;
  edited: AudioSlot;
  uploadedBy: string;
};

export function useAudioRecords() {
  return useQuery<AudioRecord, Error>({
    queryKey: ["audioRecords"],
    queryFn: async () => {
      if (!auth.currentUser) throw new Error("User not signed in");
      const uid = auth.currentUser.uid;

      // Fetch the single fixed doc for this user
      const docRef = doc(db, "audio", uid);
      const docSnap = await getDoc(docRef);

      if (!docSnap.exists()) {
        // No uploads yet — return empty slots
        return { original: null, edited: null, uploadedBy: uid };
      }
      console.log(docSnap.data());

      const data = docSnap.data();

      return {
        uploadedBy: uid,
        original: data.original
          ? {
              url: data.original.url,
              fileName: data.original.fileName,
              createdAt: data.original.createdAt?.toDate?.() ?? new Date(),
            }
          : null,
        edited: data.edited
          ? {
              url: data.edited.url.download_url,
              fileName: data.edited.fileName,
              createdAt: data.edited.createdAt?.toDate?.() ?? new Date(),
            }
          : null,
      };
    },
  });
}
