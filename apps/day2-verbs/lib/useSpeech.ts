"use client";

import { useCallback, useRef, useState } from "react";

export type AudioState = "idle" | "playing" | "unavailable";

// Pronunciation audio is bundled with the app in
// apps/day2-verbs/public/audio/verbs/<word>.mp3, so playback does not
// depend on the device having a speech-synthesis voice installed, nor
// on any external dictionary API. If the bundled file is missing or
// fails to play, we show "unavailable" instead of staying silent.
export function useSpeech() {
  const [audioState, setAudioState] = useState<AudioState>("idle");
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const unavailableTimerRef = useRef<number | null>(null);

  const markUnavailable = useCallback(() => {
    setAudioState("unavailable");
    if (unavailableTimerRef.current !== null) {
      window.clearTimeout(unavailableTimerRef.current);
    }
    // Keep the notice visible long enough to be read, then clear it
    // so a later retry starts from a clean state.
    unavailableTimerRef.current = window.setTimeout(() => {
      setAudioState("idle");
    }, 5000);
  }, []);

  const speak = useCallback(
    async (text: string) => {
      // Forms like "was/were" have a single bundled file: "was".
      const word = text.split("/")[0]?.trim().toLowerCase() ?? "";
      if (!word || typeof window === "undefined") {
        return;
      }

      if (audioElRef.current) {
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      setAudioState("idle");

      const audio = new Audio(`/audio/verbs/${word}.mp3`);
      audioElRef.current = audio;
      audio.onended = () => {
        setAudioState("idle");
      };
      audio.onerror = () => {
        markUnavailable();
      };
      try {
        await audio.play();
        setAudioState("playing");
      } catch {
        markUnavailable();
      }
    },
    [markUnavailable],
  );

  return { speak, audioState };
}
