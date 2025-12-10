import { useState, useEffect } from "react";
import { customAlphabet } from "nanoid";

export const useUsername = () => {
  const HANDLES = [
    "cipher",
    "wraith",
    "fenrir",
    "specter",
    "nomad",
    "raven",
    "phantom",
    "nightfall",
    "operator",
    "ash",
  ];

  const STORAGE_KEY = "chat_username";

  const nano = customAlphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 4);

  const generateUsername = () => {
    const handle = HANDLES[Math.floor(Math.random() * HANDLES.length)];
    const tag = nano();
    return `${handle}-${tag}`;
  };

  const [username, setUsername] = useState<string>("");

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (stored) {
      setUsername(stored);
      return;
    }

    const generated = generateUsername();
    localStorage.setItem(STORAGE_KEY, generated);
    setUsername(generated);
  }, []);

  return { username };
};
