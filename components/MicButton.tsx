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
  const { locale } = useLocale();
  const t = useTranslate();

  useEffect(
    () => () => recognitionRef.current?.abort(),
    [],
  );

  useEffect(() => {
    if (!disabled || !listening) return;
    recognitionRef.current?.abort();
    setListening(false);
  }, [disabled, listening]);

  const toggle = () => {
    if (listening) {
      recognitionRef.current?.stop();
      return;
    }

    const Recognition = getRecognition();
    if (!Recognition) return;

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
