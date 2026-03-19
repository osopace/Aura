import { useEffect, useState } from "react";
import { signInAnon } from "./../../lib/firebase";
import type { User } from "firebase/auth/web-extension";
// adjust import according to your project

export const useAnonymousAuth = (): User | null => {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    // If signInAnon returns a Promise, handle it properly
    const signIn = async () => {
      try {
        const result = await signInAnon();
        setUser(result.user);
        console.log("Signed in anonymously with UID:", result.user.uid);
      } catch (error) {
        console.error("Error during anonymous sign-in:", error);
      }
    };
    signIn();
  }, []);
  return user;
};
