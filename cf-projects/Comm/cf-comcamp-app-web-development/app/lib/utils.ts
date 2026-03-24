import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
      return twMerge(clsx(inputs));
}

export function uuidToDate(uuid: string): Date {
      // remove dashes
      const hex = uuid.replace(/-/g, "");
      // first 12 hex chars = 48-bit millisecond timestamp
      const tsHex = hex.substring(0, 12);
      const tsMs = parseInt(tsHex, 16);
      return new Date(tsMs);
}

export function playSound(audio: HTMLAudioElement) {
      audio.volume = 0.2; //
      audio.pause();
      audio.currentTime = 0;
      audio.play();
}
