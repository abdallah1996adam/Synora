import { google } from "@ai-sdk/google";
import { transcribe } from "ai";
import { checkUser } from "@/actions/check-user";

export async function POST(request: Request) {
  const user = await checkUser();
  if (!user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json() as {
      audio?: string;
      mediaType?: string;
      language?: string;
    };

    if (!body.audio) {
      return Response.json({ error: "Audio is required" }, { status: 400 });
    }

    const audio = Uint8Array.from(atob(body.audio), (char) => char.charCodeAt(0));
    if (audio.byteLength > 10 * 1024 * 1024) {
      return Response.json(
        { error: "Audio recording is too large" },
        { status: 413 },
      );
    }

    const language = body.language === "fr-FR" ? "fr-FR" : "en-US";
    const result = await transcribe({
      model: google.transcription("gemini-3.5-transcribe"),
      audio,
      providerOptions: {
        google: {
          languageCode: language,
        },
      },
    });

    return Response.json({
      text: result.text?.trim() ?? "",
    });
  } catch (error) {
    console.error("Speech transcription failed:", error);
    return Response.json(
      { error: "Speech transcription is unavailable right now." },
      { status: 502 },
    );
  }
}
