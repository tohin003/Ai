// Integration with Gemini, Perplexity, and Deepseek APIs
// Referenced from blueprint: javascript_gemini, perplexity_v0, javascript_openai

import { GoogleGenerativeAI } from "@google/generative-ai";
import OpenAI from "openai";

// Environment variable checks
if (!process.env.GEMINI_API_KEY) {
  console.warn("GEMINI_API_KEY not found - Gemini will not work");
}
if (!process.env.PERPLEXITY_API_KEY) {
  console.warn("PERPLEXITY_API_KEY not found - Perplexity will not work");
}
if (!process.env.DEEPSEEK_API_KEY) {
  console.warn("DEEPSEEK_API_KEY not found - Deepseek will not work");
}

const geminiClient = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const deepseekClient = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || "",
  baseURL: "https://api.deepseek.com",
});

export interface AIServiceResponse {
  success: boolean;
  response?: string;
  error?: string;
}

export async function callGemini(message: string): Promise<AIServiceResponse> {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return {
        success: false,
        error: "Gemini API key not configured"
      };
    }

    const model = geminiClient.getGenerativeModel({ model: "gemini-2.5-pro" });
    const result = await model.generateContent(message);
    const response = await result.response;
    const text = response.text();

    return {
      success: true,
      response: text || "Sorry, I couldn't generate a response."
    };
  } catch (error) {
    console.error("Gemini API error:", error);
    return {
      success: false,
      error: `Gemini API error: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function callPerplexity(message: string): Promise<AIServiceResponse> {
  try {
    if (!process.env.PERPLEXITY_API_KEY) {
      return {
        success: false,
        error: "Perplexity API key not configured"
      };
    }

    const response = await fetch('https://api.perplexity.ai/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.PERPLEXITY_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: "llama-3.1-sonar-small-128k-online", // Default model from blueprint
        messages: [
          {
            role: "system",
            content: "You are Perplexity Pro, a helpful AI assistant that provides factual and up-to-date information."
          },
          {
            role: "user",
            content: message
          }
        ],
        max_tokens: 1000,
        temperature: 0.2,
        top_p: 0.9,
        stream: false,
        return_images: false,
        return_related_questions: false,
        search_recency_filter: "month"
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Perplexity API responded with status: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    return {
      success: true,
      response: data.choices?.[0]?.message?.content || "Sorry, I couldn't generate a response."
    };
  } catch (error) {
    console.error("Perplexity API error:", error);
    return {
      success: false,
      error: `Perplexity API error: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function callDeepseek(message: string): Promise<AIServiceResponse> {
  try {
    if (!process.env.DEEPSEEK_API_KEY) {
      return {
        success: false,
        error: "Deepseek API key not configured"
      };
    }

    // Using DeepSeek's OpenAI-compatible API
    const response = await deepseekClient.chat.completions.create({
      model: "deepseek-reasoner",
      messages: [
        {
          role: "system", 
          content: "You are Deepseek R1, an open-source reasoning model designed for complex problem-solving and analysis. Provide systematic, step-by-step thinking in your responses."
        },
        {
          role: "user",
          content: message
        }
      ],
      max_tokens: 1000,
      temperature: 0.3,
    });

    return {
      success: true,
      response: response.choices[0].message.content || "Sorry, I couldn't generate a response."
    };
  } catch (error) {
    console.error("Deepseek API error:", error);
    return {
      success: false,
      error: `Deepseek API error: ${error instanceof Error ? error.message : 'Unknown error'}`
    };
  }
}

export async function callMultipleAI(
  message: string, 
  enabledModels: string[]
): Promise<Array<{ modelId: string; modelName: string; response?: string; error?: string }>> {
  const modelMap: Record<string, { name: string; fn: (msg: string) => Promise<AIServiceResponse> }> = {
    gemini: { name: "Gemini 2.5 Pro", fn: callGemini },
    perplexity: { name: "Perplexity Pro", fn: callPerplexity },
    deepseek: { name: "Deepseek R1", fn: callDeepseek }
  };

  const promises = enabledModels.map(async (modelId) => {
    const model = modelMap[modelId];
    if (!model) {
      return {
        modelId,
        modelName: modelId,
        error: "Unknown model"
      };
    }

    const result = await model.fn(message);
    return {
      modelId,
      modelName: model.name,
      ...(result.success ? { response: result.response } : { error: result.error })
    };
  });

  return Promise.all(promises);
}