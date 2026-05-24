/**
 * MiniMax API 封装 — 支持代码生成 + 多模态（图片理解）
 * 官方文档: https://platform.minimax.chat
 */

const MINIMAX_BASE = "https://api.minimax.chat/v1";

interface ChatMessage {
  role: "system" | "user" | "assistant";
  content: string | ContentBlock[];
}

interface ContentBlock {
  type: "text" | "image_url";
  text?: string;
  image_url?: { url: string; detail?: string };
}

interface ChatCompletionRequest {
  model: string;
  messages: ChatMessage[];
  temperature?: number;
  max_tokens?: number;
  stream?: boolean;
}

interface ChatCompletionResponse {
  id: string;
  choices: {
    index: number;
    message: { role: string; content: string };
    finish_reason: string;
  }[];
  usage: {
    total_tokens: number;
    prompt_tokens?: number;
    completion_tokens?: number;
  };
}

interface MiniMaxError {
  error: { code: string; message: string };
}

function getHeaders(): Record<string, string> {
  const apiKey = process.env.MINIMAX_API_KEY;
  const groupId = process.env.MINIMAX_GROUP_ID;

  if (!apiKey) {
    throw new Error("请在 .env.local 中设置 MINIMAX_API_KEY");
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };

  if (groupId) {
    headers["Group-Id"] = groupId;
  }

  return headers;
}

export async function chatCompletion(
  model: string,
  messages: ChatMessage[],
  options?: { temperature?: number; max_tokens?: number }
): Promise<{ content: string; usage: ChatCompletionResponse["usage"] }> {
  const body: ChatCompletionRequest = {
    model,
    messages,
    temperature: options?.temperature ?? 0.3,
    max_tokens: options?.max_tokens ?? 4096,
  };

  const res = await fetch(`${MINIMAX_BASE}/text/chatcompletion_v2`, {
    method: "POST",
    headers: getHeaders(),
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const err = (await res.json()) as MiniMaxError;
    throw new Error(err.error?.message ?? `HTTP ${res.status}`);
  }

  const data = (await res.json()) as ChatCompletionResponse;

  return {
    content: data.choices[0]?.message?.content ?? "",
    usage: data.usage,
  };
}

/** 代码生成 — 使用 abab6.5s-chat 模型，速度快成本低 */
export async function generateCode(
  prompt: string,
  language?: string
): Promise<{ code: string; usage: { total_tokens: number } }> {
  const systemPrompt = language
    ? `你是一个资深${language}开发者。只输出代码，不要解释。`
    : "你是一个资深软件工程师。根据需求生成代码，只输出代码和必要注释。";

  const { content, usage } = await chatCompletion("abab6.5s-chat", [
    { role: "system", content: systemPrompt },
    { role: "user", content: prompt },
  ]);

  return { code: content, usage };
}

/** 多模态图片理解 — 使用 abab6.5-chat 模型 */
export async function analyzeImage(
  imageUrl: string,
  question: string
): Promise<{ answer: string; usage: { total_tokens: number } }> {
  const { content, usage } = await chatCompletion("abab6.5-chat", [
    {
      role: "user",
      content: [
        { type: "text", text: question },
        {
          type: "image_url",
          image_url: { url: imageUrl, detail: "high" },
        },
      ],
    },
  ]);

  return { answer: content, usage };
}

/** 多模态 — 上传本地 Base64 图片 */
export async function analyzeImageBase64(
  base64Image: string,
  mimeType: string,
  question: string
): Promise<{ answer: string; usage: { total_tokens: number } }> {
  const { content, usage } = await chatCompletion("abab6.5-chat", [
    {
      role: "user",
      content: [
        { type: "text", text: question },
        {
          type: "image_url",
          image_url: { url: `data:${mimeType};base64,${base64Image}` },
        },
      ],
    },
  ]);

  return { answer: content, usage };
}
