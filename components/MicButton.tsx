"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { Mic, Square } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale, useTranslate } from "@/components/LocaleProvider";

type RecognitionResult = ArrayLike<{ transcript: string }>;
type Recognition = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: (event: { results: ArrayLike<RecognitionResult> }) => void;
  onerror: (event: { error: string }) => void;
  onend: () => void;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecognitionConstructor = new () => Recognition;

function getRecognition() {
  const w = window as unknown as Record<
    string,
    RecognitionConstructor | undefined
  >;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
}

const noopSubscribe = () => () => {};
const isSupported = () => getRecognition() !== undefined;
const isSupportedOnServer = () => false;

export function MicButton({
  value,
  onChange,
  disabled,
  className,
}: {
  value: string;
  onChange: (text: string) => void;
  disabled?: boolean;
  className?: string;
}) {
  const supported = useSyncExternalStore(
    noopSubscribe,
    isSupported,
    isSupportedOnServer,
  );
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<Recognition | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const recorderChunksRef = useRef<Blob[]>([]);
  const { locale } = useLocale();
  const t = useTranslate();

  useEffect(
    () => () => recognitionRef.current?.abort(),
    [],
  );

  useEffect(() => {
    if (!disabled || !listening) return;
    recognitionRef.current?.abort();
    recorderRef.current?.stop();
  }, [disabled, listening]);

  const startServerFallback = async (base: string) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      recorderChunksRef.current = [];

      const mimeType =
        MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : MediaRecorder.isTypeSupported("audio/ogg;codecs=opus")
            ? "audio/ogg;codecs=opus"
            : "";
      const recorder = new MediaRecorder(
        stream,
        mimeType ? { mimeType } : undefined,
      );
      recorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) recorderChunksRef.current.push(event.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
        recorderRef.current = null;
        setListening(false);

        const blob = new Blob(recorderChunksRef.current, {
          type: recorder.mimeType || "audio/webm",
        });
        recorderChunksRef.current = [];
        if (blob.size === 0) {
          toast.error(t("No speech was detected. Please try again."));
          return;
        }

        try {
          const data = await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
              const result = String(reader.result);
              resolve(result.slice(result.indexOf(",") + 1));
            };
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(blob);
          });
          const response = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              audio: data,
              mediaType: blob.type,
              language: locale === "fr" ? "fr-FR" : "en-US",
            }),
          });
          if (!response.ok) {
            throw new Error("Transcription failed");
          }
          const payload = await response.json() as { text?: string };
          const transcript = payload.text?.trim();
          if (transcript) {
            onChange([base, transcript].filter(Boolean).join(" "));
          } else {
            toast.error(t("No speech was detected. Please try again."));
          }
        } catch {
          toast.error(t("Speech recognition is unavailable right now. Please try again."));
        }
      };

      recorder.start();
      setListening(true);
    } catch (error) {
      const name = error instanceof DOMException ? error.name : "";
      const message =
        name === "NotAllowedError" || name === "PermissionDeniedError"
          ? "Microphone permission was denied. Allow microphone access in your browser settings."
          : name === "NotFoundError"
            ? "No microphone was found. Connect a microphone and try again."
            : "Microphone access could not be started. Check your microphone and try again.";
      toast.error(t(message));
    }
  };

  const toggle = async () => {
    if (listening) {
      if (recorderRef.current?.state === "recording") {
        recorderRef.current.stop();
      } else {
        recognitionRef.current?.stop();
      }
      return;
    }

    const Recognition = getRecognition();
    if (!Recognition) {
      toast.error(t("Speech dictation isn't supported by this browser."));
      return;
    }

    if (!window.isSecureContext) {
      toast.error(t("Speech recognition requires a secure HTTPS or localhost connection."));
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      toast.error(t("Microphone access isn't available in this browser."));
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((track) => track.stop());
    } catch (error) {
      const name = error instanceof DOMException ? error.name : "";
      const message =
        name === "NotAllowedError" || name === "PermissionDeniedError"
          ? "Microphone permission was denied. Allow microphone access in your browser settings."
          : name === "NotFoundError"
            ? "No microphone was found. Connect a microphone and try again."
            : "Microphone access could not be started. Check your microphone and try again.";
      toast.error(t(message));
      return;
    }

    const recognition = new Recognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = locale === "fr" ? "fr-FR" : "en-US";

    const base = value.trim();
    recognition.onresult = (event) => {
      // The API reports the full result list each time. Rebuild the text from that list so
      // interim corrections replace the previous draft instead of getting appended twice.
      const spoken = Array.from(
        event.results,
        (result) => result[0]?.transcript ?? "",
      )
        .join("")
        .trim();
      onChange([base, spoken].filter(Boolean).join(" "));
    };
    recognition.onerror = ({ error }) => {
      setListening(false);
      if (error === "network") {
        void startServerFallback(base);
        return;
      }
      const message =
        error === "not-allowed" || error === "service-not-allowed"
          ? "Microphone permission was denied. Allow microphone access in your browser settings."
          : error === "audio-capture"
            ? "No microphone was found. Connect a microphone and try again."
            : error === "no-speech"
              ? "No speech was detected. Please try again."
              : "Speech recognition is unavailable right now. Please try again.";
      toast.error(t(message));
    };
    recognition.onend = () => setListening(false);

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      recognitionRef.current = null;
      setListening(false);
      toast.error(t("Speech recognition is unavailable right now. Please try again."));
    }
  };

  if (!supported) {
    return (
      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled
        className={className}
        aria-label={t("Speech dictation isn't supported by this browser.")}
        title={t("Speech dictation isn't supported by this browser.")}
      >
        <Mic className="size-4" />
      </Button>
    );
  }

  return (
    <Button
      type="button"
      size="icon"
      variant={listening ? "destructive" : "ghost"}
      onClick={toggle}
      disabled={disabled}
      className={className}
      aria-label={t(listening ? "Stop dictation" : "Dictate")}
      aria-pressed={listening}
      title={t(listening ? "Stop dictation" : "Dictate")}
    >
      {listening ? <Square className="size-3.5" /> : <Mic className="size-4" />}
    </Button>
  );
}
