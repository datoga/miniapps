"use client";

import { useCallback, useRef, useState } from "react";

export type AudioState = "idle" | "playing" | "unavailable";

interface DictionaryPhonetic {
  audio?: string;
  sourceUrl?: string;
}

interface DictionaryEntry {
  phonetics?: DictionaryPhonetic[];
}

function pickEnglishVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  if (english.length === 0) return null;
  return (
    english.find((v) => v.lang.toLowerCase().startsWith("en-gb")) ??
    english.find((v) => v.lang.toLowerCase().startsWith("en-us")) ??
    english[0] ??
    null
  );
}

function waitForVoices(timeoutMs = 1000): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    const loaded = synth.getVoices();
    if (loaded.length > 0) {
      resolve(loaded);
      return;
    }
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      synth.removeEventListener("voiceschanged", finish);
      resolve(synth.getVoices());
    };
    synth.addEventListener("voiceschanged", finish);
    window.setTimeout(finish, timeoutMs);
  });
}

function pickDictionaryAudio(entry: DictionaryEntry): string | null {
  const audios = (entry.phonetics ?? [])
    .map((p) => p.audio?.trim() ?? "")
    .filter((a) => a.length > 0);
  if (audios.length === 0) return null;
  // dictionaryapi.dev serves e.g. .../en/be-uk.mp3 and .../en/be-us.mp3
  return (
    audios.find((a) => /-uk(\.|$)/i.test(a) || /\/uk[-_/]/i.test(a)) ??
    audios[0] ??
    null
  );
}

export function useSpeech() {
  const [audioState, setAudioState] = useState<AudioState>("idle");
  const audioCacheRef = useRef<Map<string, string | null>>(new Map());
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

  const stopCurrentAudio = useCallback(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current = null;
    }
  }, []);

  const playDictionaryAudio = useCallback(
    async (word: string): Promise<boolean> => {
      let audioUrl = audioCacheRef.current.get(word);
      if (audioUrl === undefined) {
        try {
          const res = await fetch(
            `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
          );
          if (!res.ok) {
            audioCacheRef.current.set(word, null);
            return false;
          }
          const data: DictionaryEntry[] = await res.json();
          audioUrl = data.length > 0 ? pickDictionaryAudio(data[0]!) : null;
          audioCacheRef.current.set(word, audioUrl);
        } catch {
          audioCacheRef.current.set(word, null);
          return false;
        }
      }
      if (!audioUrl) return false;
      return new Promise<boolean>((resolve) => {
        const audio = new Audio(audioUrl);
        audioElRef.current = audio;
        audio.onended = () => {
          setAudioState("idle");
          resolve(true);
        };
        audio.onerror = () => resolve(false);
        audio
          .play()
          .then(() => setAudioState("playing"))
          .catch(() => resolve(false));
      });
    },
    [],
  );

  const speak = useCallback(
    async (text: string) => {
      // Forms like "was/were" have no single dictionary entry or
      // pronunciation: speak the first variant.
      const word = text.split("/")[0]?.trim().toLowerCase() ?? "";
      if (!word || typeof window === "undefined") return;

      stopCurrentAudio();
      setAudioState("idle");

      // 1) Native speech synthesis, with an English voice if one exists.
      if (window.speechSynthesis) {
        try {
          const voices = await waitForVoices();
          const voice = pickEnglishVoice(voices);
          if (voice) {
            const spoken = await new Promise<boolean>((resolve) => {
              const utterance = new SpeechSynthesisUtterance(word);
              utterance.lang = voice.lang;
              utterance.voice = voice;
              utterance.rate = 0.9;
              utterance.volume = 1;
              utterance.onend = () => {
                setAudioState("idle");
                resolve(true);
              };
              utterance.onerror = () => resolve(false);
              setAudioState("playing");
              window.speechSynthesis.speak(utterance);
              // Safety net: if the engine never fires onend/onerror
              // (e.g. no voice actually renders), don't stay stuck.
              window.setTimeout(() => resolve(false), 5000);
            });
            if (spoken) return;
            window.speechSynthesis.cancel();
          }
        } catch {
          // Fall through to the dictionary audio fallback below.
        }
      }

      // 2) Fallback: recorded pronunciation from the dictionary API.
      const played = await playDictionaryAudio(word);
      if (played) return;

      // 3) Neither path produced sound: say so instead of staying silent.
      setAudioState("idle");
      markUnavailable();
    },
    [markUnavailable, playDictionaryAudio, stopCurrentAudio],
  );

  return { speak, audioState };
}
