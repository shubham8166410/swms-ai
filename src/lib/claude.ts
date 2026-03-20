import Anthropic from '@anthropic-ai/sdk';
import type { SwmsRequest } from '@/lib/schemas/swms-request.schema';
import type { SwmsDocument } from '@/types/swms';
import { SwmsDocumentSchema } from '@/lib/schemas/swms-document.schema';
import { buildSystemPrompt } from '@/lib/prompts/swms-system-prompt';
import { HRCW_CATEGORIES } from '@/lib/constants/hrcw';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const MODEL = 'claude-sonnet-4-6';
const MAX_TOKENS = 4096;

/** Expand compact applicableHrcwIds into the full 18-item checklist */
function expandHrcwChecklist(
  applicableHrcwIds: { id: number; details?: string }[]
): SwmsDocument['hrcwChecklist'] {
  const applicableMap = new Map(applicableHrcwIds.map((a) => [a.id, a.details ?? '']));
  return HRCW_CATEGORIES.map((cat) => ({
    id: cat.id,
    name: cat.name,
    applicable: applicableMap.has(cat.id),
    details: applicableMap.get(cat.id),
  }));
}

function buildUserMessage(request: SwmsRequest): string {
  const parts = [
    `Trade: ${request.tradeType}`,
    `Job Description: ${request.jobDescription}`,
    `State: ${request.state}`,
    `Site Address: ${request.siteAddress}`,
  ];
  if (request.companyName) parts.push(`Company Name: ${request.companyName}`);
  if (request.abn) parts.push(`ABN: ${request.abn}`);
  return parts.join('\n');
}

async function callClaude(systemPrompt: string, userMessage: string): Promise<string> {
  const response = await client.messages.create({
    model: MODEL,
    max_tokens: MAX_TOKENS,
    system: systemPrompt,
    messages: [{ role: 'user', content: userMessage }],
  });

  const textBlock = response.content.find((b) => b.type === 'text');
  if (!textBlock || textBlock.type !== 'text') {
    throw new Error('Claude returned no text content');
  }
  return textBlock.text;
}

function expandAndNormalize(raw: unknown): unknown {
  if (!raw || typeof raw !== 'object') return raw;
  const obj = raw as Record<string, unknown>;
  // If Claude returned compact applicableHrcwIds, expand to full 18-item checklist
  if (Array.isArray(obj.applicableHrcwIds) && !Array.isArray(obj.hrcwChecklist)) {
    return {
      ...obj,
      hrcwChecklist: expandHrcwChecklist(
        obj.applicableHrcwIds as { id: number; details?: string }[]
      ),
    };
  }
  return raw;
}

export async function generateSwms(request: SwmsRequest): Promise<SwmsDocument> {
  const systemPrompt = buildSystemPrompt(request.state);
  const userMessage = buildUserMessage(request);

  // First attempt
  const firstResponse = await callClaude(systemPrompt, userMessage);

  let parsed: unknown;
  try {
    parsed = expandAndNormalize(JSON.parse(firstResponse));
  } catch {
    // Retry with correction
    const correctionMessage =
      `${userMessage}\n\nIMPORTANT: Your previous response was not valid JSON. ` +
      `Respond with ONLY a valid JSON object, no markdown, no explanation.`;
    const retryResponse = await callClaude(systemPrompt, correctionMessage);
    try {
      parsed = expandAndNormalize(JSON.parse(retryResponse));
    } catch {
      throw new Error('Claude failed to return valid JSON after retry');
    }
  }

  // Validate with Zod
  const result = SwmsDocumentSchema.safeParse(parsed);
  if (!result.success) {
    // Retry with schema correction prompt
    const errorSummary = result.error.issues
      .slice(0, 5)
      .map((e) => `${e.path.join('.')}: ${e.message}`)
      .join('; ');

    const correctionMessage =
      `${userMessage}\n\nIMPORTANT: Your previous response had validation errors: ${errorSummary}. ` +
      `Fix these issues and respond with ONLY a valid JSON object matching the required schema.`;
    const retryResponse = await callClaude(systemPrompt, correctionMessage);

    let retryParsed: unknown;
    try {
      retryParsed = expandAndNormalize(JSON.parse(retryResponse));
    } catch {
      throw new Error('Claude failed to return valid JSON after schema correction retry');
    }

    const retryResult = SwmsDocumentSchema.safeParse(retryParsed);
    if (!retryResult.success) {
      throw new Error(
        `SWMS generation failed validation after retry: ${retryResult.error.issues
          .map((e) => e.message)
          .join(', ')}`
      );
    }
    return retryResult.data as SwmsDocument;
  }

  return result.data as SwmsDocument;
}
