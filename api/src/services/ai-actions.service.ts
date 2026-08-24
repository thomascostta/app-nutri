import Anthropic from "@anthropic-ai/sdk";
import type { Biomarker, Patient } from "@prisma/client";
import { loadEnv } from "../config/env";
import {
  aiActionsResponseSchema,
  type AiActionsResponse,
} from "../schemas/ai-actions.schema";
import { AiUnavailableError } from "../utils/errors";
import { featureFlagService } from "./feature-flag.service";

type PatientWithBiomarkers = Patient & { biomarkers: Biomarker[] };

export class AiActionsService {
  async generate(patient: PatientWithBiomarkers): Promise<AiActionsResponse> {
    if (!featureFlagService.isAiEnabled()) {
      throw new AiUnavailableError(
        "AI actions disabled or provider not configured",
      );
    }

    const env = loadEnv();
    const prompt = buildPrompt(patient);

    try {
      const text = await generateClaude(env.LLM_API_KEY, env.LLM_MODEL, prompt);
      const jsonText = extractJson(text);
      const parsed = aiActionsResponseSchema.safeParse(JSON.parse(jsonText));
      if (!parsed.success) {
        throw new AiUnavailableError("AI output failed schema validation");
      }
      return parsed.data;
    } catch (err) {
      if (err instanceof AiUnavailableError) throw err;
      console.error("LLM error:", err instanceof Error ? err.message : err);
      throw new AiUnavailableError("AI provider failed");
    }
  }
}

function buildPrompt(patient: PatientWithBiomarkers): string {
  const biomarkerLines = patient.biomarkers
    .map((b) => {
      const ref =
        b.referenceMin != null || b.referenceMax != null
          ? ` (ref: ${b.referenceMin ?? "—"}–${b.referenceMax ?? "—"})`
          : "";
      return `- ${b.name}: ${b.value} ${b.unit}${ref}`;
    })
    .join("\n");

  return `You are a clinical nutrition assistant. Based on the patient and biomarkers, propose concrete nutrition actions.
Respond ONLY with valid JSON matching this shape:
{"actions":[{"title":"string","description":"string","priority":"high"|"medium"|"low"}]}
Provide 3 actions. Language: Portuguese (Brazil).

Patient: ${patient.name}
Notes: ${patient.notes ?? "n/a"}
Biomarkers:
${biomarkerLines || "(none)"}`;
}

async function generateClaude(
  apiKey: string,
  model: string,
  prompt: string,
): Promise<string> {
  const client = new Anthropic({ apiKey });
  const message = await client.messages.create({
    model,
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const text = message.content
    .filter((block) => block.type === "text")
    .map((block) => block.text)
    .join("\n")
    .trim();

  if (!text) {
    throw new Error("Claude response missing text content");
  }
  return text;
}

function extractJson(text: string): string {
  const trimmed = text.trim();
  const fence = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (fence?.[1]) return fence[1].trim();
  const start = trimmed.indexOf("{");
  const end = trimmed.lastIndexOf("}");
  if (start >= 0 && end > start) return trimmed.slice(start, end + 1);
  return trimmed;
}

export const aiActionsService = new AiActionsService();
